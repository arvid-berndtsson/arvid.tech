---
title: "How to write ISO 27001 policies people can use"
summary: "Which policies you need for ISO 27001, how to structure and approve them, and how to keep the documentation short enough to be read."
order: 5
updatedDate: 2026-12-22
---

ISO 27001 requires less documentation than its reputation suggests. Clause 7.5 asks for the documents the standard names, plus what you decide you need for the system to work. The rest is up to you. The full list of required documents is in the chapter on [audit preparation](/guides/iso-27001/audit-preparation).

## Separate the levels

Mixing rules, instructions and records in one document makes it hard to read and hard to update. Keep them apart:

| Level | Answers | Example |
| --- | --- | --- |
| Policy | What applies, and why | Access is given based on need and reviewed regularly |
| Procedure | Who does what, and when | The system owner reviews access every quarter |
| Instruction | How to do it | Steps for exporting the user list and recording the result |
| Record | What happened | The review from March, with the accounts that were removed |

Policies change rarely and are approved by leadership. Instructions change often and can be approved by the team that uses them.

## Which policies do you need?

Clause 5.2 requires one information security policy. Control 5.1 adds topic-specific policies, and your risks decide which. Common ones are:

- Acceptable use of devices, systems and information
- Access control
- Information classification and handling
- Supplier security
- Incident management
- Backup and continuity
- Secure development
- Cryptography

They don't have to be separate files. A small company can keep several topics in one document, as long as people can find the part that applies to them.

## Write for the reader

Before you write, decide who will read it and what they should do differently afterwards. Then keep to a simple structure:

1. Purpose, in one or two sentences.
2. Who it applies to.
3. The rules.
4. Who is responsible.
5. What to do if you can't follow it.

Compare these two rules:

- **Weak:** "Appropriate measures shall be taken to ensure adequate protection of mobile devices."
- **Better:** "Lock your screen when you leave your computer. Report a lost laptop or phone to the security team the same day."

Only write what you do or are about to do. An auditor compares your policies with reality, and a strict rule that nobody follows is a finding you have written yourself.

## Allow exceptions

There will be a system that can't use multi-factor authentication, or a team that needs local administrator rights for a while. Decide how someone asks for an exception, who approves it, and when it ends. Record the risk in the same way as your other risks.

An exception with an end date is under control. One that nobody wrote down isn't.

## Keep documents under control

Clause 7.5 asks you to handle documents in an orderly way. In practice:

- Each document has a title, an owner, a version and a date.
- Someone suitable has reviewed and approved it.
- People can find the current version, and old ones aren't used by mistake.
- Confidential documents are only available to those who need them.
- Documents from outside that you depend on are identified too.

A wiki with version history, a document system or a Git repository can all work. Choose the place where people already look.

## Make sure people know

Clause 7.3 asks that people who work for you know about the policy, how they contribute, and what it means if the requirements aren't followed. A signature shows that someone opened the document. It doesn't show that they understood it.

Short training with examples from your own work helps more. So does mentioning the rule where it is needed, such as in the form for ordering a new system.

## Common mistakes

- **Buying a template package and changing the name.** Templates are good for checking that you haven't missed anything, but the rules have to be yours.
- **Copying the standard's wording.** People shouldn't need to know ISO 27001 to follow your policy.
- **Setting review dates nobody keeps.** A yearly review that happens is better than a quarterly one that doesn't.
- **Repeating the same rule in several places.** Sooner or later they will say different things. Write it once and link to it.
