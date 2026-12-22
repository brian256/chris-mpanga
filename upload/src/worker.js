// Private upload for ID copies. Cloudflare Access sits in front: it emails a
// one-time code, and only to addresses Chris has allowed. This Worker checks
// Access's signed token again, so a mistake in the setup shuts people out
// instead of letting them in.
//
// Clients can add a file and nothing else. Only STAFF can list, open or delete.
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { page, clientPage, donePage, staffPage } from './pages.js';

const MAX_BYTES = 10 * 1024 * 1024;
export const KINDS = ['Passport', 'Other government ID', 'Proof about a property'];

// The first bytes say what a file is. Its name and stated type can lie.
const TYPES = [
  { ext: 'pdf', mime: 'application/pdf', start: [0x25, 0x50, 0x44, 0x46, 0x2d] },
  { ext: 'jpg', mime: 'image/jpeg', start: [0xff, 0xd8, 0xff] },
  { ext: 'png', mime: 'image/png', start: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] },
];
const typeOf = (bytes) => TYPES.find(({ start }) => start.every((b, i) => bytes[i] === b));

let keys;
const signedInEmail = async (request, env) => {
  const token = request.headers.get('cf-access-jwt-assertion');
  if (!token || !env.TEAM_DOMAIN || !env.POLICY_AUD) return null;
  keys ??= createRemoteJWKSet(new URL(`${env.TEAM_DOMAIN}/cdn-cgi/access/certs`));
  try {
    const { payload } = await jwtVerify(token, keys, { issuer: env.TEAM_DOMAIN, audience: env.POLICY_AUD });
    return typeof payload.email === 'string' ? payload.email.toLowerCase() : null;
  } catch {
    return null;
  }
};

const isStaff = (email, env) =>
  (env.STAFF ?? '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean).includes(email);

const receive = async (request, env, email) => {
  // Refuse oversized requests before reading them; the form adds a little to the file.
  const length = Number(request.headers.get('content-length'));
  if (!length || length > MAX_BYTES + 10_000) return page(clientPage(KINDS, 'That file is over 10 MB. Please send a smaller one.'), 413);

  const form = await request.formData();
  const ref = String(form.get('ref') ?? '').trim();
  const kind = String(form.get('kind') ?? '');
  const file = form.get('file');
  if (!/^[A-Za-z0-9-]{3,40}$/.test(ref)) return page(clientPage(KINDS, 'Please enter the reference from your intake form, such as CM-261222-26BC.'), 400);
  if (!KINDS.includes(kind)) return page(clientPage(KINDS, 'Please choose what you are sending.'), 400);
  if (!(file instanceof File) || !file.size) return page(clientPage(KINDS, 'Please choose a file.'), 400);
  if (file.size > MAX_BYTES) return page(clientPage(KINDS, 'That file is over 10 MB. Please send a smaller one.'), 413);

  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = typeOf(bytes);
  if (!type) return page(clientPage(KINDS, 'Please send a PDF, JPG or PNG.'), 415);

  // Names on disk say nothing about the client. The details sit in the metadata.
  await env.FILES.put(`${crypto.randomUUID()}.${type.ext}`, bytes, {
    httpMetadata: { contentType: type.mime },
    customMetadata: { email, ref: ref.toUpperCase(), kind },
  });
  return page(donePage(kind, ref.toUpperCase()));
};

const listFiles = async (env) => {
  const files = [];
  let cursor;
  do {
    const batch = await env.FILES.list({ cursor, include: ['customMetadata'] });
    files.push(...batch.objects);
    cursor = batch.truncated ? batch.cursor : undefined;
  } while (cursor);
  return files.sort((a, b) => b.uploaded - a.uploaded);
};

const FILE_PATH = /^\/files\/([0-9a-f-]{36}\.(?:pdf|jpg|png))$/;

export default {
  async fetch(request, env) {
    const { pathname, origin } = new URL(request.url);
    const email = await signedInEmail(request, env);
    if (!email) return page('<h1>This page is private</h1><p>Ask Chris for a new link.</p>', 403);

    // Stops another website from posting here on a signed-in person's behalf.
    const post = request.method === 'POST';
    if (post && request.headers.get('origin') !== origin) return page('<h1>That didn’t come from this page</h1>', 403);

    if (pathname === '/') {
      if (post) return receive(request, env, email);
      if (request.method === 'GET') return page(clientPage(KINDS));
    }

    if (pathname === '/files' || pathname.startsWith('/files/')) {
      if (!isStaff(email, env)) return page('<h1>Not found</h1>', 404);
      if (pathname === '/files' && request.method === 'GET') return page(staffPage(await listFiles(env)));

      const key = pathname.match(FILE_PATH)?.[1];
      if (key && post) {
        await env.FILES.delete(key);
        return new Response(null, { status: 303, headers: { location: '/files' } });
      }
      const file = key && request.method === 'GET' && (await env.FILES.get(key));
      if (file) {
        return new Response(file.body, {
          headers: {
            'content-type': file.httpMetadata.contentType,
            'content-disposition': `attachment; filename="${key}"`,
            'cache-control': 'no-store',
            'x-content-type-options': 'nosniff',
          },
        });
      }
    }
    return page('<h1>Not found</h1>', 404);
  },
};
