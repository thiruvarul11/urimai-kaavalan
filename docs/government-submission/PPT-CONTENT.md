# URIMAI KAVALAN (உரிமை காவலன்) — Slide Presentation Content
## 20-Slide Government Presentation Deck

---

### Slide 1: Title Slide
- **Title:** URIMAI KAVALAN (உரிமை காவலன்) — Justice Companion
- **Subtitle:** AI-Assisted Legal Access, Remand Tracking & Undertrial Support Platform
- **Motto:** *"Protecting Legal Rights Through Responsible, Explainable and Human-Supervised Technology."*
- **Core Governance Directive:** *"AI assists. Verified law explains. Humans verify. Courts decide."*
- **Presenter:** Technical & Legal Architecture Team

---

### Slide 2: Executive Summary
- **The Challenge:** Over 75% of Indian prison inmates are undertrials awaiting trial or investigation.
- **The Solution:** URIMAI KAVALAN bridges legal aid authorities, panel advocates, PLVs, and undertrial families.
- **Core Value:** Automates statutory bail tracking under Section 479 & Section 187 BNSS 2023 without black-box AI risks.
- **Key Metrics:** Grounded in 1,060 provisions across BNSS, BNS, and BSA 2023; supports 10 Indian languages; 11 institutional roles.

---

### Slide 3: The Problem Statement
- **Undertrial Over-Incarceration:** Thousands of undertrials remain detained beyond their statutory entitlement.
- **Statutory Deadlines Missed:** Paper-based tracking leads to missed 60/90-day chargesheet windows for mandatory default bail.
- **Information Asymmetry:** Undertrial families cannot track hearing dates or advocate assignments.
- **Literacy & Language Barrier:** Legal documents in English or legal jargon prevent families from exercising constitutional rights.

---

### Slide 4: Existing System Challenges
- **Manual Workload:** DLSA secretaries manually sort through hundreds of undertrial case files without automated triage.
- **Lack of Coordination:** Isolated silos between police stations, prison custody desks, DLSA offices, and court halls.
- **Unregulated AI Risks:** Generic commercial AI chatbots generate hallucinated section numbers and attempt to make autonomous legal decisions.

---

### Slide 5: The Proposed Solution
- **URIMAI KAVALAN Platform:** A unified enterprise civic-tech platform connecting all criminal justice stakeholders.
- **Explainable Bail Screening:** Deterministic rule engine for Section 479 BNSS (1/3rd detention threshold for first-time offenders).
- **Human-in-the-Loop:** All AI outputs initialized in `AI_DRAFT` requiring explicit advocate/DLSA signoff.
- **Multilingual Accessibility:** 10 Indian languages + spoken Voice AI assistant.

---

### Slide 6: Target Users & Institutions
1. **Undertrial Families:** Track case progress, ask voice questions, access surety bond guides.
2. **DLSA Officers & Secretaries:** Prioritize district queues, export UTMC reports, allocate panel lawyers.
3. **LADCS Panel Advocates:** Review AI bail eligibility briefs, signoff reviews, file bail petitions.
4. **Paralegal Volunteers (PLVs):** Scan court orders/FIRs, conduct field intakes, escalate urgent cases.
5. **Prison & Law Enforcement:** Track remand duration, update chargesheet status, verify release warrants.

---

