# Chris Mpanga

Website, client templates and planning notes for John Chris Mpanga, an agent on
the ground for Ugandan families abroad. He covers Kampala, Wakiso, Entebbe and
Mukono, with three services: estate management, financial agent, and liaison and
private errands.

**This repository is public.** Never commit client names, addresses, reports,
payment records, signed agreements, ID documents or access keys. Filled-in
templates belong in private storage, not here.

| Folder | What it holds |
|---|---|
| `site/` | The website: home, `/about`, `/contact`, `/intake`, `/samples`, `/approve`, and `/development`, where Chris answers questions and shares links. Plain HTML, CSS and JavaScript, with no build step |
| `content/` | Chris's bio in several lengths, and the questions that will complete it |
| `documents/` | The wording of the work order (one-off jobs) and agreement (repeating work), and the script that builds them |
| `templates/` | Blank work order, agreement, payment, report and emergency forms |
| `upload/` | The private upload for ID copies. Built, not live |
| `docs/` | The [workplan](docs/workplan.md) and the Claude agents plan |

## See the site

The draft is previewed at https://olympia-associates.ca/chris/, from a copy of
`site/` in the `chris/` folder of `brian256/olympia-associates`. Edit the pages
here, then copy `site/` across. To view it locally, run
`python3 -m http.server --directory site` and open http://localhost:8000.

Search engines are asked not to list the draft. The forms send nothing themselves:
they open a box with the finished message, for the visitor to copy, email or send
on WhatsApp. Chris's number and email are set at the top of `site/site.js` and on
the home and contact pages.

The intake questions are plain text in `site/intake/intake-items.js`. Chris's own
copy, with his checks and a summary for the paperwork, is at `intake/?for=chris`.
The terms and privacy statement are in `site/legal.js`, and must match `documents/documents.mjs`.

After changing the work order or agreement, run `node documents/build.mjs`. It
rewrites templates 01 and 02, the approval page's wording and the watermarked samples shown at `/samples`. The
site shows pictures of the pages, so there is no file to download, though anyone
can still take a screenshot. The names and figures in the samples are made up.

Clients accept a document at `/approve` by typing "I approve" or "I agree". Chris
can send a link that fills in the details, such as
`approve/?doc=work-order&ref=WO-270104-01`. The `doc` can be `work-order`,
`agreement`, `payment` or `emergency`. Never put names or amounts in the link.

## Placeholders

Anything in `[square brackets]` still needs a real fact. List what is left with:

```
grep -rnoE --include='*.html' --include='*.md' "\[[A-Za-z][^]]*\]" site content templates
```
