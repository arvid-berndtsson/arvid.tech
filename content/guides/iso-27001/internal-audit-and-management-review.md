---
title: "How to run an internal audit and a management review"
summary: "How to plan and carry out an ISO 27001 internal audit, write findings that lead to action, and hold a management review that ends in decisions."
order: 7
updatedDate: 2026-12-22
---

The internal audit tells you whether the system works as intended. The management review is where leadership decides what to do about it. Both are required, and both have to be done before the certification audit.

## Internal audit

Clause 9.2 asks you to audit at planned intervals. You check two things: whether you meet the standard and your own requirements, and whether the system works in practice.

### 1. Make a programme

The audit programme describes how often you audit, with which methods, who is responsible, and how you plan and report. Take into account how important each area is and what earlier audits found.

You don't have to audit everything at once. You can split the year into parts, for example access and suppliers in spring, and development and incidents in autumn. Before the first certification, plan to cover all of clauses 4 to 10 and the controls you have selected.

### 2. Choose an auditor

Auditors have to be objective and impartial, so nobody should audit their own work. In a small company, that is often the hardest part. Some options:

- A colleague from another team who gets time to prepare.
- Two people who audit each other's areas.
- An external auditor or consultant, but not the person who built the system for you.

The auditor needs to understand the standard and how to ask questions. They don't need to be an expert on every system.

### 3. Prepare and carry it out

Set the scope and the criteria for each audit. Criteria are what you compare with: the standard, your policies, or a contract. Then read the documents, choose samples and talk to people.

Ask open questions, and ask to see examples:

- "How do you give a new colleague access? Can you show me the latest one?"
- "What happened after the last incident?"
- "Which supplier did you review most recently, and what did you find?"
- "What do you do when you can't follow this rule?"

Choose the samples yourself. If the person you are auditing picks them, you will see the best ones.

### 4. Write findings that can be acted on

A finding needs three parts: the requirement, what you saw, and the evidence.

- **Weak:** "Access reviews need to be improved."
- **Better:** "The access procedure requires a review every quarter. No review was recorded for the finance system in the second and third quarters. Checked in the ticket system on 14 October."

Sort findings into nonconformities and suggestions, so it is clear which have to be fixed. Report the result to the managers concerned, and give each nonconformity an owner and a date. Then follow the steps for [handling what goes wrong](/guides/iso-27001/evidence-and-measurement#learn-from-what-goes-wrong).

Keep the programme and the results. Both are required documentation.

## Management review

Clause 9.3 asks top management to review the system at planned intervals. Once a year is common, but shorter and more frequent reviews can be easier to fit into meetings you already have.

### What to bring

The standard lists what has to be considered. Use it as the agenda:

1. Actions from previous reviews.
2. Changes in internal and external issues.
3. Changes in what interested parties need and expect.
4. How security has performed: nonconformities and corrective actions, measurements, audit results and objectives.
5. Feedback from interested parties.
6. Results of the risk assessment and the status of the treatment plan.
7. Opportunities to improve.

Send a short summary in advance. Leadership doesn't need to see every vulnerability, but they do need to know which risks are outside the agreed level and what you need from them.

### What should come out

The result has to include decisions on improvements and any changes to the system. Write down what was decided, who does it and when. For example:

> Decision: the risk of a long outage in the customer portal is not accepted. The platform team gets budget for a second region. Owner: CTO. Follow-up in the March review.

If the minutes only say that the report was presented, it is hard to show that a review took place.

## Common mistakes

- **Auditing documents only.** Policies can be perfect while nobody follows them. Talk to people and look at samples.
- **Treating findings as criticism.** People stop telling you things. A finding is about how something works, not about who did it.
- **Doing the audit too late.** Leave time to fix what you find before the external auditor arrives.
- **Reviewing without the right people.** The review belongs to top management, so the security team can't hold it on their own.

When both are done, you are ready for the last [audit preparations](/guides/iso-27001/audit-preparation).
