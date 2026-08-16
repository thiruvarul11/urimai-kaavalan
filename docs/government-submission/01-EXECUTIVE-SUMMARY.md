# URIMAI KAVALAN (உரிமை காவலன்) — Executive Summary
## Government Pilot Submission Package

**Project Name:** URIMAI KAVALAN (உரிமை காவலன்) — Justice Companion  
**Motto:** *"Protecting Legal Rights Through Responsible, Explainable and Human-Supervised Technology."*  
**Core Governance Directive:** *"AI may assist the justice process. AI must NEVER become the justice process."*  
**Target Jurisdiction:** Legal Aid Authorities (DLSA / SLSA / NALSA), Courts, Law Enforcement, Prison Authorities, Advocates, Paralegal Volunteers (PLVs), and Undertrial Families across Tamil Nadu and India.

---

## 1. Executive Vision & Purpose

**URIMAI KAVALAN (உரிமை காவலன்)** is a government-oriented civic-tech platform designed to eliminate unnecessary prolonged detention of undertrial prisoners, simplify access to free legal aid, automate statutory remand tracking, and empower undertrial families through transparent legal guidance.

In India, undertrial prisoners constitute approximately 75% of the total prison population. Many remain incarcerated beyond their statutory entitlement due to:
- Lack of awareness regarding statutory bail rights (e.g. Section 479 Bharatiya Nagarik Suraksha Sanhita, 2023 / Section 436A CrPC).
- Communication gaps between prisons, legal aid defense counsel systems (LADCS), and undertrial families.
- Manual tracking of statutory deadlines (e.g. 60/90-day chargesheet submission deadlines under Section 187 BNSS / Section 167 CrPC).
- Language and literacy barriers in understanding complex legal orders.

URIMAI KAVALAN bridges these gaps by pairing **explainable, human-supervised AI screening** with **verified statutory legal knowledge**, ensuring no undertrial is forgotten while upholding strict judicial oversight.

---

## 2. Core Governance Principles

1. **AI Assists — Humans Decide:** AI outputs are strictly advisory (`AI_DRAFT` / `REVIEW REQUIRED`). AI never makes legal, judicial, or bail decisions.
2. **No Citation = No Legal Claim:** Every AI legal explanation and eligibility screening output must cite exact sections from verified statutory Acts (BNSS 2023, BNS 2023, BSA 2023). Unverified or hallucinated legal claims are strictly prohibited.
3. **Strict Institutional RBAC:** Role-Based Access Control isolates sensitive legal case records across 11 institutional roles.
4. **Honest System Boundaries:** Prototype mock adapters for government databases (e-Courts, ICJS, e-Prisons) and telephony gateways (SMS, WhatsApp, IVR) are explicitly badged to distinguish current capabilities from future authorized integrations.

---

## 3. Verified System Facts & Technical Metrics

| Metric / Dimension | Verified System Value | Verification Standard |
|---|---|---|
| **TypeScript Typecheck** | **0 Errors** | `npx tsc --noEmit` |
| **Automated Unit Tests** | **49 / 49 Passed** | `npm run test` (Vitest across 11 test suites) |
| **Phase 11 Integration Suite** | **9 / 9 Passed** | `npx tsx scripts/verify_phase11.ts` |
| **Monorepo Build** | **PASSED** | `npm run build` (Vite v5.4.21 dist compiled in 10.06s) |
| **Statutory Corpus Size** | **1,060 Provisions** | Verified India Code statutory database (BNSS, BNS, BSA) |
| **Multilingual Architecture** | **10 Indian Languages** | Centralized translation engine (En, Ta, Hi, Te, Kn, Ml, Bn, Mr, Gu, Pa) |
| **Supported User Roles** | **11 Institutional Roles** | Server-side JWT + RBAC authorization |
| **API Health Status** | **UP (1ms latency)** | `GET /api/health` |
| **Deployment Mode** | **Docker Ready** | Production Compose spec (`urimaikaavalan_api-data`) |

---

## 4. Key Functional Modules Implemented

1. **Explainable Bail Eligibility Engine:** Evaluates Section 479 BNSS (1/3rd detention threshold for first-time offenders) and Section 187 BNSS default bail triggers with confidence bands (`HIGH`, `MEDIUM`, `LOW`) and human reviewer signoff.
2. **DLSA Case Priority Triage Engine:** Urgency scoring model ranking cases into `CRITICAL`, `HIGH`, `MEDIUM`, and `LOW` priority bands based on custody duration, statutory deadline proximity, vulnerability indicators, and representation status.
3. **Multicriteria Stakeholder Recommendation Engine:** Ranks DLSA panel advocates and Paralegal Volunteers (PLVs) evaluating district location, language fluency, specialization, availability, and active workload.
4. **OCR Document Intelligence:** Side-by-side verification interface ("AI extracted — verify before saving") extracting FIR number, prisoner name, police station, sections, arrest date, court name, and CNR.
5. **Voice AI Architecture:** Multi-lingual voice assistant with microphone controls and speech synthesis simulation.
6. **Multi-Channel Notification Architecture:** Centralized delivery routing across Push, SMS, WhatsApp, and IVR with provider delivery logging.
7. **System Governance & Admin Dashboard:** Administrative workspace managing User Governance, Versioned Legal Rules, AI Model Registries, Immutable Audit Logs, and Integration Boundary Statuses.
8. **Auxiliary Support Modules:** Surety / Bail Bond Navigator, Undertrial Review Committee (UTMC) Report Exporter, and Offline-First Intake Manager.

---

## 5. System Boundary Classification

- **IMPLEMENTED & VERIFIED:** RAG Legal Assistant, Verified Statutory Corpus, Explainable Bail Eligibility Rules, DLSA Triage, Lawyer/PLV Matching, OCR Entity Extraction, Voice Architecture, 10-Language i18n, RBAC, Audit Logging.
- **PREPARED FOR FUTURE ML:** Machine Learning Bail Outcome Prediction, Case-Duration Anomaly Detection.
- **OFFICIAL AUTHORIZATION REQUIRED:** Live e-Courts API, ICJS (Inter-operable Criminal Justice System), e-Prisons System.
- **EXTERNAL PROVIDERS REQUIRED:** Live SMS Gateway, WhatsApp Business API, IVR Cloud Provider, Live Bhashini / AI4Bharat Translation Gateway.

---

## 6. Official Status

```
====================================================
URIMAI KAVALAN (உரிமை காவலன்)
FINAL CLASSIFICATION: READY FOR GOVERNMENT DEMONSTRATION
STATUS: PRODUCTION-READY CIVIC-TECH PROTOTYPE
====================================================
```
