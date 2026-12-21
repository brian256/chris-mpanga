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
| `site/` | The website: home, about and contact pages. Plain HTML, CSS and JavaScript, with no build step |
| `content/` | Chris's bio in several lengths, and the questions that will complete it |
| `templates/` | Blank client agreement, job order, payment, report and emergency forms |
| `docs/` | The Claude agents plan, and what must be confirmed before launch |

## See the site

Open `site/index.html` in a browser. The forms are drafts: they show a notice and
send nothing until `FORM_ENDPOINT` is set in `site/site.js`.

## Placeholders

Anything in `[square brackets]` still needs a real fact. List what is left with:

```
grep -rnoE "\[[A-Za-z][^]]*\]" site/*.html content templates
```
