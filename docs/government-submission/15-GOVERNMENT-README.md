# URIMAI KAVALAN (உரிமை காவலன்) — Official Government README

**Platform Name:** URIMAI KAVALAN (உரிமை காவலன்) — Justice Companion  
**Official Motto:** *"Protecting Legal Rights Through Responsible, Explainable and Human-Supervised Technology."*  
**Core Governance Directive:** *"AI assists. Verified law explains. Humans verify. Courts decide."*  
**Target Beneficiaries:** Undertrial Prisoners, Undertrial Families, DLSA Legal Aid Officers, LADCS Advocates, Paralegal Volunteers (PLVs), Judicial Officers, Police & Prison Authorities.

---

## 1. Institutional Overview

URIMAI KAVALAN is an enterprise civic-tech platform engineered specifically for Indian Legal Aid Authorities (DLSA/SLSA/NALSA) and judicial stakeholders. It addresses the systemic crisis of undertrial over-incarceration through:
- **Statutory Remand & Default Bail Tracking:** Automated monitoring of Section 479 BNSS (1/3rd detention threshold) and Section 187 BNSS (60/90-day chargesheet default bail triggers).
- **Multilingual Family Accessibility:** 10 Indian language support (En, Ta, Hi, Te, Kn, Ml, Bn, Mr, Gu, Pa) with spoken Voice AI assistance.
- **DLSA Triage & Matching:** Multi-criteria priority ranking and panel advocate/PLV allocation.
- **OCR Document Verification:** Side-by-side verification of police FIRs and court remand orders.

---

## 2. Key Verification Metrics

```
====================================================
TYPESCRIPT COMPILATION : 0 ERRORS (npx tsc --noEmit)
UNIT TEST SUITE        : 49 / 49 PASSED (npm run test)
PHASE 11 INTEGRATION   : 9 / 9 PASSED (scripts/verify_phase11.ts)
PRODUCTION BUILD       : PASSED (Vite dist compiled)
STATUTORY CORPUS       : 1,060 PROVISIONS LOADED (BNSS, BNS, BSA)
MULTILINGUAL SCOPE     : 10 INDIAN LANGUAGES IMPLEMENTED
SYSTEM HEALTH          : HTTP 200 OK (GET /api/health)
DOCKER STATUS          : READY (docker compose config)
====================================================
```

---

## 3. Mandatory Human-in-the-Loop AI Governance

> **CRITICAL RULE FOR ALL USERS AND EVALUATORS:**  
> URIMAI KAVALAN utilizes AI strictly for decision-support and screening. AI outputs are generated in an `AI_DRAFT` / `PENDING_REVIEW` state. An AI output **NEVER** constitutes a judicial order or final legal ruling. Every action requires explicit review and signoff by an authorized human legal reviewer.

---

## 4. Quick Start for Government Evaluators

```powershell
# 1. Start Server
npm run dev

# 2. Open Web Portal
http://localhost:3000

# 3. Check Backend Health
http://localhost:3001/api/health
```

### Pre-Configured Demo Login Accounts:
- **DLSA Officer Portal:** Select "DLSA Officer" on Login Screen
- **Advocate Portal:** Select "DLSA Panel Advocate" on Login Screen
- **PLV Field Portal:** Select "Paralegal Volunteer" on Login Screen
- **Family Portal:** Select "Undertrial Family" on Login Screen
- **System Admin Portal:** Navigate to `/admin`
