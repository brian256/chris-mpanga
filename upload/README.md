# Private upload

Where clients send a copy of their ID, and proof about a property. **It is built and
tested on a local copy of Cloudflare, but not live.** Nothing has been set up in a
Cloudflare account, and no real ID should be sent until the open points below are
settled.

## How it works

1. After the first call, Chris adds the client's email address to the allowed list and
   sends them the link.
2. The client enters that address and gets a [one-time code by
   email](https://developers.cloudflare.com/cloudflare-one/identity/one-time-pin/). It
   lasts 10 minutes and works once. An address that isn't on the list gets no code.
3. They send a PDF, JPG or PNG of up to 10 MB, with their intake form reference.
4. Chris signs in the same way and opens `/files` to download or delete it. Clients
   can't list, open or delete anything, including their own files.
5. Chris takes the client off the list once the check is done.

Files sit in a private Cloudflare R2 bucket under random names. The code is
`src/worker.js`. Cloudflare Access handles the codes, so we don't write that part.

## Setting it up

This needs a Cloudflare account, and whoever owns it can open every file.

1. Create a private R2 bucket called `chris-client-ids`. Leave public access off.
2. In this folder, run `npm install`, `npm test`, then `npx wrangler deploy`.
3. In Cloudflare Zero Trust, turn on One-time PIN, and create an Access application that
   covers the Worker's whole address. Allow only named email addresses: staff, and each
   client while they need it. Never allow "everyone" or a whole email domain.
4. In the Worker's settings, set `TEAM_DOMAIN`, `POLICY_AUD` and `STAFF`.
5. Check that an address off the list can't get in, that a client can't open `/files`,
   and that a test file arrives and can be deleted.

Cloudflare's free plan [covers 50
users](https://zerometric.net/research/cloudflare-zero-trust-free-plan-limits-2026/), and
clients count, so turn on automatic removal of inactive users. Storage is [free up to
10 GB](https://developers.cloudflare.com/r2/pricing/).

## To settle before real IDs go in

- [ ] Whose Cloudflare account it is, and who counts as staff
- [ ] How long files are kept. A bucket rule can delete them automatically
- [ ] Where Chris keeps the copy for his records, if not here
- [ ] Which country the files are stored in, and the client's consent to that
- [ ] A stronger sign-in for staff, such as a second factor. An emailed code is only as
      safe as the inbox it goes to
- [ ] A record of who opened or deleted each file. The free plan keeps sign-in logs for
      only 24 hours, and the Worker keeps none
- [ ] Virus scanning. The Worker checks the file type, not what's inside
- [ ] How Chris hears that a file has arrived. For now, he has to look
- [ ] The steps to take if an inbox or the account is broken into
