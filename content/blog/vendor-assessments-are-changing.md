---
title: "Vendor Assessments Are Losing Their Paper Shield"
date: 2026-12-22
tags: ["security", "compliance", "governance", "procurement"]
summary: "For years, a vendor assessment meant sending a questionnaire, collecting a SOC 2 report, and coming back in a year. Over the last two years, and especially the last few months, banks, regulators, and auditors have started saying that this is not enough."
---

I have completed a large number of vendor assessments as Head of Information Security, and I have answered a lot of security questions from customers on the other side of the table. The routine is familiar to anyone who has done either. A questionnaire goes out, a certificate or a SOC 2 report comes back, someone writes a risk score, and a reminder is set for next year.

That routine is now being questioned by the organizations that used to demand it.

> **[Arvid to add: your own starting point.]** What did you think of vendor assessments when you started doing them, and what do you think now? One concrete example would carry this section.

## What the assessment was supposed to do

The idea is still sound. Before you give another company your data, or build something that depends on them, you should understand what happens if they fail.

The trouble is that the easiest parts to document are not always the parts that matter. A completed questionnaire shows that you asked. It does not show that the answers were true, that they are still true today, or that anyone on your side would act differently because of them.

## The criticism started with the buyers

In April 2025, JPMorganChase's CISO Patrick Opet published [an open letter to the bank's suppliers](https://www.jpmorganchase.com/about/technology/blog/open-letter-to-our-suppliers). It argued that the SaaS model "is quietly enabling cyber attackers", and that security requires "continuous, demonstrable evidence that controls are working effectively, not simply relying on annual compliance checks."

That stood out because of who said it. Large banks are among the most demanding customers a vendor can have, and here was one saying that an annual check was not enough.

The numbers point the same way. Verizon's 2026 Data Breach Investigations Report found that [48% of breaches involved a third party](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds), up 60% from the year before.

## Then the evidence itself was questioned

The usual answer to a weak questionnaire is to ask for independent proof instead, such as a SOC 2 report or an ISO 27001 certificate. In March 2026, that became harder to take for granted too.

An anonymous whistleblower alleged that the compliance startup Delve had fabricated audit evidence and sent customers to auditors who approved nearly identical reports. [Delve denies the claims](https://www.ians.com/news/delve-allegations-expose-weak-points-in-modern-compliance) and says that it does not issue compliance reports. I am not in a position to say who is right.

What happened next matters whoever is right. In May, the AICPA, the body behind SOC 2, [told its peer reviewers](https://www.journalofaccountancy.com/issues/2026/may/aicpa-guides-peer-reviewers-to-address-soc-2-risks/) to look for engagements with identical reports, risk assessments, sample sizes, and testing procedures. It also warned that some firms lean too heavily on third-party SOC platforms.

A SOC 2 report is still useful, but somebody has to read it. Who was the auditor? Does the scope cover the product you are buying? Which exceptions were found? Which controls does the vendor expect *you* to run?

## The last few months

This autumn, the same criticism came from several directions at once:

- **September 9:** JPMorganChase went further and said that third-party risk management should [move away from manual, document-based assessments](https://www.jpmorganchase.com/newsroom/from-the-desk-of/modernizing-third-party-risk-management) towards standardized, automated, and machine-readable evidence. It was also clear that modernizing must not mean lowering the standard.
- **September 15:** US banking regulators [proposed replacing their 2023 third-party risk guidance](https://www.govinfo.gov/content/pkg/FR-2026-09-15/pdf/2026-18859.pdf). They want the focus on material risk "rather than ineffective and counter-productive check-the-box exercises", and say that banks may choose not to keep extensive inventories of limited-risk relationships. The [comment period closed on December 16](https://www.occ.gov/news-issuances/news-releases/2026/nr-ia-2026-100.html), so this is still a proposal.
- **November 13:** KuppingerCole analyst Jonathan Care [told TechTarget](https://www.techtarget.com/news/the-2027-ciso-playbook-govern-ai-agents-and-prepare-for-vendor-failures/874591/): "Third-party risk programs run on annual questionnaires. AI dependencies change weekly." His verdict was "That isn't risk management. It's paperwork."
- **November 25:** 1Password [disclosed an incident](https://1password.com/blog/update-on-nov-2026-security-incident) in which an attacker used an employee's GitHub account to push malicious code to backend services. Vault contents were not affected, according to the company, but account data for a subset of users was.

The 1Password case shows the practical side. On a day like that, last year's questionnaire does not help much. You need to know whether you use the service, what you use it for, who owns it internally, and who is going to read the incident report and act on it.

The AI point is just as practical. A vendor you approved in January may have added an AI feature, a new model provider, and a new subprocessor by June. The assessment can still be in date while describing a service that no longer exists in that form.

> **[Arvid to add: what changed for you in recent months.]** Is it AI features appearing in tools you already approved, AI-written questionnaire answers, incidents, or something else?

## Europe is not dropping the requirement

It would be easy to read all this as permission to stop. For many organizations in Europe, it is not.

Sweden's new [Cybersecurity Act](https://data.riksdagen.se/dokument/sfs-2025-1506.html), which implements NIS2, has applied since January 15, 2026. Supply chain security is one of the measures that covered organizations must have in place. But the law does not mention questionnaires, or prescribe any other method for assessing a supplier. The requirement is to manage the risk, and the form is largely up to you.

The European Commission has noticed the side effects as well. Its January 2026 proposal to amend NIS2 [describes](https://data.consilium.europa.eu/doc/document/ST-5627-2026-INIT/en/pdf) how organizations request extensive information from suppliers through "heterogeneous questionnaires, formats, and processes". It suggests guidelines on the right level of detail for such requests. That would not ban questionnaires, and it is not law yet, but it recognizes that everyone sending everyone else a different spreadsheet has a cost.

## "Continuous monitoring" is not a magic word

The popular replacement is continuous monitoring. There is a real idea behind it, but many of the loudest voices calling questionnaires dead are also selling the alternative.

An outside-in scan can tell you that a vendor has an expired certificate. It cannot tell you how support staff access your data, or whether backups have ever been restored. A dashboard that nobody acts on is just a questionnaire with better graphics.

Practice is also more mixed than the headlines. In an [IDC survey from August 2026](https://securityscorecard.com/wp-content/uploads/2026/09/IDC-Spotlight.pdf) of 1,226 organizations that use third-party risk software, 37.6% named continuous control monitoring as their main cadence, 45.5% reassessed when something happened, and 16.5% relied purely on point-in-time reviews. The paper was sponsored by SecurityScorecard, which sells this kind of product, and it only covers organizations that already have such tools.

## What a useful assessment looks like

If the goal is a decision rather than a document, the work looks different:

1. **Start with your own use.** What data will they have, what will they connect to, and what stops working if they disappear? You can answer this without sending the vendor anything.
2. **Let the risk decide the effort.** A tool for booking meeting rooms and your identity provider should not get the same review.
3. **Read what already exists.** Check the trust center, the audit report, and the subprocessor list first. Then ask only about what is missing.
4. **Ask fewer, sharper questions.** "Do you have an incident response plan?" always gets a yes. "When did you last test it, and what did you change afterwards?" tells you something.
5. **Reassess when something changes.** New data, a new integration, a new AI feature, an acquisition, or an incident are better triggers than a date in the calendar.
6. **Reduce the damage on your side.** Limit permissions, use single sign-on, remove old integrations, and know how you would leave. These controls work even when the vendor's answers were wrong.
7. **Write down the decision.** Record who accepted which risk, and why. If no answer could have changed the outcome, it was not an assessment.

> **[Arvid to add: what you do in practice.]** Which of these match how you work, which would you remove, and is there a question you always ask, or have stopped asking?

## Closing thought

Vendor assessments are not becoming less important. We depend on more vendors than before, and those vendors change faster than before. What is losing its value is the paper shield: the idea that a completed form protects you.

The question is not whether the vendor filled in every row. The question is what you would do differently now that you know the answers.

> **[Arvid to add: your verdict.]** Confirm or replace this ending so that the conclusion is yours.
