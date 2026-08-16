# URIMAI KAVALAN (உரிமை காவலன்) — AI & ML Capabilities

**Document Code:** `GOV-DOC-06-AI-ML-CAPABILITIES`  
**Classification:** EXPLAINABLE & RESPONSIBLE LEGAL AI MODULES

---

## 1. Verified AI Modules

1. **Grounded Legal RAG:** Generates statutory petition drafts backed by 1,060 Gazette legal provisions.
2. **Citation Validation Engine:** Verifies section numbers against SHA-256 statutory hashes (*"No Citation = No Legal Claim"*).
3. **Deterministic Bail Eligibility Engine:** Evaluates Section 479 BNSS (1/3rd detention threshold) and Section 187 BNSS (60/90-day chargesheet default bail triggers).
4. **DLSA Case Urgency Triage:** Calculates 0–100 urgency priority scores with explainable factor breakdowns.
5. **Advocate & PLV Matching Engine:** Ranks candidate match scores based on district, language, specialization, and availability.
6. **OCR Document Intelligence:** Parses structured FIR/Chargesheet fields with side-by-side user verification modal.
7. **Voice Assistant:** Multilingual speech recognition, transcript review, PII redaction, and audio synthesis.
8. **Research ML Bail Procedural Risk Model (`GAP-07`):** Explainable decision-support model (`model-bnss-479-rf-demo`, v1.0.0-experimental) badged `EXPERIMENTAL_DEMO_ONLY`.
9. **Case Custody Duration Anomaly Detector (`GAP-08`):** Identifies 3x baseline custody delays for DLSA review.

---

## 2. Standard AI Processing Pipeline

```
USER INPUT 
    ↓
PII REDACTION ([PHONE_NUMBER_1])
    ↓
PROMPT INJECTION FILTER (Block instruction overrides)
    ↓
LEGAL RAG & CITATION VALIDATION (SHA-256 Provenance)
    ↓
AI_DRAFT / PENDING_REVIEW INITIALIZATION
    ↓
HUMAN ADVOCATE VERIFICATION & SIGNOFF (HUMAN_REVIEWED)
    ↓
AUDIT LOGGING
```
