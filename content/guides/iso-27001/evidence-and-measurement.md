---
title: "How to collect ISO 27001 evidence and measure what works"
summary: "What counts as ISO 27001 evidence, how to collect it as part of normal work, a yearly plan you can copy, and how to choose useful measurements."
order: 6
updatedDate: 2026-12-22
---

Once the controls are chosen and the policies are approved, you have to do what you said. Clause 8 is about running the system, and clause 9.1 is about knowing whether it works. Evidence is what connects the two.

## What counts as evidence

Evidence is anything that shows that something happened: a ticket, a log, an approval, meeting notes, a configuration or a report. Good evidence shows what was done, by whom, when, and what the result was.

| Control | Weak evidence | Better evidence |
| --- | --- | --- |
| Access review | "We review access regularly" | The review with a date, a reviewer and the accounts that were removed |
| Backup | A screenshot of a green status icon | A restore test with the date, the time it took and the result |
| Training | The training slides | A list of who has completed it, and follow-up of those who haven't |
| Supplier review | The supplier's certificate | Your assessment of the supplier, with the certificate attached |

## Collect it where the work happens

Evidence gathered the week before an audit is stressful to find and often incomplete. It is easier when the work leaves a trace by itself:

- Use tickets for access requests, changes and incidents.
- Use pull requests to show code review and approval.
- Put recurring tasks in the calendar or ticket system with an owner.
- Export reports directly from the system instead of taking screenshots, when you can.

A compliance tool can collect some of this automatically. It can't decide whether the result is good enough, so someone still has to look at it.

Avoid collecting more personal data or secrets than you need. A list of evidence can become a sensitive document in itself. Decide who can see it and how long you keep it.

## Make a plan for the year

The standard often says "at planned intervals" and lets you decide what that means. One way to spread the work:

| When | What |
| --- | --- |
| Every month | Follow up vulnerabilities, open actions and incidents |
| Every quarter | Review access to important systems, check objectives, test a restore |
| Twice a year | Review the risk register and important suppliers |
| Every year | Full risk assessment, policy review, incident exercise, internal audit, management review |
| When something changes | New risk assessment, updated Statement of Applicability |

This is an example, not a requirement. Set intervals based on risk, and choose ones you can keep.

## Choose what to measure

Clause 9.1 asks you to decide what to monitor and measure, how, when, by whom, and who evaluates the result. Start with the decisions you want to be able to make. A few useful measurements:

- Share of critical vulnerabilities fixed within your target time.
- Time from when someone leaves until their access is removed.
- Share of planned access reviews completed on time.
- Time to restore an important system in the latest test.
- Number of overdue actions from risks, audits and incidents.

Set a target for each, and decide what happens if you miss it. If the answer is nothing, you can probably stop measuring it.

Be careful with numbers that are easy to misread. More reported incidents can mean that security got worse, or that people have started to report.

## Handle changes

Clause 6.3 asks that changes to the management system are planned, and clause 8.1 that you control planned changes and review the consequences of unintended ones. Ask a few questions before a new product, a reorganization or a change of supplier:

1. Which risks change?
2. Which controls, documents and owners are affected?
3. Who needs to know?

## Learn from what goes wrong

Clause 10.2 describes what to do when something doesn't meet a requirement, whether you found it yourself or someone else did:

1. Correct it and deal with the consequences.
2. Find the cause, and check whether the same problem exists elsewhere.
3. Decide on an action that addresses the cause.
4. Check later that the action worked.

Keep a record of the problem, the action and the result. "The access review was missed because the owner had left, so ownership is now checked when someone leaves" is a good entry. "Reminded the team" rarely is, because it doesn't change the cause.

## Common mistakes

- **Doing the work without leaving a trace.** To an auditor, it is hard to tell from not doing it.
- **Creating evidence afterwards.** Never backdate anything. If a review was missed, record it, do it now, and fix the cause.
- **Measuring what is easy to count.** The number of blocked emails says little about whether you are secure.

Next, check your own work with an [internal audit and a management review](/guides/iso-27001/internal-audit-and-management-review).
