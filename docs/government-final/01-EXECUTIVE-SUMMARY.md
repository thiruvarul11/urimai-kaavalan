# URIMAI KAVALAN (உரிமை காவலன்) — Government Executive Summary

**Project Title:** URIMAI KAVALAN (உரிமை காவலன்) — Justice Companion  
**Subtitle:** AI-Assisted Legal Access & Undertrial Safeguard Platform  
**Document Code:** `GOV-DOC-01-EXEC-SUM`  
**Classification:** PRODUCTION-READY CIVIC-TECH PROTOTYPE  
**Core Governance Mandate:** *"AI may assist the justice process. AI must NEVER become the justice process."*

---

## 1. Vision & Mission Statement

**URIMAI KAVALAN (உரிமை காவலன்)** is an institutional civic-tech ecosystem designed to protect undertrial rights, accelerate Legal Aid Defense Counsel (LADCS) assignment, enforce statutory detention limits under the Bharatiya Nagarik Suraksha Sanhita (BNSS 2023), and bridge the gap between citizens, legal aid authorities, police, prisons, and judicial officers across India.

---

## 2. Core Societal Problem & Systemic Urgency

Over 75% of India's prison population consists of undertrial prisoners. Many remain incarcerated beyond statutory limits due to lack of representation, communication barriers, and delay in identifying bail eligibility. The enactment of the new criminal laws (`BNSS 2023`, `BNS 2023`, `BSA 2023`) — particularly **Section 479 BNSS** (mandating 1/3rd maximum sentence detention limits for first-time offenders) and **Section 187 BNSS** (60/90-day chargesheet default bail triggers) — requires immediate institutional decision-support technology.

---

## 3. Platform Architecture & Key Capabilities

1. **Public & Citizen Rights Portal:**
   - Plain-language statutory discovery in 10 constitutionally recognized Indian languages.
   - Grounded legal RAG search across 1,060 Gazette provisions (`No Citation = No Legal Claim`).
   - Indigent legal aid intake with automatic DLSA urgency triage.
   - Case tracking with strict server-side IDOR security protection.

2. **11 Dedicated Institutional Workspaces:**
   - Dedicated role-based portals for `FAMILY`, `ADVOCATE`, `PLV`, `DLSA`, `POLICE`, `PRISON`, `COURT`, `JUDICIAL_RESEARCH`, `NGO`, `LEGAL_REVIEWER`, and `ADMIN`.

3. **Responsible AI & Document Intelligence:**
   - **Grounded Legal RAG:** SHA-256 statutory provenance validation.
   - **Bail Eligibility Engine:** Deterministic calculation of Section 479 & Section 187 BNSS thresholds.
   - **OCR Document Extraction:** Side-by-side verification modal requiring explicit human confirmation before DB storage (*"AI extracted — verify before saving"*).
   - **Voice Assistant:** Speech-to-text input and audio synthesis with PII redaction and prompt injection safety filters.
   - **Human Review Control:** AI outputs initialize in `AI_DRAFT` / `PENDING_REVIEW` state, requiring advocate countersign (`HUMAN_REVIEWED`) before court submission.

---

## 4. Government Integration Boundaries

To maintain 100% operational transparency:
- **e-Courts / ICJS / e-Prisons:** Badged `MOCK / OFFICIAL_AUTHORIZATION_REQUIRED`.
- **SMS / WhatsApp / IVR Gateways:** Badged `MOCK_GATEWAY`.
- **Demo Records:** Badged `DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA`.
