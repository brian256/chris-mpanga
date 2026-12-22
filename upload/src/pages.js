const escape = (text) => String(text ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const STYLE = `
body{margin:0;background:#FCE3D0;color:#43182F;font:17px/1.55 system-ui,'Segoe UI',sans-serif}
main{max-width:640px;margin:0 auto;padding:40px 20px}
main.wide{max-width:960px}
h1{margin:0 0 12px;font:400 34px/1.15 Georgia,serif}
form.send{display:grid;gap:18px;margin-top:24px;padding:24px;border-radius:14px;background:#fff}
label{display:grid;gap:6px;font-weight:600}
input,select{box-sizing:border-box;width:100%;min-height:48px;padding:10px 12px;border:1px solid #8B6A79;border-radius:8px;background:#fff;color:inherit;font:inherit}
button{min-height:44px;padding:10px 20px;border:0;border-radius:8px;background:#A33A1C;color:#fff;font:inherit;font-weight:700;cursor:pointer}
.problem{padding:14px 16px;border-radius:8px;background:#43182F;color:#fff}
.table{overflow-x:auto}table{width:100%;border-collapse:collapse;background:#fff}td,th{padding:10px 12px;text-align:left;border-bottom:1px solid #D9BFC9}
a{color:inherit}`;

export const page = (body, status = 200) =>
  new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Private upload for Chris Mpanga</title><style>${STYLE}</style><main${body.includes('<table') ? ' class="wide"' : ''}>${body}</main></html>`,
    {
      status,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-store',
        'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
        'referrer-policy': 'same-origin',
        'x-content-type-options': 'nosniff',
        'x-robots-tag': 'noindex, nofollow',
      },
    },
  );

export const clientPage = (kinds, problem = '') => `
<h1>Send your ID privately</h1>
<p>Only Chris and the people who help him check IDs can open what you send. Nobody can open it from this page, including you.</p>
${problem ? `<p class="problem" role="alert">${escape(problem)}</p>` : ''}
<form class="send" method="post" action="/" enctype="multipart/form-data">
<label>Reference from your intake form<input name="ref" required maxlength="40" autocomplete="off" placeholder="CM-261222-26BC"></label>
<label>What are you sending?<select name="kind">${kinds.map((k) => `<option>${escape(k)}</option>`).join('')}</select></label>
<label>PDF, JPG or PNG, up to 10 MB<input name="file" type="file" required accept=".pdf,.jpg,.jpeg,.png"></label>
<button>Send to Chris</button>
</form>`;

export const donePage = (kind, ref) => `
<h1>Chris has it</h1>
<p>Your file (${escape(kind)}, ${escape(ref)}) arrived safely. You can close this page. Chris will tell you when the check is done.</p>
<p><a href="/">Send another file</a></p>`;

export const staffPage = (files) => `
<h1>Files received</h1>
${files.length ? `<div class="table"><table><tr><th>Received</th><th>Reference</th><th>What</th><th>Sent by</th><th></th><th></th></tr>${files
  .map(({ key, uploaded, customMetadata: m = {} }) => `<tr><td>${escape(uploaded.toISOString().slice(0, 16).replace('T', ' '))} UTC</td><td>${escape(m.ref)}</td><td>${escape(m.kind)}</td><td>${escape(m.email)}</td><td><a href="/files/${escape(key)}">Download</a></td><td><form method="post" action="/files/${escape(key)}"><button>Delete</button></form></td></tr>`)
  .join('')}</table></div><p>Deleting can’t be undone.</p>` : '<p>Nothing here.</p>'}`;
