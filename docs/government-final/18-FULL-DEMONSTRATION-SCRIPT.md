# URIMAI KAVALAN (உரிமை காவலன்) — Full 15–20 Minute Comprehensive Demonstration Script

**Document Code:** `GOV-DOC-18-FULL-DEMO-SCRIPT`  
**Target:** In-Depth Technical & Institutional Demonstration

---

## 1. Complete Step-by-Step Demonstration Walkthrough

### Part 1: Public Citizen Journey (0:00–5:00)
1. **Landing Page:** Open `http://localhost:3000`. Point out pilot ready badge and disclaimers.
2. **Multilingual Switcher:** Click language selector -> Select Tamil (`ta`). Verify UI instantly renders in Tamil. Click Hindi (`hi`), Telugu (`te`), Kannada (`kn`), Malayalam (`ml`).
3. **Know Your Rights:** Scroll to Know Your Rights section. Search for `BNSS 479`. Point out plain-language statutory explanation and source Gazette page reference.
4. **Legal Search & Citation Provenance:** Perform query for `Section 187 BNSS`. Demonstrate SHA-256 provenance card (*"No Citation = No Legal Claim"*).
5. **Legal Aid Intake:** Fill out Citizen Legal Aid request form. Submit and copy generated Request Reference ID.

### Part 2: Institutional DLSA & Advocate Workflow (5:00–10:00)
6. **DLSA Dashboard Login:** Login as `dlsa.secretary@urimaikavalan.org`. View incoming legal aid queue. Point out DLSA Priority Triage score (0–100).
7. **Advocate Matching:** Click "Match Advocate". Review candidate scores based on district, language, and availability. Confirm assignment.
8. **Advocate Workspace Login:** Login as `advocate.ramanathan@urimaikavalan.org`. Open assigned case `Crl.OP/2026/1029`.
9. **Bail Petition Drafter:** Click "Generate Section 479 Bail Draft". Show generated draft carrying `AI_DRAFT` badge. Edit text and click "Signoff & Approve Petition" (`HUMAN_REVIEWED`).

### Part 3: Police, Prison & Court Coordination (10:00–15:00)
10. **Police Workspace:** Login as `police.remand@urimaikavalan.org`. Open 60-day chargesheet tracker.
11. **OCR Document Intake:** Click "Upload FIR Document". Upload synthetic FIR. Show side-by-side verification modal. Point out notice *"AI extracted — verify before saving"*. Click Confirm.
12. **Prison Workspace:** Login as `prison.jailor@urimaikavalan.org`. Show Central Prison Section 479 screening roster.
13. **Magistrate Court Workspace:** Login as `court.magistrate@urimaikavalan.org`. Show statutory bail briefs and judicial disclaimers.

### Part 4: Governance, Security & Audit Trail (15:00–20:00)
14. **Voice Assistant:** Trigger Voice Assistant modal. Speak query in Tamil. Demonstrate PII redaction (`[PHONE_NUMBER_1]`) and text-to-speech audio playback.
15. **IDOR Security Test:** Attempt to access unassigned case URL as family user. Show HTTP 403 `FORBIDDEN_IDOR` response.
16. **Admin Audit Log Inspector:** Login as `admin@urimaikavalan.org`. Show immutable AuditLog entries and AI Model Registry (`/api/admin/models`).
