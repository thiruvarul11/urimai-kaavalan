# URIMAI KAVALAN (உரிமை காவலன்) — Proposed Solution

## 1. Solution Overview

**URIMAI KAVALAN (உரிமை காவலன்) — Justice Companion** is an enterprise AI-assisted legal access and undertrial support platform. It serves as an institutional bridge connecting:
- Undertrial Families
- District Legal Services Authorities (DLSA)
- Legal Aid Defense Counsel System (LADCS) Advocates
- Paralegal Volunteers (PLVs)
- Prison & Law Enforcement Authorities

```
+-----------------------------------------------------------------------------------+
|                        URIMAI KAVALAN CORE ARCHITECTURE                           |
+-----------------------------------------------------------------------------------+
|  [Verified Statutory Corpus] ---> [Deterministic Rule Engine] ---> [Explainable AI] |
|                                                                         |         |
|  [10-Language i18n + Voice]  <---  [Human Legal Reviewer Signoff] <------+         |
+-----------------------------------------------------------------------------------+
```

---

## 2. Core Pillars of the Solution

### Pillar 1: Explainable Bail Eligibility Screening
- **Statutory Logic:** Evaluates Section 479 BNSS (1/3rd detention threshold for first-time offenders; 1/2 for non-first-time offenders) and Section 187 BNSS default bail triggers.
- **Explainable Factors:** Provides a itemized checklist of met/unmet factors, confidence band (`HIGH`, `MEDIUM`, `LOW`), exact statutory citations, and recommended next steps.
- **Human Signoff:** All AI assessments are initialized in `PENDING_REVIEW` (`AI_DRAFT`) state, allowing panel advocates or DLSA officers to approve, modify, or reject with notes.

### Pillar 2: DLSA Case Priority Triage Engine
- Automatically scores case urgency (0–100) and categorizes queue into `CRITICAL`, `HIGH`, `MEDIUM`, and `LOW` bands.
- Priority factors include: unrepresented undertrials, statutory deadline proximity, prolonged detention, and vulnerable prisoner demographics.

### Pillar 3: Stakeholder Recommendation & Matching
- Multicriteria recommendation engine matches panel lawyers and PLVs based on district, language compatibility, case type specialization, current caseload, and availability.

### Pillar 4: Multilingual & Low-Literacy Access
- **10 Indian Languages:** Instant switching across English, Tamil, Hindi, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi.
- **Voice AI Assistant:** Interactive microphone interface for spoken legal inquiries in Indian languages.
- **Low-Literacy Design:** Large touch targets, intuitive visual status badges, and simplified legal explanations.

### Pillar 5: Document Intelligence & OCR
- Processes uploaded PDF/image FIRs, remand orders, and chargesheets.
- Displays extracted key fields side-by-side with original document under the explicit label: *"AI extracted — verify before saving"*.

### Pillar 6: Operational & Support Modules
- **Bail Bond Navigator:** Step-by-step surety documentation guide for families.
- **UTMC Report Exporter:** One-click quarterly Undertrial Review Committee report generation (CSV/JSON/Printable).
- **Offline Intake Manager:** Local intake draft storage with "Pending Sync" status badge for low-connectivity field environments.

---

## 3. Grounding Principles & Safety Controls

| Principle | Technical Implementation |
|---|---|
| **No Unsupervised AI Decisions** | Every AI output requires human legal reviewer approval |
| **No Hallucinated Citations** | Enforcement of *"No Citation = No Legal Claim"*; all claims link to verified statutory corpus |
| **Data Privacy & Protection** | Server-side PII redaction (phones, emails masked) and JWT authentication |
| **Auditable Human Override** | Every human signoff/override is permanently logged in `HumanOverrideLog` |
