# URIMAI KAVALAN (உரிமை காவலன்) — Limitations & Prerequisites for Production Deployment

## 1. Scope of Limitation Disclosure

To uphold strict standards of institutional integrity, this document details all technical limitations, prerequisites, and required government authorizations for transitioning URIMAI KAVALAN from its current **Production-Ready Civic-Tech Prototype** stage to live operational deployment.

---

## 2. Technical & System Limitations

| Feature / Domain | Current Prototype Implementation State | Prerequisite for Live Production Deployment |
|---|---|---|
| **e-Courts Data Synchronization** | Synthetic case records (`Crl.OP/2026/1029`) badged `MOCK` | Official API access MoU with e-Committees / High Court of Judicature |
| **ICJS / Police Data Sync** | Simulated FIR intake records (`FIR-2026-00421`) | CCTNS / ICJS API integration clearance from State Police HQ |
| **e-Prisons Custody Sync** | Simulated remand & prisoner custody records | Authorized API integration with State Prison Department |
| **SMS / WhatsApp Notifications** | Logged to database via `MOCK_SMS_GATEWAY` | CDAC e-Gov SMS Gateway / WhatsApp Business API credentials |
| **IVR Telephony Services** | Simulated IVR session responses | Cloud IVR telephony trunk connection (e.g. Exotel / Knowlarity) |
| **Voice ASR / TTS** | Developer audio synthesis simulation | Bhashini Voice API / AI4Bharat Speech Gateway production keys |
| **Machine Learning Models** | Deterministic rule engine active (BNSS Sec 479 & 187) | Historical judicial dataset required for ML model training |

---

## 3. Required Institutional Approvals & MoUs

1. **Department of Law & Justice / SLSA MoU:** Formal memorandum of understanding to deploy legal aid triage tools in DLSA offices across Tamil Nadu.
2. **State Police Headquarters Integration Clearance:** Security clearance to pull FIR metadata and push intake requests to police stations.
3. **Prison Department Authorization:** Authorization to install PLV legal aid kiosk interfaces in prison intake counters.
4. **Data Security Audit & VAPT Certification:** Vulnerability Assessment and Penetration Testing (VAPT) certification by a CERT-In empanelled auditor.

---

## 4. Final Prototype Qualification

```
====================================================
PROTOTYPE CLASSIFICATION: PASS WITH LIMITATIONS
CURRENT DEPLOYMENT LEVEL: FEASIBILITY & PILOT DEMO READY
====================================================
```
