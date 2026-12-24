---
title: "How to write security answers you can reuse"
summary: "How to build a library of security answers, write them so they can be checked, use standard questionnaires such as CAIQ, and know when to say no."
order: 2
updatedDate: 2026-12-24
---

Customers ask the same things in different words. If you write each answer once, have the right person confirm it, and keep it up to date, you can use it both in the Trust Center and in questionnaires.

## Build an answer library

Start with real questionnaires from the last year. Group the questions by topic, and write one answer for each group. A spreadsheet is enough to begin with:

| Column | What to write |
| --- | --- |
| Topic | For example backups, access or encryption |
| Short answer | One or two sentences that can be published |
| Longer answer | Details for customers who need them |
| Applies to | Products or companies the answer is true for |
| Evidence | Where you can show it |
| Owner | The person who knows if it changes |
| Last checked | The date somebody confirmed it |

"Applies to" is easy to forget. An answer that is right for one product can be wrong for another.

## Write answers that can be checked

A good answer says what you do, what it covers and how often. Some examples to adapt:

**How do you manage access?**

- **Weak:** "Access is based on least privilege."
- **Better:** "Access to production is limited to the operations team and requires multi-factor authentication. Permissions are reviewed every quarter."

**Do you test your backups?**

- **Weak:** "Yes."
- **Better:** "The production database is backed up daily. We restore a backup to a separate environment twice a year, and record the result."

**Do you do penetration tests?**

- **Weak:** "We perform regular testing."
- **Better:** "An external company tests the web application and API every year. A summary is available on request."

These are examples of how to write, not of what you have to do. Only use the numbers that are true for you.

## Dare to answer no

A plain no with an explanation is better than a vague yes. For example: "No, we don't have a SOC 2 report. We are certified against ISO 27001, and can share the certificate and Statement of Applicability."

If something doesn't apply, say why. "We have no offices with servers" explains more than "N/A".

## Use a standard questionnaire

A completed standard questionnaire can replace some of the custom ones. One example is the [CAIQ](https://www.arphie.ai/blog/caiq-questionnaire) from the Cloud Security Alliance, made for cloud services. Version 4.1 has 283 questions, and there is a shorter Lite version with 138.

You can also publish a completed CAIQ in the alliance's public STAR registry, as STAR Level 1. That is a self-assessment, so don't present it as a certification.

Not every customer will accept it. It is still reasonable to send it first, and ask which questions are left.

## When a questionnaire arrives

1. Check who is asking, which product it is about, and when they need it.
2. Send the link to the Trust Center, and ask if it covers what they need.
3. Fill in the rest from the library.
4. Send new or unusual questions to the person who knows the answer.
5. Read it through before it goes out. Look for promises about the future, and answers for the wrong product.
6. Save a copy, and add the new answers to the library.

Tools and AI can suggest answers from your library. A person still has to read them, because a confident answer about a control you don't have is worse than a late one.

## Common mistakes

- **Letting sales fill the gaps.** They need approved answers, and somebody to ask when there isn't one.
- **Answering for the future.** "We will have this in the second quarter" can be read as a commitment.
- **Never deleting.** Old answers keep getting reused until somebody removes them.
