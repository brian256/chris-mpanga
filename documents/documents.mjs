// The work order (one-off jobs) and the agreement (repeating jobs).
// build.mjs turns each into a blank template in templates/ and a watermarked
// sample in site/samples/. Edit the wording here, never in those outputs.
//
// The facts come from the intake form, in the same order. The clauses match the
// terms and privacy statement in site/legal.js: when one changes, change both.
//
// fill(sample, blank) gives the invented sample value or the blank to complete.
// Text in [square brackets] is still to be settled by Chris or the advocate.

const h = (text) => ({ type: 'heading', text });
const p = (text) => ({ type: 'text', text });
const list = (...items) => ({ type: 'list', items });
const facts = (...rows) => ({ type: 'facts', rows });
const grid = (head, ...rows) => ({ type: 'grid', head, rows });

const CHRIS = 'John Chris Mpanga, trading as [business name], registration number [number], of [address], Uganda';

const parties = (fill) => [
  facts(
    ['I am', `${CHRIS}. In this document, “I” means Chris.`],
    ['You are', fill('Jane Sample, of Toronto, Canada', '[full name, city and country]')],
    ['Your email and WhatsApp', fill('jane@example.com, or WhatsApp on +1 416 555 0142', '[email address and number you’ll approve from]')],
    ['Best time to call', fill('Weekday evenings in Toronto', '[days and times]')],
  ),
];

// The copy of the ID is filed privately, never attached to this document.
const identity = (fill) => [
  h('Your ID'),
  facts(
    ['Type of ID', fill('Passport', '[passport or other government ID]')],
    ['Name on the ID', fill('Jane Sample', '[exactly as printed]')],
    ['Date of birth', fill('1 January 1980', '[date]')],
    ['ID number', fill('SAMPLE000', '[number]')],
    ['Issued and expires', fill('1 March 2022, expires 1 March 2032', '[issue date], expires [expiry date]')],
    ['Issuing authority', fill('[issuing authority]', '[office and country]')],
    ['Copy received', fill('Yes, filed privately', '[date]')],
    ['Checked as genuine', fill('[how and when]', '[how, by whom and when]')],
  ),
  p('No work starts until I have a copy of your ID and have checked that it’s genuine. If I can’t confirm it, I don’t start, and I return any money you’ve sent. You send the copy through a private upload link that opens with a one-time code. I use it only to confirm who you are, and keep it in a private file apart from this document.'),
];

const people = (fill) => [
  facts(
    ['I may speak to', fill('Peter, your brother, about the wall only', '[names, relationships and what they may be told]')],
    ['Must not find out', fill('The tenants, about the cost', '[names or relationships]')],
    ['If someone asks', fill('“I look after repairs for the owner.”', '[agreed wording]')],
    ['Messages to you', fill('Write freely', 'Write freely / Keep it vague / Call instead')],
  ),
];

const approvals = (fill, access) => [
  facts(
    ['Who approves spending', fill('Only you', '[name or names]')],
    ['Emergency limit', fill('UGX 200,000', 'UGX [limit], or none')],
    ['If I can’t reach you', fill('Call Peter, your brother', '[name, relationship and number]')],
    ['Reaching me', access],
  ),
  p('I spend nothing without your written yes. The one exception is the emergency limit: if people or property are at serious risk and I can’t reach you, I may take reasonable steps up to that amount, then tell you as soon as I can and explain each cost. In any emergency, whoever is there calls the police on 999 first. I’m not an emergency, security or medical service.'),
];

const WONT_DO = [
  p('I don’t handle powers of attorney, wills or land transfers. A lawyer does those.'),
  list(
    'I don’t sign anything in your name.',
    'I don’t sell or charge your property.',
    'I don’t borrow, lend or invest your money.',
    'I don’t lease your property, settle a dispute or make a commitment for you unless you’ve told me to in writing.',
  ),
  p('I don’t give legal, tax, medical or investment advice. When you need a lawyer, surveyor or valuer, I’ll say so.'),
];

