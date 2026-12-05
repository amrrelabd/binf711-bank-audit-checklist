# Cybersecurity Audit Checklist: Commercial Bank

BINF 711 Information Security, Winter 2026. Course project.

An interactive audit checklist for assessing the security posture of a commercial bank (retail, online banking and card issuing). It contains **32 checklist items** in **7 functional domains**, and every item is mapped to recognized industry standards.

**Live checklist:** `https://<your-github-username>.github.io/<repo-name>/` (replace after publishing; see below)

## Files

| File | Purpose |
|---|---|
| `index.html` | The checklist app (no installation, no external libraries) |
| `data.js` | All checklist content (English + Arabic) and the standards reference library |
| `README.md` | This file |

## Functional domains

| Domain | Items |
|---|---|
| Access Control & Identity Management | ACC-01 … ACC-05 |
| Data Protection & Encryption (data at rest, key management) | DAT-01 … DAT-07 |
| Network & Infrastructure Security (data in transit) | NET-01 … NET-07 |
| Data-in-Use & Platform Integrity | USE-01 … USE-04 |
| Asset & Vulnerability Management | AVM-01 … AVM-03 |
| Incident Response & Business Continuity | IRB-01 … IRB-04 |
| Vendor & Supply Chain Risk | VSC-01 … VSC-02 |

Each item contains: **TL;DR, Section, Standard & Control, Audit Question, Associated Action Items, Risk / Severity (Low/Medium/High), Urgency (Immediate / 1–2 Weeks / 1–3 Months), Justification** and the **Responsible stakeholder**.

## Standards referenced

- **PCI DSS v4.0.1**, the payment-card industry standard for banks that store, process or transmit card data
- **NIST SP 800-53 Rev. 5** (Release 5.2.0), security and privacy controls
- **NIST Cybersecurity Framework (CSF) 2.0**
- **ISO/IEC 27001:2022 Annex A**
- Supporting NIST guidance: SP 800-57 Pt. 1 Rev. 5 (key management), SP 800-52 Rev. 2 (TLS), SP 800-77 Rev. 1 (IPsec VPNs), SP 800-88 Rev. 2 (media sanitization), SP 800-193 (platform firmware resiliency), SP 800-61 Rev. 3 (incident response), NIST IR 8320 (hardware-enabled security / confidential computing)

Hover over any standard tag to preview it, or click it to open the exact reference with a link to the official source:

- **NIST SP 800-53 and NIST CSF 2.0:** the exact published text (verbatim).
- **PCI DSS:** a summary in our own words with a link to the official PCI SSC document library, because the PCI DSS text is copyrighted.
- **ISO/IEC 27001:** the Annex A control number and title. The full control text is only in the purchased standard.

## Using the checklist in the client session

1. Open a domain and expand an item. Read the **audit question** to the client.
2. As the client answers, tick the **action items** that are verified and record their answer or evidence in **Client response / outstanding issues**.
3. Set the outcome: **Compliant (completed)**, **Partially compliant** or **Non-compliant**.
4. Use **Hide completed** to keep only open items on screen; filter by domain or risk, or search (e.g., `MFA`, `3.5.1`, `AC-6`).
5. At the end, click **Prioritized remediation report**. It lists every unresolved item ordered by urgency (Immediate → 1–2 Weeks → 1–3 Months), then by risk, with the outstanding action items, owner and client notes. Use **Print / Save as PDF** to hand it to the client.
6. Switch between **English** and **العربية** at any time.

Progress is saved automatically in the browser (localStorage). **Reset session** clears it.

## Publishing on GitHub Pages

1. Create a public GitHub repository and upload `index.html`, `data.js` and `README.md` to its root.
2. Go to **Settings → Pages**, set **Source: Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
3. After about a minute the site is live at `https://<username>.github.io/<repo-name>/`. Open it and test it before the grading session.

You can also open `index.html` locally by double-clicking it. It needs no server and no internet connection, except for the links to the official standards.
