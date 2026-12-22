import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { build } from 'esbuild';
import { exportJWK, generateKeyPair, SignJWT } from 'jose';
import { Miniflare, Response } from 'miniflare';

const TEAM = 'https://team.cloudflareaccess.com';
const SITE = 'https://send.example';
const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3]);
let mf, privateKey, stranger;

const start = async (vars) => {
  const { outputFiles } = await build({ entryPoints: ['src/worker.js'], bundle: true, format: 'esm', write: false });
  const jwk = { ...(await exportJWK(privateKey.publicKey)), kid: 'k', alg: 'RS256' };
  return new Miniflare({
    modules: true,
    script: outputFiles[0].text,
    compatibilityDate: '2026-08-01',
    r2Buckets: ['FILES'],
    bindings: { TEAM_DOMAIN: TEAM, POLICY_AUD: 'aud', STAFF: 'chris@example.com', ...vars },
    outboundService: () => Response.json({ keys: [jwk] }),
  });
};
before(async () => {
  privateKey = await generateKeyPair('RS256');
  stranger = await generateKeyPair('RS256');
  mf = await start();
});
after(() => mf.dispose());

const token = (email, { aud = 'aud', iss = TEAM, key = privateKey, exp = '5m' } = {}) =>
  new SignJWT({ email }).setProtectedHeader({ alg: 'RS256', kid: 'k' }).setIssuer(iss).setAudience(aud).setIssuedAt().setExpirationTime(exp).sign(key.privateKey);

const go = async (path, { as, jwt, app = mf, ...init } = {}) =>
  app.dispatchFetch(SITE + path, {
    redirect: 'manual',
    ...init,
    headers: { ...(as || jwt ? { 'cf-access-jwt-assertion': jwt ?? (await token(as)) } : {}), ...init.headers },
  });

const send = async (bytes, { ref = 'CM-1', kind = 'Passport', name = 'id.png', origin = SITE, as = 'jane@example.com' } = {}) => {
  const form = new FormData();
  form.set('ref', ref);
  form.set('kind', kind);
  form.set('file', new File([bytes], name));
  const raw = new globalThis.Response(form);
  const body = Buffer.from(await raw.arrayBuffer());
  return go('/', { as, method: 'POST', body, headers: { origin, 'content-type': raw.headers.get('content-type'), 'content-length': String(body.length) } });
};
const stored = async () => (await (await mf.getR2Bucket('FILES')).list({ include: ['customMetadata'] })).objects;

test('nobody gets in without a valid Access token', async () => {
  assert.equal((await go('/')).status, 403);
  for (const bad of [{ aud: 'other' }, { iss: 'https://evil.example' }, { key: stranger }, { exp: '-5m' }]) {
    assert.equal((await go('/', { jwt: await token('chris@example.com', bad) })).status, 403, JSON.stringify(Object.keys(bad)));
  }
});

test('an unfinished setup refuses everyone', async () => {
  const app = await start({ POLICY_AUD: '' });
  assert.equal((await go('/', { as: 'chris@example.com', app })).status, 403);
  await app.dispose();
});

test('a client can send a file but not list, open or delete', async () => {
  assert.equal((await send(PNG)).status, 200);
  const [file] = await stored();
  assert.deepEqual(file.customMetadata, { email: 'jane@example.com', ref: 'CM-1', kind: 'Passport' });
  assert.ok(!file.key.includes('jane'));
  assert.equal((await go('/files', { as: 'jane@example.com' })).status, 404);
  assert.equal((await go(`/files/${file.key}`, { as: 'jane@example.com' })).status, 404);
  assert.equal((await go(`/files/${file.key}`, { as: 'jane@example.com', method: 'POST', headers: { origin: SITE } })).status, 404);
  assert.equal((await stored()).length, 1);
});

test('bad uploads are refused and not stored', async () => {
  const count = (await stored()).length;
  assert.equal((await send(new TextEncoder().encode('<script>'), { name: 'id.png' })).status, 415);
  assert.equal((await send(PNG, { ref: '<b>' })).status, 400);
  assert.equal((await send(PNG, { kind: 'Else' })).status, 400);
  assert.equal((await send(PNG, { origin: 'https://evil.example' })).status, 403);
  assert.equal((await send(new Uint8Array(11 * 1024 * 1024))).status, 413);
  assert.equal((await stored()).length, count);
});

test('staff can list, download and delete', async () => {
  const as = 'Chris@Example.com';
  const [file] = await stored();
  assert.match(await (await go('/files', { as })).text(), /CM-1.*Passport.*jane@example\.com/s);
  const got = await go(`/files/${file.key}`, { as });
  assert.match(got.headers.get('content-disposition'), /^attachment/);
  assert.deepEqual(new Uint8Array(await got.arrayBuffer()), PNG);
  assert.equal((await go(`/files/${file.key}`, { as, method: 'POST', headers: { origin: 'https://evil.example' } })).status, 403);
  assert.equal((await go(`/files/${file.key}`, { as, method: 'POST', headers: { origin: SITE } })).status, 303);
  assert.equal((await stored()).length, 0);
});
