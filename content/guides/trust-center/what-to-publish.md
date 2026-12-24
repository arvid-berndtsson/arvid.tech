---
title: "What to put in a Trust Center"
summary: "What belongs in a Trust Center, section by section, which documents to keep behind a request, and what to write before you have any certificates."
order: 1
updatedDate: 2026-12-24
---

A Trust Center should answer the questions a customer has before they are ready to talk to you. Start with what they need to know, not with the documents you happen to have.

## Three levels of access

Three levels are enough for most organizations:

| Level | Who gets it | Typical content |
| --- | --- | --- |
| Open | Anyone | Certificates, control summaries, sub-processors, privacy information, contact details |
| On request | Customers and serious prospects | SOC 2 report, penetration test summary, completed questionnaire, selected policies |
| Not shared | Nobody outside | Open vulnerabilities, detailed network diagrams, full test reports, internal risk register |

To place a document, ask what a stranger could do with it. If the answer is "learn that we are organized", it can be open. If the answer is "plan an attack", it stays inside.

## The sections to include

**Overview.** A few sentences about what you do, what customer information you handle, and which products the page covers.

**Certificates and reports.** For each one, write the standard, the scope, who issued it, and when it expires or which period it covers. A logo alone says very little.

**Security controls.** Short descriptions of how you handle access, encryption, backups, logging, vulnerabilities, secure development and incidents. Two or three sentences each is often enough.

**Privacy and data.** Where information is stored, how long you keep it, how it is deleted, and where to find the data processing agreement.

**Sub-processors.** Who they are, what they do and where. There is more in the chapter on [sub-processor lists](/guides/trust-center/sub-processors).

**Availability.** A link to the status page, and what you commit to in the contract.

**AI.** Whether you use it, for what, and what happens to customer data. See [what to say about AI](/guides/trust-center/ai).

**Contact.** One address for security questions, and one way to report a vulnerability. They can be the same, as long as somebody reads it.

## Say what the scope is

The scope is where most misunderstandings start. Compare these two:

- **Weak:** "We are ISO 27001 certified."
- **Better:** "Example AB is certified against ISO/IEC 27001:2022. The certificate covers development and operation of Example Cloud. It doesn't cover our consulting services."

The same goes for your suppliers' certificates. A hosting provider's certificate says something about the data centre. It doesn't say how you configure what you run there, so keep it apart from your own.

## If you don't have a certificate

You can still have a useful page. Describe what you do today, in words that can be checked:

- Who is responsible for security.
- How people sign in, and whether multi-factor authentication is required.
- How backups are made, and when you last tested a restore.
- How you handle vulnerabilities and incidents.
- What you are working towards, clearly marked as planned.

Don't write "ISO 27001 compliant" if you mean that you have read the standard. "We use ISO 27001 as a guide, and are not certified" is honest, and answers the question.

## Common mistakes

- **Copying someone else's page.** Their controls aren't yours, and you will be asked about them.
- **Publishing every policy.** Few people want to read them all. A summary helps more, and gives away less.
- **Showing logos without dates.** The reader can't tell whether the certificate is still valid.
- **Mixing current and planned.** Keep them apart, so nobody buys something that doesn't exist yet.
