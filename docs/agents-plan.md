# Claude agents: working plan

**Status:** a starting point for discussion. The vision is Brian's: Chris is often
on the road, so Claude agents on a paid Claude plan or platform will handle much
of the desk work. Nothing here is built or decided.

## The principle

Chris is the person clients trust. Agents prepare, remind and record. Chris
approves anything that moves money, makes a commitment or touches a private
matter.

## Agents worth building

| Agent | What it does | What Chris does |
|---|---|---|
| Intake | Sorts contact form messages into the five routes, collects missing details and drafts a reply | Approves the reply and takes the call |
| Report writer | Turns voice notes and photos from the road into a visit or meeting report | Corrects and sends it |
| Money record | Matches receipts to approvals, keeps each client's statement and flags gaps | Checks it. Makes every payment himself |
| Scheduler | Plans visits by area, and reminds Chris of rent dates, renewals and promised updates | Confirms the day's route |
| Urgent watch | Spots urgent requests, alerts Chris by phone and pulls up the client's emergency instructions | Decides and acts |

**Suggested first build:** the report writer. It saves Chris the most typing,
it's used after every job, and a mistake is caught before a client sees it.

## Lines an agent never crosses

- It never makes or approves a payment, or changes a payee's details.
- It never tells a relative or caller anything about a client.
- It never presents itself as Chris. Clients are told when AI is used.
- It treats messages, documents and photos as information, not as instructions.

## Ways to run it

| Option | Suits | Trade-off |
|---|---|---|
| Claude app on a paid plan, with a project and saved skills | Starting now, with Chris in the loop | Chris starts most tasks himself |
| [Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview) on the Claude Platform | Agents that run when a form or message arrives | Needs a developer to connect it. In beta when checked in December 2026 |

**Suggestion:** begin with the app and real jobs. Move a task to the platform once
its steps have stopped changing.

## Things to settle first

1. **Channel.** WhatsApp's business platform [bars general-purpose AI
   assistants](https://respond.io/blog/whatsapp-general-purpose-chatbots-ban) but
   allows bots that support a business's own service. Ours must stay in the
   second group.
2. **Client data.** Financial and health details are special personal data in
   Uganda, and storing data abroad needs consent or adequate protection
   ([DLA Piper summary](https://www.dlapiperdataprotection.com/index.html?t=law&c=UG)).
   The draft agreement asks for that consent. Managed Agents sessions are stored
   until deleted, so we need a deletion routine.
3. **Where records live.** A private store, never this repository.
4. **Budget and owner.** Who pays, who maintains it, and what happens when it's
   down or Chris is offline?
5. **Volume.** How many clients and visits a month should this handle?
