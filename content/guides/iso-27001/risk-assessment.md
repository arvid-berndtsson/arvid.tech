---
title: "How to run an ISO 27001 risk assessment"
summary: "A simple risk assessment method that meets ISO 27001: set the criteria, find the risks, score them, decide what to do and get the decisions approved."
order: 2
updatedDate: 2026-12-22
---

The risk assessment decides which controls you need, so almost everything else in ISO 27001 depends on it. The standard doesn't prescribe a method. It asks that yours is documented and gives consistent, valid and comparable results when you repeat it.

## 1. Set the criteria first

Before you list any risks, decide:

- How you score likelihood and consequence.
- Which score you accept without further action.
- Who may accept a risk at each level.
- When you redo the assessment.

A scale from 1 to 5 for both likelihood and consequence is common, and easy to explain. Describe each step in words so that two people would give the same risk a similar score:

| Score | Likelihood | Consequence |
| --- | --- | --- |
| 1 | Not expected | Barely noticeable |
| 3 | Could happen in the next few years | Customers notice, or a team loses days of work |
| 5 | Expected this year | Threatens the business or causes serious harm to people |

Adjust the wording to your own organization. The numbers matter less than using them the same way every time.

## 2. Identify the risks

Clause 6.1.2 asks you to identify risks to the confidentiality, integrity and availability of information within your scope, and to name an owner for each risk.

Useful starting points are your most important systems and data, your suppliers, past incidents, and the people who run the processes. Write each risk as a cause and an effect, for example: "A former employee keeps access to the code repository, which leads to leaked source code."

Pick an owner who has the authority to do something about the risk. That is often a department manager rather than the security team.

## 3. Analyse and evaluate

Score each risk, compare it with your acceptance level and put the risks in order. Note the reasoning in a sentence, because you will need it when you review the score next time.

Here is a complete example, using the scale above:

| Field | Example |
| --- | --- |
| Risk | A former employee keeps access to the code repository, which leads to leaked source code |
| Owner | Head of engineering |
| Existing controls | Accounts are removed manually when someone leaves |
| Likelihood | 3, because a manual step has been missed before |
| Consequence | 4, because source code and some customer settings could leak |
| Score | 12, above the acceptance level of 8 |
| Decision | Reduce: single sign-on for the repository, and a quarterly access review |
| Score afterwards | 4, with likelihood 1 and consequence 4 |

Multiplying the two numbers is common but not required. If you do, look separately at risks with low likelihood and very high consequence, because the score can make them look harmless.

## 4. Decide on treatment

For every risk above your acceptance level, choose one or more options:

- **Reduce** it with controls.
- **Avoid** it by stopping the activity.
- **Share** it, for example through insurance or a contract.
- **Accept** it, with a decision from someone who is allowed to.

Compare the controls you choose with Annex A to check for gaps, then record them in the [Statement of Applicability](/guides/iso-27001/statement-of-applicability).

## 5. Get the plan approved

Collect the actions in a risk treatment plan with an owner and a date for each. The standard requires risk owners to approve the plan and accept the risk that remains afterwards. Save that approval, since it is evidence an auditor can ask for.

## Keep it alive

Clause 8.2 asks for a new assessment at planned intervals and when significant changes are proposed or happen. A new product, a major supplier, an acquisition or a serious incident are all good reasons to look again.

## Common mistakes

- **Listing hundreds of small risks.** A list nobody reads doesn't help anyone decide. Group similar risks.
- **Making security the owner of everything.** The business has to own its risks for the decisions to mean something.
- **Scoring after choosing the controls.** Then the assessment only confirms what you had already planned to do.
