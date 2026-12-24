---
title: "How to communicate about incidents and vulnerabilities"
summary: "How a Trust Center can help when something goes wrong: status page, vulnerability reports, security.txt, and what to write during an incident."
order: 6
updatedDate: 2026-12-24
---

Trust is tested when something breaks. Decide in advance where customers find information, how people can report problems, and who is allowed to publish.

## Three different channels

| Channel | Use it for | Who sees it |
| --- | --- | --- |
| Status page | Outages, degraded service, planned maintenance | Everyone |
| Security notices | Vulnerabilities customers have to act on, and incidents you choose to describe in public | Everyone |
| Direct contact | Incidents that affect a certain customer or their data | Those affected |

A public page doesn't replace direct contact. If you process personal data for a customer and it is affected by a breach, [Article 33 of the GDPR](https://gdpr-info.eu/art-33-gdpr/) says you have to notify them without undue delay. Your contract may have a fixed time as well.

## Make it easy to report a vulnerability

People who find a problem should not have to guess where to send it. Publish:

- An address or a form that somebody reads.
- What you want the report to contain.
- What is in scope, and which kinds of testing you don't allow.
- When they can expect an answer.
- What you promise in return, for example not to take legal action against people who follow the rules. Have that text checked by a lawyer.

Also add a `security.txt` file at `/.well-known/security.txt`. It is a small text file described in [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116). Two fields are required, `Contact` and `Expires`:

```text
Contact: mailto:security@example.com
Expires: 2027-11-30T23:00:00Z
Policy: https://example.com/trust/report-a-vulnerability
```

The standard recommends an expiry date less than a year ahead. Put a reminder in the calendar, since an expired file makes people wonder whether anyone is there.

## If you make digital products for the EU

The Cyber Resilience Act has reporting rules for manufacturers of products with digital elements. Since 11 September 2026, they have to [report actively exploited vulnerabilities and severe incidents](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting) that affect the security of their products. An early warning is due within 24 hours, and a fuller notification within 72 hours.

Those reports go to the authorities, not to your Trust Center. But it is easier to say the same thing everywhere if the people who report and the people who publish work from the same facts. Check whether the law covers your products.

## What to write during an incident

Early on, you know very little. Say what you know, what you don't know, and when you will write again:

> We are investigating a problem that affects sign-in to Example Cloud. It started at 09:10 CET. We don't yet know the cause. You don't have to do anything right now. The next update will be posted here before 11:00.

Avoid "no customer data has been affected" until you have checked. "We have not yet confirmed whether customer data is affected" is less pleasant to write, but you don't have to take it back.

## After the incident

A good summary explains:

1. What happened, and when.
2. Who and what was affected.
3. What you did.
4. What you are changing, and when it will be done.
5. What customers need to do, if anything.

Leave out names of individuals, and details that would help someone repeat the attack before it is fixed.

## Prepare while it is calm

- Decide who may publish, and who replaces them.
- Write templates for an outage, a vulnerability and a data breach.
- Keep the status page separate from the systems it reports on.
- Save customers' security contacts somewhere you can reach when your own systems are down.
- Practise it in a tabletop exercise, including the part where somebody writes the text.

## Common mistakes

- **A status page that is always green.** Customers notice when it doesn't match what they see.
- **Going silent.** Post at the time you promised, even if nothing is new.
- **Letting every sentence wait for approval.** Agree on the templates in advance, so that there is less to approve.
