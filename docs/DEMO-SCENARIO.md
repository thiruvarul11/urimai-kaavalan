# URIMAI KAVALAN (உரிமை காவலன்) — INSTITUTIONAL DEMONSTRATION SCENARIO

> **Core Principle:**
> *"Protecting Legal Rights Through Responsible, Explainable and Human-Supervised Technology."*
> *"AI may assist the justice process. AI must NEVER become the justice process."*

---

## 1. Overview & Demonstration Notice

This document details the **16-Step End-to-End Institutional Demonstration Scenario** for Urimai Kavalan. 

> [!NOTE]
> All prisoner records, case numbers, and family contact details used in this demonstration are **clearly labeled synthetic demonstration data**. Live government integration interfaces (eCourts, ICJS, e-Prisons) operate in safe mock mode labeled `OFFICIAL_AUTHORIZATION_REQUIRED`.

---

## 2. 16-Step Demonstration Workflow

### Step 1: Public Landing Page (`http://localhost:3000/`)
- Navigate to the homepage. Observe the warm amber/saffron visual identity, core principles, and legal technology safeguards.

### Step 2: Know Your Rights (`#know-rights`)
- Scroll to the Know Your Legal & Remand Rights section. Review statutory guarantees: 24-hour production mandate (Sec 57/187 BNSS), Section 479 BNSS default bail, Article 39A free legal aid, and the right to inform family upon arrest.

### Step 3: Public Legal & Case Lookup (`#search-case`)
- Enter `Crl.OP/2026/1029` or `BNSS 479` in the search bar. Click **Search**.
- Observe verified statutory provision match: **BNSS 2023 Section 479** (Maximum Period for Undertrial Detention).

### Step 4: Source Provenance Traceability
- Expand provision details. Observe exact Gazette page number and SHA-256 hash provenance (`54b27a4f2786dc5867c2cc23391e8359b3b29125684119acbc652d1630a716d6`).

### Step 5: Institutional Login (`http://localhost:3000/login`)
- Click **Institutional Portal Access** or **Sign In**. Click the **Advocate (LADCS)** quick-login preset button (`advocate@demo.urimaikavalan.org`). Click **Sign In to Portal**.

### Step 6: Advocate Dashboard (`/advocate/dashboard`)
- Upon login, observe automatic redirect to the LADCS Advocate Dashboard. Review active undertrial cases, pending bail applications, and hearing schedules.

### Step 7: Case Detail Inspection (`/advocate/cases/1`)
- Open case record `Crl.OP/2026/1029` (Accused: Murugan S., Offence: Theft under Sec 303 BNS, Custody: 180 Days).

### Step 8: Deterministic Legal Retrieval
- Execute legal search query: `undertrial bail detention 180 days`. Observe retrieved statutory context from Section 479 BNSS.

### Step 9: RAG Petition Draft Generation
- Click **Generate Draft Petition**. Select petition type `SECTION_479_BNSS_BAIL_PETITION`. Click **Generate Draft**.

### Step 10: Automatic PII Redaction
- Observe that sensitive fields (accused name, family phone) are scrubbed before prompt assembly and restored only in the advocate review interface.

### Step 11: Mandatory Citation Validation
- Observe that the generated petition draft contains explicit statutory citations (`Section 479 BNSS`). `CitationValidatorService` marks the draft `CITATION_VALIDATED`.

### Step 12: Human-in-the-Loop Advocate Review
- Observe initial petition state: `AI_DRAFT`. Click **Approve & Sign Petition**. State updates to `HUMAN_REVIEWED` with advocate bar council signature (`TN/1482/2012`).

### Step 13: Decision Support Evaluation
- Trigger decision support evaluation for Section 479 BNSS eligibility.

### Step 14: Non-Autonomous "REVIEW REQUIRED" Output
- Observe evaluation recommendation: `recommendationStatus: "REVIEW REQUIRED"`. Confirm zero automated verdicts ("bail approved", "acquittal") are produced.

### Step 15: Admin & Audit Trail Verification (`/admin/dashboard`)
- Log in as System Admin (`admin@demo.urimaikavalan.org`). Open Audit Logs. Observe immutable event entries for `USER_LOGIN`, `GENERATE_RAG_PETITION_DRAFT`, and `REVIEW_RAG_PETITION_DRAFT`.

### Step 16: Secure Session Sign Out
- Click **Sign Out** in top header. Session token is destroyed and user is returned to the public landing page.
