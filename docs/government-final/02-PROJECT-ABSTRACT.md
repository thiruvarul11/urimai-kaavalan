# URIMAI KAVALAN (உரிமை காவலன்) — Project Abstract

**Project Code:** `GOV-DOC-02-ABSTRACT`  
**Target Audience:** Government Evaluators, Department of Justice, Legal Services Authorities  
**Classification:** PRODUCTION-READY CIVIC-TECH PROTOTYPE

---

## 1. Abstract

**URIMAI KAVALAN (உரிமை காவலன்)** is an end-to-end multi-tier platform built to transform legal aid delivery and statutory undertrial review in India. Grounded in official Indian legislation — including the Bharatiya Nagarik Suraksha Sanhita (BNSS 2023), Bharatiya Nyaya Sanhita (BNS 2023), and Bharatiya Sakshya Adhiniyam (BSA 2023) — the platform integrates a grounded Legal Retrieval-Augmented Generation (RAG) engine over 1,060 Gazette statutory provisions with deterministic legal rule engines, OCR document intelligence, multilingual voice assistance, and 11 role-based institutional workspaces.

---

## 2. Technical & Functional Highlights

- **Multilingual Accessibility:** 10 Indian languages (`en`, `ta`, `hi`, `te`, `kn`, `ml`, `bn`, `mr`, `gu`, `pa`) with native dictionaries and persistent browser state.
- **Statutory Decision Support:** Deterministic evaluation of Section 479 BNSS (1/3rd maximum sentence detention threshold for first-time undertrials) and Section 187 BNSS (60/90-day chargesheet default bail triggers).
- **DLSA Urgency Triage & Matching:** Multi-parameter ranking algorithm identifying critical undertrial delay cases for DLSA Secretary action and panel lawyer matching.
- **AI Safety & Governance:** PII redaction, prompt injection filtering, citation validation (`No Citation = No Legal Claim`), and strict `AI_DRAFT` -> `HUMAN_REVIEWED` advocate signoff workflow.
- **Security Architecture:** Server-side JWT authentication, Role-Based Access Control (RBAC), and IDOR protection blocking unauthorized case inspection (HTTP 403 `FORBIDDEN_IDOR`).
