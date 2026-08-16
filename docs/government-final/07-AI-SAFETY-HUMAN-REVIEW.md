# URIMAI KAVALAN (உரிமை காவலன்) — AI Safety & Human Review Framework

**Document Code:** `GOV-DOC-07-AI-SAFETY`  
**Core Governance Mandate:** *"AI may assist the justice process. AI must NEVER become the justice process."*

---

## 1. Safety Controls & Mandatory Disclaimers

1. **State Lifecycle:** All AI-assisted petition drafts and statutory explanations initialize in `AI_DRAFT` / `PENDING_REVIEW` status.
2. **Advocate Countersign Requirement:** No draft can be submitted to court without explicit human advocate verification, transitioning the record to `HUMAN_REVIEWED` / `APPROVED`.
3. **No Verdict Prediction Rule:** Platform strictly refuses to predict judicial trial outcomes or issue bail release guarantees.
4. **Mandatory Advisory Banner:** Every AI explanation carries the explicit disclaimer:  
   *"AI-assisted eligibility screening for informational purposes. Final bail decision rests solely with the competent Judicial Court."*
5. **Prompt Injection & PII Protection:** Prompts pass through PII scrubbing (`[PHONE_NUMBER_1]`, `[REDACTED_AADHAAR]`) and instruction override detection before model evaluation.

---

## 2. Human Signoff Workflow

```
[ AI Engine Output ] → [ Status: AI_DRAFT / PENDING_REVIEW ]
                                    ↓
                       [ Human Advocate Reviewer ]
                                    ↓ (Edits & Confirms)
                       [ Status: HUMAN_REVIEWED / APPROVED ]
                                    ↓
                       [ Immutable Audit Log Record ]
```