const MONEY = [
  list(
    'You send money through a bank or licensed money transfer service to [separate client account].',
    'I keep it apart from my own and use it only for payments you’ve approved.',
    'You approve the amount and the payee in writing before I pay. If a payee’s bank or mobile money details change, I call a number I already had, then ask you again.',
    'You get a receipt for every payment.',
    'I return unspent money within [14 days] of you asking, less only approved costs.',
  ),
];

const NO_HIDDEN = p('I take no commission or gift from a contractor, seller, tenant or anyone else connected to the work unless I’ve told you and you’ve agreed in writing. I tell you about any personal or family link to the people involved.');

const OTHERS = p('You approve any lawyer, surveyor, contractor or other professional first. They’re responsible for their own work. I’m responsible for the care I take in finding, instructing and checking them.');

const YOUR_PART = p('You tell me the truth about the work, including any dispute over the property or money. You ask me to act only on things you have the right to decide, and you answer approval requests in time.');

const PRIVACY = [
  list(
    'I don’t discuss your affairs with anyone you haven’t named here, including relatives, unless the law requires it.',
    'You agree that I may keep the personal information this work needs, and store it outside Uganda with the services listed here: Gmail, WhatsApp, [private upload service] and [others].',
    'I may use AI software, [service], to sort requests, draft reports and keep records. I check anything important before it reaches you. AI never approves a payment or makes a decision for you.',
    'You can ask to see, correct or delete your information, or tell me to stop using it. I answer a request to see it within 30 days, and a request to stop within 14 days.',
    'If your information is lost or seen by someone who shouldn’t have it, I tell you promptly and report it to the Personal Data Protection Office as the law requires.',
    'I keep your records for [period], then delete or return them.',
  ),
];

const RESPONSIBILITY = p('I’ll act honestly and with reasonable care. I must make good any money of yours that I misuse or can’t account for. For other losses, my responsibility is limited to [amount or formula: advocate to advise]. Nothing here limits liability that the law doesn’t allow to be limited.');

const PROBLEMS = p('Tell me first. I’ll reply in writing within [5 working days]. If that doesn’t settle it, we try [mediation] before going to court. The laws of Uganda apply.');

const aiChoice = (fill) => facts(['AI tools', fill('Allowed, but not for family matters', 'Allowed / Not allowed / Not for: [matters]')]);

// How clients accept each document by typing. build.mjs also hands this to the
// approval page as site/approve/wording.js, so both always say the same thing.
const yes = (phrase, thing, effect) => ({
  phrase,
  confirm: `By typing “${phrase}” with your full name, you confirm that you’ve read ${thing}, that you have the right to accept it, and that you mean your typed words and name to be your signature. ${effect}`,
});
export const acceptance = {
  'work-order': {
    name: 'Work order',
    note: 'For a one-off job',
    ...yes('I approve', 'this whole work order', 'Once I receive your reply, this work order is fully executed and binds us both. No handwritten signature or paper copy is needed.'),
  },
  agreement: {
    name: 'Agreement',
    note: 'For work that repeats',
    ...yes('I agree', 'this whole agreement', 'Once I receive your reply, this agreement is fully executed and binds us both. No handwritten signature or paper copy is needed.'),
  },
  payment: {
    name: 'Payment',
    note: 'One amount to one payee',
    ...yes('I approve', 'the payment request', 'Once I receive your reply, I may pay this amount to this payee, once. Any change to either needs a new approval.'),
  },
  emergency: {
    name: 'Emergency instructions',
    note: 'What I may do if I can’t reach you',
    ...yes('I agree', 'the emergency instructions', 'Once I receive your reply, I may act on them, up to the limits they set, until you change or withdraw them in writing.'),
  },
};

