# Workplan

Where Chris's business stands, last updated 21 December 2026. The Claude agents have
their own plan in [agents-plan.md](agents-plan.md).

| Stage | Status | Waiting on |
|---|---|---|
| 1. Website | Draft live at olympia-associates.ca/chris | Chris's facts and fees |
| 2. Forms and paperwork | Drafted | The advocate |
| 3. Private upload | Built and tested locally, not live | A Cloudflare account and security decisions |
| 4. Name, domain and socials | Ideas only | Chris's sign-off |
| 5. Legal and registration | Not started | An advocate, chosen by Chris and Brian |
| 6. Trial job | Not started | Stages 3 and 5 |
| 7. Claude agents | Idea stage | A few real jobs |
| 8. Launch | Not started | Everything above except the agents |

## 1. Website

- [x] Home, About, Contact and Development pages, on web and phone
- [x] Phone, email, hours and what to do in an emergency
- [x] Terms and privacy statement, opening from the footer
- [ ] Chris's answers on the Development page
- [ ] Fees: one visit, monthly care and round-the-clock access
- [ ] Reply times he can keep while on the road, and who covers for him
- [ ] A photo of him at work, and his yes to the portrait and bio being public
- [ ] One real testimonial, with written permission

## 2. Forms and paperwork

- [x] Intake form, with Chris's own checks
- [x] Work order for one-off jobs and agreement for repeating work, with samples
- [x] Approval page where clients type "I approve" or "I agree"
- [x] Payment approval, statement, report and emergency templates
- [ ] Fill the paperwork in from the intake form automatically
- [ ] Decide whether a form service should replace the copy-and-send box

## 3. Private upload for IDs

- [x] First version, opened with a one-time code ([upload/](../upload/README.md))
- [ ] Settle the security points in its README
- [ ] Set it up in Cloudflare and test it with a made-up ID
- [ ] Decide how each country's IDs are checked, and by whom

## 4. Name, domain and socials

- [ ] Chris signs off the business name
- [ ] Domain: chrisinkampala.com (idea, availability not confirmed)
- [ ] X and TikTok: @chrisinkla (idea, availability not confirmed)
- [ ] Buy the domain and claim both handles on the same day
- [ ] Move the site and email to the new domain, with redirects from the old address
- [ ] Decide what may be posted. Never a client, a client's home or a client's plot

## 5. Legal and registration, for a Ugandan advocate

- [ ] **Receiving client money.** The [2023 amendment to the Foreign Exchange
      Act](https://bills.parliament.ug/attachments/Foreign%20Exchange%20(Amendment)%20Act,%202023.pdf)
      defines a money remittance business as foreign currency transfers that
      accept money to be sent to persons in Uganda or another country. A licence
      needs a company with at least two shareholders and capital of 10,000 currency
      points (UGX 200 million at UGX 20,000 a point). Ask whether receiving a
      client's wire and paying approved bills falls inside this. The templates
      assume clients send money through a bank or licensed service.
- [ ] **Personal data.** Ask about registering with the Personal Data Protection
      Office, and about consent to store data abroad
      ([summary](https://www.dlapiperdataprotection.com/index.html?t=law&c=UG)).
- [ ] **ID checks.** No work starts without a copy of the client's ID and a check
      that it is genuine. Decide how each country's IDs are checked, and which
      private channel and storage hold the copies. Ask the advocate what the data
      protection law requires for keeping ID copies, and for how long.
- [ ] **The work order and agreement.** Review both, above all the clauses on money,
      privacy, emergencies and responsibility, and whether stamp duty applies.
- [ ] **Typed acceptance.** Clients accept by typing "I approve" or "I agree".
      Confirm this is enough. The [Electronic Transactions
      Act](https://ulii.org/akn/ug/act/2011/8/eng@2011-03-18/source.pdf) accepts
      contracts and signatures made electronically, and says a contract is formed
      when the acceptance is received. It leaves out powers of attorney, wills and
      registrable land documents, which Chris doesn't handle. Whoever relies on a
      message must be able to prove it is genuine, so keep the original email or
      WhatsApp message.
- [ ] **Terms and privacy statement.** Modelled on Olympia & Associates' pages, with
      Ugandan law in place of Albertan. Olympia promises that client data never
      goes into AI tools. Chris can't promise that if Claude agents do his desk
      work, so his statement says AI may be used, with consent and an opt-out.
      Confirm that wording. Olympia's indemnity clause is left out.
- [ ] **Business registration, tax and any licence** for managing property.

These notes come from summaries and online copies, not legal advice.

## 6. Trial job

Run one small job for someone Chris knows, from intake form to final report.

- [ ] Intake, call, ID check, work order, typed approval, job, report, invoice
- [ ] The urgent route, from message to answer
- [ ] Confirm Chris can keep every promise on the site:

  - [ ] The first call is free
  - [ ] No spending without written approval
  - [ ] Same-day word when something changes on a client's land
  - [ ] A receipt for every payment, and a report after every job
  - [ ] No undisclosed commissions
  - [ ] Two referees who will take a call

## 7. Claude agents

- [ ] Start with the report writer, once Chris has done a few real jobs

## 8. Launch

- [ ] Fill every `[placeholder]`
- [ ] Remove the `robots` noindex line from each page in `site/`
- [ ] Remove `site/development/` and its footer links
- [ ] Link X and TikTok in the footer once the accounts exist
