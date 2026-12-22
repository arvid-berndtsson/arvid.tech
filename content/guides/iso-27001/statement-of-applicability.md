---
title: "How to write a Statement of Applicability"
summary: "What ISO 27001 requires in a Statement of Applicability, a table layout you can copy, and the mistakes that cause problems in an audit."
order: 3
updatedDate: 2026-12-22
---

The Statement of Applicability (SoA) lists the security controls you have decided you need, explains why, and says whether each one is in place. It connects your risk assessment to the controls people work with every day, and auditors use it as a map of your management system.

## What the standard requires

Clause 6.1.3 d) asks for a statement that contains four things:

1. The controls you have determined are necessary.
2. The justification for including them.
3. Whether each necessary control is implemented.
4. The justification for excluding any Annex A control.

Annex A is a reference list for checking that you haven't missed anything. You choose controls based on your risks, compare the result with Annex A, and can add controls of your own.

## A layout you can copy

A spreadsheet or a table in your compliance tool is enough. One row per control works well:

| Column | What to write |
| --- | --- |
| Control | Number and name, for example 5.23 Information security for use of cloud services |
| Applicable | Yes or no |
| Justification | The risk, legal requirement or contract that makes it necessary, or why it is excluded |
| Status | Implemented, partly implemented or planned |
| Owner | The role that is responsible for the control |
| Reference | Link to the policy, process or system where the control lives |

Only the first four are needed to answer the standard. Owner and reference are optional, but they make the document useful outside the audit.

Filled in, it can look like this:

| Control | Decision | Justification |
| --- | --- | --- |
| 5.23 Information security for use of cloud services | Applicable, in place | Treats risk R-12, misconfigured cloud storage |
| 8.13 Information backup | Applicable, partly in place | Treats risk R-04, lost customer data, and required by customer contracts |
| 8.30 Outsourced development | Excluded | All development is done by our own employees |

Here, the applicable and status columns are combined to save space.

If an excluded control becomes relevant, for example because you hire a development agency, the row has to change.

## Writing good justifications

A justification should make sense to someone who wasn't in the room. Compare these two for the same control:

- **Weak:** "Best practice."
- **Better:** "Customer data is stored in cloud services. Treats risk R-12, misconfigured cloud storage, and is required by customer contracts."

Exclusions need the same care. "We have no data centre or server room, and equipment is covered by our cloud provider's controls" can be checked. "Not relevant" can't.

## Common mistakes

- **Starting with the SoA.** Without a risk assessment behind it, the justifications have nothing to point to.
- **Excluding controls because they aren't in place yet.** A control you need but haven't implemented is applicable, with a planned status and an entry in the risk treatment plan.
- **Marking everything as implemented.** The auditor will ask for evidence for the rows they sample.
- **Letting it go stale.** Review the SoA when risks, suppliers, products or the scope change, and keep version history.

## Before you call it done

- Every Annex A control has a decision and a reason.
- Every treated risk points to at least one control in the SoA.
- The status of each control matches what you can show today.
- The risk treatment plan covers everything that isn't fully implemented.

For an overview of what the controls cover, see the [guide to Annex A](/guides/iso-27001/annex-a-controls).