const accept = (fill, kind) => {
  const { name, phrase, confirm } = acceptance[kind];
  const doc = name.toLowerCase();
  return [
    p(`You don’t need to print or sign anything. Type “${phrase}” with your full name and the ${doc} number, and send it from an email address or WhatsApp number listed at the top. You can use the approval page on my website, or simply reply to my message.`),
    { type: 'notice', text: confirm },
    grid(
      ['', 'Chris', 'You'],
      ['Name', 'John Chris Mpanga', fill('Jane Sample', '[full name]')],
      ['Accepted by', `Sending you this ${doc}`, fill(`Typing “${phrase}” (sample)`, `Typing “${phrase}”`)],
      ['Date and time', fill('Sample, not sent', ''), fill('Sample, not sent', '')],
    ),
    p(`I confirm in writing that I’ve received it before I start. Your yes covers only this version, so any change needs a new one. If you prefer, we can both sign by hand instead.`),
  ];
};

export const workOrder = (fill) => ({
  file: 'work-order',
  template: '02-work-order.md',
  title: 'Work order',
  purpose: 'For one job, done once.',
  refs: [
    ['Work order', fill('WO-SAMPLE-01', '[number]')],
    ['Intake form', fill('CM-SAMPLE-01', '[reference]')],
    ['Date', fill('15 December 2026', '[date]')],
  ],
  blocks: [
    h('Who this is between'),
    ...parties(fill),
    ...identity(fill),
    h('The job'),
    facts(
      ['Service', fill('Estate management', 'Estate management / Financial agent / Liaison or private errand')],
      ['Where', fill('Your house in Kira', '[area and nearest landmark, or the person or office]')],
      ['Who is there now', fill('Tenants', '[nobody, family, tenants or caretaker]')],
      ['Your main worry', fill('A crack in the back wall, near the water tank', '[from the intake form]')],
      ['What I’ll do', fill('Get a written quotation, hire the mason you approve, check the work and pay in two stages', '[each task]')],
      ['Not included', fill('Painting, and any work on the tank', '[what is left out]')],
      ['Start and finish', fill('4 to 8 January 2027', '[dates]')],
      ['What you’ll get', fill('Dated photos before, during and after, both receipts and a written report', '[photos, receipts, report]')],
      ['Send reports by', fill('WhatsApp', 'WhatsApp / Email / Both')],
    ),
    h('What it costs'),
    grid(
      ['Item', fill('Amount', 'Amount (UGX or [currency])')],
      ['My fee', fill('[fee]', '')],
      ['Expenses at cost, with receipts, up to', fill('UGX 60,000', '')],
      [fill('Mason, stage 1: before work starts', 'Payment to [name], stage 1: [when]'), fill('UGX 190,000', '')],
      [fill('Mason, stage 2: after you’ve seen the finished wall', 'Payment to [name], stage 2: [when]'), fill('UGX 190,000', '')],
      ['**Most this job can cost without a new yes from you**', fill('**UGX 440,000 plus my fee**', '')],
    ),
    p('My invoice is due within [7 days]. Any tax that applies is shown separately.'),
    h('Who may know'),
    ...people(fill),
    h('Approvals and emergencies'),
    ...approvals(fill, '5 am to 9 pm, East Africa Time. Leave a text at other times and I’ll see it within a few hours.'),
    h('What I won’t do'),
    ...WONT_DO,
    h('Your money'),
    ...MONEY,
    h('Fair dealing'),
    NO_HIDDEN,
    OTHERS,
    YOUR_PART,
    h('Your privacy'),
    ...PRIVACY,
    aiChoice(fill),
    h('Responsibility'),
    RESPONSIBILITY,
    h('Changes and cancelling'),
    p('Any change to the job or its cost needs your written yes first. Either of us can cancel in writing at any time. You pay for work already done and approved, and I return your documents, keys and unspent money within [14 days].'),
    p('This work order ends when I’ve sent the final report and accounted for your money. If we also have an agreement for repeating work, its terms apply too. Where they differ, this work order wins for this job only.'),
    h('If something goes wrong'),
    PROBLEMS,
    h('Your yes'),
    ...accept(fill, 'work-order'),
  ],
});

