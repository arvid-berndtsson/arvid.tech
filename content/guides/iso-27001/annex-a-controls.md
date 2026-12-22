---
title: "A guide to the ISO 27001 Annex A controls"
summary: "What the 93 Annex A controls cover, theme by theme, which 11 were new in 2022, and how to put them to work without 93 separate projects."
order: 4
updatedDate: 2026-12-22
---

Annex A lists 93 controls in four themes. It is a checklist for finding gaps, not a list of things everyone must do. You decide which ones you need in the [risk assessment](/guides/iso-27001/risk-assessment) and record the decision in the [Statement of Applicability](/guides/iso-27001/statement-of-applicability).

Annex A only gives each control a name and a sentence or so. ISO/IEC 27002 has the same controls with guidance on how to implement them, and is worth having next to you when you do the work.

## Organizational controls (5.1 to 5.37)

The largest group. It covers how you govern security and what you agree with others.

| Area | Examples | What it can look like |
| --- | --- | --- |
| Policies and roles | 5.1, 5.2 | Approved policies that are reviewed, and named responsibilities |
| Assets and information | 5.9, 5.12 | A list of systems and data with owners, and a simple classification |
| Access | 5.15, 5.18 | Rules for who gets access, and regular reviews |
| Suppliers and cloud | 5.19 to 5.23 | A review before you buy, security terms in contracts, and follow-up |
| Incidents | 5.24 to 5.28 | A way to report, a way to assess, and a review afterwards |
| Continuity | 5.29, 5.30 | Plans for disruptions, and tests of them |
| Legal and privacy | 5.31, 5.34 | A list of requirements that apply to you, and who follows them |

## People controls (6.1 to 6.8)

These follow a person through employment: screening, terms of employment, training, a disciplinary process, and responsibilities that remain after someone leaves. The group also covers confidentiality agreements, remote working and how people report security events.

Much of this is already done by HR. Start by finding out what exists before you write something new.

## Physical controls (7.1 to 7.14)

Offices, entry, equipment, cabling, storage media and safe disposal. If you work remotely and run everything in the cloud, several of these may not apply, but look at each one. Laptops still leave the building, and screens can still be read on a train.

## Technological controls (8.1 to 8.34)

| Area | Examples | What it can look like |
| --- | --- | --- |
| Devices and access | 8.1, 8.2, 8.5 | Managed laptops, few administrators, multi-factor authentication |
| Protection | 8.7, 8.8, 8.9 | Malware protection, vulnerability handling, secure configuration |
| Data | 8.10 to 8.13 | Deletion, masking, leakage prevention and tested backups |
| Logging and monitoring | 8.15, 8.16 | Logs from important systems, and someone who reacts to them |
| Networks and encryption | 8.20 to 8.24 | Segmented networks, web filtering and rules for cryptography |
| Development and change | 8.25 to 8.32 | Code review, testing, separate environments and controlled changes |

## The 11 controls that were new in 2022

If you are working from older material, these are the ones it will be missing:

- 5.7 Threat intelligence
- 5.23 Information security for use of cloud services
- 5.30 ICT readiness for business continuity
- 7.4 Physical security monitoring
- 8.9 Configuration management
- 8.10 Information deletion
- 8.11 Data masking
- 8.12 Data leakage prevention
- 8.16 Monitoring activities
- 8.23 Web filtering
- 8.28 Secure coding

Most of the others were kept, updated or merged from the 2013 edition. Certificates for that edition stopped being valid on 31 October 2025 at the latest.

## Group the controls into routines

Working through 93 controls one by one creates 93 small projects. Several controls are often handled by the same routine, for example:

- **When someone joins, changes role or leaves:** screening, terms, training, access rights and return of equipment.
- **When you buy a service:** supplier review, cloud requirements, contract terms and an entry in the asset list.
- **When you change code:** secure coding, testing, separated environments and change management.
- **When something goes wrong:** reporting, assessment, response, evidence and lessons learned.

Build the routine once, then point to it from each control.

## What an implemented control needs

For each control, you should be able to answer four questions:

1. What do we do?
2. Who is responsible?
3. How often, or when, does it happen?
4. Where can someone see that it happened?

If the last answer is missing, the control may still work, but you can't show it. Read more about [evidence and measurement](/guides/iso-27001/evidence-and-measurement).

## Where to start

Your risks decide the order. If you have no other lead, look first at access and multi-factor authentication, tested backups, vulnerability handling, incident reporting and the suppliers who hold your most important data. Many other controls depend on these.

## Common mistakes

- **Treating Annex A as the standard.** Clauses 4 to 10 are the requirements. An organization with 93 controls and no risk assessment doesn't meet them.
- **Buying a tool for each control.** Check what your existing systems can already do.
- **Writing controls nobody can follow.** A simple rule that people keep is better than a strict one with constant exceptions.