### Slide 7: Core Feature Matrix
- **Explainable Bail Eligibility Engine** (Section 479 & 187 BNSS 2023)
- **DLSA Urgency Priority Triage** (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`)
- **Multicriteria Stakeholder Matching Engine** (Lawyers & PLVs)
- **Document OCR Intelligence** (Side-by-side verification "AI extracted — verify before saving")
- **Voice AI Assistant** (10 Indian languages + ASR/TTS pipeline)
- **Surety & Bail Bond Navigator** (Form 45 BNSS preparation guide)
- **Undertrial Review Committee (UTMC) Exporter** (CSV/JSON/Print)
- **Offline Intake Manager** (Local draft storage with "Pending Sync" badge)

---

### Slide 8: System Architecture
- **Monorepo Stack:** React 18 + TypeScript, Vite 5.4, Node.js + Express, Prisma ORM 5.10, SQLite / PostgreSQL.
- **Layered Architecture:** Presentation Layer ➔ Application/API Layer ➔ Data & Knowledge Layer.
- **Security & Performance:** Helmet HTTP security, CORS rate-limiting, JWT auth, PII scrubbing, audit logging.
- **Containerization:** Docker Compose production specification (`urimaikaavalan_api-data`).

---

### Slide 9: Legal Corpus & Statutory Provenance
- **Verified Corpus Size:** 1,060 statutory provisions loaded.
  - **BNSS 2023:** 531 Sections (Bharatiya Nagarik Suraksha Sanhita)
  - **BNS 2023:** 358 Sections (Bharatiya Nyaya Sanhita)
  - **BSA 2023:** 171 Sections (Bharatiya Sakshya Adhiniyam)
- **Cryptographic Provenance:** SHA-256 hash checksum verification before PDF processing.
- **Strict Rule:** *"No Citation = No Legal Claim"*. Unverified claims automatically rejected.

---

### Slide 10: AI-Assisted Intelligence Architecture
- **Grounded RAG Pipeline:** Vector similarity retrieval over verified India Code statutory text.
- **Explainable Factor Scoring:** Itemized factors list, confidence bands (`HIGH`, `MEDIUM`, `LOW`), statutory section citations.
- **PII Scrubbing:** Phone numbers, emails, and sensitive identifiers redacted prior to LLM embedding.
- **Advisory Disclaimers:** Non-dismissible notice: *"AI-assisted assessment — NOT a court decision."*

---

### Slide 11: Multilingual Access & Voice AI
- **10 Indian Languages:** English, Tamil (`தமிழ்`), Hindi (`हिन्दी`), Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi.
- **Global Selector:** Instant header switcher with `localStorage` persistence.
- **Voice AI Assistant:** Interactive microphone interface (`VoiceAssistantModal`) for spoken queries in native languages.
- **Backend Translation:** `TranslationService` with verified legal dictionary fallbacks.

---

### Slide 12: Bail Eligibility & Urgency Triage
- **Bail Screening Engine:** Evaluates 1/3rd detention threshold for first-time offenders under BNSS Sec 479.
- **Default Bail Trigger:** Monitors 60/90-day chargesheet submission windows under BNSS Sec 187.
- **DLSA Triage Model:** Urgency score (0-100) ranking cases into `CRITICAL`, `HIGH`, `MEDIUM`, `LOW` priority.
- **Human Signoff:** Interactive `BailEligibilityCard` allowing advocates to approve, modify, or reject AI drafts.

---

### Slide 13: OCR, Voice AI & Matching Engines
- **Document OCR:** Parses PDF/image FIRs and remand memos into structured entities. Side-by-side verification interface.
- **Lawyer / PLV Matching:** Evaluates district location, language fluency, specialization, and current active workload.
- **Voice AI Pipeline:** Multi-lingual speech query processing with statutory audio response simulation.

---

### Slide 14: Security & Role-Based Access Control (RBAC)
- **11 Institutional Roles:** `FAMILY`, `ADVOCATE`, `PLV`, `DLSA`, `POLICE`, `PRISON`, `COURT`, `JUDICIAL_RESEARCH`, `NGO`, `LEGAL_REVIEWER`, `ADMIN`.
- **Server-Side Middleware:** `requireRole` middleware enforcing strict route authorization (401/403 errors on breach).
- **Immutable Audit Trail:** All review signoffs, matching allocations, and login events recorded in `AuditLog`.

---

### Slide 15: Human-in-the-Loop Governance
- **`AI_DRAFT` Initialization:** No AI output is recorded as final or submitted to court without human signoff.
- **Human Review Flow:** `AI_DRAFT` ➔ Human Advocate Review ➔ Approved / Modified / Rejected.
- **Audit Logging:** Human reviewer notes and override rationale stored in `HumanOverrideLog`.
- **Rule of Law:** AI assists legal aid counsel; final bail granting remains the exclusive constitutional prerogative of Judicial Courts.

---

### Slide 16: Government Integration Architecture
- **Clean Adapter Abstraction:** Integration interfaces decoupled from application business logic.
- **Honest Integration Badging:**
  - **e-Courts System:** `MOCK / OFFICIAL_AUTHORIZATION_REQUIRED`
  - **ICJS System:** `MOCK / OFFICIAL_AUTHORIZATION_REQUIRED`
  - **e-Prisons System:** `MOCK / OFFICIAL_AUTHORIZATION_REQUIRED`
  - **Telephony Gateways:** `MOCK_SMS_GATEWAY` / `MOCK_WHATSAPP_GATEWAY`
- **Zero-Code Switch:** Updating environment flags enables live APIs when MoUs are signed.

---

### Slide 17: Demonstration Workflow & Case Study
- **Demo Case:** `State vs Murugan S.` (FIR-2026-00421, Central Prison Puzhal I).
- **Step 1:** Family tracks custody timeline & asks Voice AI question.
- **Step 2:** Advocate reviews explainable BNSS Sec 479 screening card (45 days served / 1/3rd threshold met) & signs off.
- **Step 3:** PLV scans police remand order via OCR modal.
- **Step 4:** DLSA Secretary filters `CRITICAL` queue & exports quarterly UTMC report.
- **Step 5:** Admin inspects immutable audit log and integration status badges.

---

### Slide 18: System Limitations & Prerequisites
- **API Authorization Required:** Direct connection to e-Courts, ICJS, and e-Prisons requires official government MoUs.
- **Telephony Credentials Required:** Live SMS, WhatsApp, and IVR dispatch requires CDAC/commercial gateway keys.
- **Data Security Certification:** Requires CERT-In empanelled VAPT security audit prior to state-wide deployment.

---

### Slide 19: Future Scope & Roadmap
- **Machine Learning Outcome Prediction:** Train gradient boosting models on historical judicial bail precedents.
- **Case-Duration Anomaly Detection:** Time-series ML model flagging abnormal judicial delays.
- **Mobile Kiosks:** Native iOS & Android apps for PLVs at prison intake desks.
- **NALSA National Integration:** Bi-directional sync across all 36 States & Union Territories.

---

### Slide 20: Conclusion & Government Adoption Proposal
- **System Readiness:** 0 TypeScript errors, 49/49 passed unit tests, 9/9 verified integration checks, Docker ready.
- **Production Classification:** **PRODUCTION-READY CIVIC-TECH PROTOTYPE**.
- **Adoption Proposal:** We invite the Department of Law and Justice to initiate a pilot deployment in 3 districts (Chennai, Thiruvallur, Kanchipuram).
- **Closing Motto:** *"Protecting Legal Rights Through Responsible, Explainable and Human-Supervised Technology."*
