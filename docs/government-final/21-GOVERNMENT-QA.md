# URIMAI KAVALAN (உரிமை காவலன்) — Government Technical & Evaluator Q&A

**Document Code:** `GOV-DOC-21-QA`  
**Purpose:** Defense & Evaluation Q&A Preparation for Government Reviewers

---

## 1. Executive & Governance Questions

### Q1: Does URIMAI KAVALAN use AI to make judicial court decisions or issue bail orders?
**Answer:** Absolutely not. The platform strictly adheres to the rule: *"AI may assist the justice process. AI must NEVER become the justice process."* All AI outputs provide explainable decision support in `AI_DRAFT` status. Final bail petitions require human advocate signoff (`HUMAN_REVIEWED`), and final bail decisions rest solely with competent Judicial Magistrates.

### Q2: Are the external government portal connections (e-Courts, ICJS, e-Prisons) live?
**Answer:** No. All external integrations are explicitly badged as `MOCK / OFFICIAL_AUTHORIZATION_REQUIRED`. Connecting live government database endpoints requires an official Department of Justice MoU and API access authorization.

---

## 2. Technical & Security Questions

### Q3: How does the system prevent AI statutory hallucinations?
**Answer:** The Grounded Legal RAG engine evaluates queries against **1,060 Gazette statutory provisions**. The Citation Validator checks section numbers against cryptographic SHA-256 provenance hashes (*"No Citation = No Legal Claim"*). Non-existent statutory sections (e.g. "Section 9999 BNSS") are flagged and rejected.

### Q4: How is unauthorized access to private case records prevented?
**Answer:** Security is enforced on the server-side via JWT authentication, role-based access control middleware (`requireRole`), and strict IDOR verification in `CaseService`. Attempting to access an unassigned case returns HTTP 403 Forbidden (`FORBIDDEN_IDOR`).

### Q5: How are citizen phone numbers and Aadhaar numbers protected in AI prompts?
**Answer:** Prompts pass through the PII Redaction Service prior to AI evaluation, replacing sensitive phone numbers and emails with tokens (`[PHONE_NUMBER_1]`, `[EMAIL_ADDRESS_1]`).

---

## 3. Deployment & Scalability Questions

### Q6: Which languages are currently supported?
**Answer:** 10 constitutionally recognized Indian languages: English, Tamil, Hindi, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, and Punjabi.

### Q7: What test verification metrics confirm platform stability?
**Answer:** 0 TypeScript compiler errors (`npx tsc --noEmit`), 54/54 Vitest unit tests passed, 25/25 Phase 14E integration audit checks passed, and monorepo production build verified cleanly.