export const agreement = (fill) => ({
  file: 'agreement',
  template: '01-agreement.md',
  title: 'Agreement',
  purpose: 'For work that repeats, such as monthly care of a property.',
  refs: [
    ['Agreement', fill('AG-SAMPLE-01', '[number]')],
    ['Intake form', fill('CM-SAMPLE-02', '[reference]')],
    ['Date', fill('18 January 2027', '[date]')],
  ],
  blocks: [
    h('Who this is between'),
    ...parties(fill),
    p('You appoint me as an independent agent to do the work below in Greater Kampala: Kampala, Wakiso, Entebbe and Mukono.'),
    ...identity(fill),
    h('The work, and how often'),
    grid(
      ['What I look after', 'What I do each time', 'How often'],
      [fill('House in Kira, with tenants', ''), fill('Check the gate, roof, walls, water and power. Confirm the rent was paid.', ''), fill('Every two weeks', '')],
      [fill('Empty plot in Mukono', ''), fill('Walk the boundary and mark stones. Photograph anything new.', ''), fill('Every month', '')],
      [fill('School fees for one child', ''), fill('Pay the school direct, against its invoice, once you approve.', ''), fill('Every term', '')],
    ),
    facts(
      ['Your main worry', fill('Someone building on the plot without you knowing', '[from the intake form]')],
      ['Not included', fill('Repairs, new tenants and family meetings', '[what is left out]')],
      ['Starts', fill('1 February 2027', '[date]')],
      ['Runs for', fill('Six months, then month to month', '[period, and what happens after it]')],
      ['We review it', fill('Every three months, on a call', '[how often]')],
    ),
    p('Anything outside this list is a separate one-off job. I send you a work order for it, and it starts only when you approve.'),
    h('Reports'),
    facts(
      ['What you’ll get', fill('Dated photos, receipts and a written report', '[photos, video, receipts, report]')],
      ['Send reports by', fill('WhatsApp, with a copy by email', 'WhatsApp / Email / Both')],
    ),
    p('I report in writing within [24 hours] of every visit, payment or meeting. If something has changed on your land, you hear the same day I find it. Bad news comes as promptly as good.'),
    h('What it costs'),
    grid(
      ['Item', fill('Amount', 'Amount (UGX or [currency])')],
      ['Regular care, each month', fill('[fee]', '')],
      ['Expenses at cost, with receipts, up to, each month', fill('UGX 120,000', '')],
      ['Round-the-clock access, each month', fill('Not chosen', 'Not chosen / [fee]')],
      ['Bills I pay for you', 'Only the amounts you approve, one by one'],
    ),
    p('I invoice [monthly], and invoices are due within [7 days]. Any tax that applies is shown separately. I give you [30 days’] written notice before a fee changes, and you can end the agreement instead.'),
    h('Who may know'),
    ...people((sample, blank) => fill(sample.replace('about the wall only', 'about visits and repairs').replace('about the cost', 'about your plans for the plot'), blank)),
    h('Approvals and emergencies'),
    ...approvals(fill, fill('5 am to 9 pm, East Africa Time. Leave a text at other times and I’ll see it within a few hours.', '5 am to 9 pm, East Africa Time, with texts left at other times seen within a few hours / Round the clock, paid')),
    h('What I won’t do'),
    ...WONT_DO,
    h('Your money'),
    ...MONEY,
    p('I send you a statement [monthly], and a final one when the agreement ends. It shows what came in, what went out and what’s left.'),
    h('Fair dealing'),
    NO_HIDDEN,
    OTHERS,
    YOUR_PART,
    h('Your privacy'),
    ...PRIVACY,
    aiChoice(fill),
    h('Responsibility'),
    RESPONSIBILITY,
    h('Changes and ending'),
    p('Changes count only when we’ve both agreed them in writing, and a typed yes is enough. Either of us can end this agreement with [30 days’] written notice, or at once if the other seriously breaks it. Within [14 days] I hand over keys, documents and records, return unspent money and send a final statement. You pay for work already done and approved.'),
    h('If something goes wrong'),
    PROBLEMS,
    h('Your yes'),
    ...accept(fill, 'agreement'),
  ],
});
