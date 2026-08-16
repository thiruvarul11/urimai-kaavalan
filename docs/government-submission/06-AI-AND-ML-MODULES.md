# URIMAI KAVALAN (உரிமை காவலன்) — AI & ML Modules Specification

## 1. AI System Overview

URIMAI KAVALAN employs a hybrid AI architecture combining **deterministic statutory rule engines**, **Retrieval-Augmented Generation (RAG)**, and **OCR entity extraction**. 

To maintain strict compliance with judicial standards and prevent "black-box" decision risks, every AI module is explicitly categorized by implementation state.

---

## 2. Categorization of AI Modules

```
+-----------------------------------------------------------------------------------+
|                           AI MODULE CATEGORIZATION                                |
+-----------------------------------------------------------------------------------+
| 1. IMPLEMENTED & VERIFIED (Active Rule & RAG Services)                             |
| 2. PREPARED FOR FUTURE TRAINING (ML Architecture & Feature Pipelines)             |
| 3. PROHIBITED (Unsafe Autonomous Judicial Decision-Making)                       |
+-----------------------------------------------------------------------------------+
```

---

## 3. Detailed Specifications of Implemented AI Modules

### Module 1: Deterministic Bail Eligibility & Risk Engine
- **Implementation State:** `IMPLEMENTED & VERIFIED`
- **Methodology:** Statutory rule-based engine (`BailEligibilityService`).
- **Core Rules Evaluated:**
  - **BNSS 2023 Section 479(1):** Calculates 1/3rd detention threshold for first-time offenders and 1/2 for non-first-time offenders based on sentence length.
  - **BNSS 2023 Section 187(3):** Detects 60/90-day chargesheet submission windows for mandatory default bail entitlement.
  - **BNSS 2023 Section 478:** Identifies bailable offense classification as a matter of right.
- **Output:** Eligibility status (`ELIGIBLE`, `POTENTIALLY_ELIGIBLE`, `NOT_CURRENTLY_FLAGGED`, `REQUIRES_HUMAN_REVIEW`), confidence band (`HIGH`, `MEDIUM`, `LOW`), itemized explainable factors list, statutory citations, and human review signoff controls.

### Module 2: Retrieval-Augmented Generation (RAG) Legal Assistant
- **Implementation State:** `IMPLEMENTED & VERIFIED`
- **Methodology:** Grounded vector retrieval (`RAGService`) against 1,060 verified provisions of BNSS 2023, BNS 2023, and BSA 2023.
- **Safety Control:** Enforces *"No Citation = No Legal Claim"*. The prompt pipeline scrubs PII and injects mandatory advisory disclaimers into generated answers. Ungrounded questions return an explicit requirement for human legal verification.

### Module 3: DLSA Priority Triage Urgency Model
- **Implementation State:** `IMPLEMENTED & VERIFIED`
- **Methodology:** Multi-factor weighted scoring model (`TriageService`).
- **Score Calculation:** 
  - Base score: 30 points.
  - Lack of assigned legal counsel: +30 points.
  - Detention exceeding 90 days: +30 points (60 days: +20 points).
  - Chargesheet deadline exceeded/approaching: +25 points.
  - Vulnerable age indicator (<21 or >60): +15 points.
- **Output:** Priority bands (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`) with detailed urgency reason lists.

### Module 4: Multicriteria Stakeholder Matching Model
- **Implementation State:** `IMPLEMENTED & VERIFIED`
- **Methodology:** Multi-attribute decision model (`MatchingService`).
- **Evaluation Dimensions:** District location match (+30 pts), language fluency (+20 pts), criminal law specialization (+15 pts), active caseload workload penalty (-5 pts per active case).

### Module 5: OCR Document Intelligence Engine
- **Implementation State:** `IMPLEMENTED & VERIFIED`
- **Methodology:** Regular expression and heuristic entity extractor (`OCRExtractionService`).
- **Extracted Fields:** Prisoner name, FIR number, police station, sections, arrest date, court name, CNR number.
- **Governance:** Outputs rendered side-by-side with original document labeled: *"AI extracted — verify before saving"*.

---

## 4. Prepared / Future Machine Learning Pipelines

> [!NOTE]
> The following ML pipelines have schema definitions and feature pipelines prepared, but are not populated with synthetic training claims to avoid fake statistics:

1. **Machine Learning Bail Outcome Prediction Pipeline:** Prepared schema for training historical judicial outcome patterns across districts. (Currently active in deterministic explainable mode).
2. **Case-Duration Anomaly Detection Pipeline:** Prepared feature pipeline for detecting abnormal judicial delay patterns.

---

## 5. Prohibited AI Capabilities

To protect human rights, the following capabilities are **STRICTLY PROHIBITED**:
- Autonomous judicial decision-making.
- AI-generated sentencing or guilt determination.
- Unverified legal section generation.
- Unsupervised bail granting without human judge/lawyer signoff.
