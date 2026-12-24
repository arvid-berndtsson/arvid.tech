---
title: "How to handle access requests"
summary: "How to share a SOC 2 report and other sensitive documents: who can have what, when to use an NDA, a simple approval flow and what to log."
order: 3
updatedDate: 2026-12-24
---

Some documents should reach customers, but not everyone. The aim is to give the right person access quickly, and to know afterwards who got what.

## Decide the rules in advance

Decide once per document, so that you don't have to discuss every request:

| Document | Who can have it | Condition |
| --- | --- | --- |
| SOC 2 report | Customers and prospects in a buying process | Confidentiality agreed, 30 days |
| Penetration test summary | Customers and late-stage prospects | Confidentiality agreed, 30 days |
| Completed questionnaire | Customers and prospects | Named recipient, 90 days |
| Statement of Applicability | Customers and prospects | Named recipient, 90 days |

The table is a suggestion. The times and conditions should fit your own risks and contracts.

A SOC 2 report has limits that you don't set yourself. It is a [restricted use report](https://sensiba.com/resources/insights/why-you-cant-freely-share-your-soc-2-report/), and the report says who it is intended for. Read that section, and ask your auditor if you are unsure.

## A simple flow

1. The person asks for a document, with name, company, work email and the reason.
2. You check that the company is a customer or a prospect. Sales often knows.
3. You check whether an NDA or a contract with confidentiality is in place.
4. You give access to that person, for a limited time.
5. You log what was shared, with whom, when, and who approved it.

Existing customers shouldn't have to wait for a manual check if the contract already covers it. Decide which requests can be approved right away, and save the manual work for the rest.

## When an NDA is worth it

An NDA makes sense when the document would be useful to an attacker or a competitor. For information you would happily explain in a meeting, it mostly adds delay.

Check the contract first. Many customer agreements already have a section on confidentiality, and then a separate NDA may not be needed. Ask whoever handles your contracts.

## Protect the document as well

- Share a link to a protected page instead of an attachment, when you can.
- Mark the document with the recipient's name or company.
- Remove access when the time is up or the deal ends.
- Share the summary of a penetration test, not the full report with technical details.

None of this stops somebody from taking a screenshot. It makes careless sharing less likely, and gives you something to follow up.

## Reports that are about to get old

A SOC 2 Type II report covers a period that has already ended. If a customer needs something for the time since then, you can write a [bridge letter](https://linfordco.com/blog/gap-bridge-letter/). It says whether anything important has changed since the period ended.

You sign the letter yourself, not the auditor, so it is a statement and not a test. It usually covers three months at most.

## A reply you can copy

> Hi! Thanks for your interest in our security work. You will find our certificates, sub-processors and control descriptions in our Trust Center. The SOC 2 report is available under confidentiality. Could you tell me which company and product this is about? Then I'll check what is already in place between us.

## Common mistakes

- **Sending reports by email from many people.** Nobody knows who has which version.
- **Asking for ten form fields.** Ask only for what you use to make the decision.
- **Leaving requests in a shared inbox.** Name a person who handles them, and a stand-in.
- **Forgetting the log contains personal data.** Keep it as long as you need it, and no longer.
