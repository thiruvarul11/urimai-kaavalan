# URIMAI KAVALAN (உரிமை காவலன்) — System Architecture

**Document Code:** `GOV-DOC-05-ARCHITECTURE`  
**Classification:** PRODUCTION-READY CIVIC-TECH PROTOTYPE

---

## 1. Technical Stack Overview

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, i18n native dictionaries.
- **Backend:** Node.js, Express, TypeScript, Prisma ORM, SQLite / PostgreSQL.
- **AI & RAG Engine:** Grounded vector search over 1,060 Gazette statutory provisions (`BNSS 2023`, `BNS 2023`, `BSA 2023`), SHA-256 hash citation validator.
- **OCR Intelligence:** `OCRProvider` abstraction (`LocalOCRProvider` active).
- **Voice Intelligence:** `VoiceProvider` abstraction (`BrowserVoiceProvider` active).
- **Security:** JWT authentication, server-side RBAC middleware (`requireRole`), PII redaction, prompt injection filter, IDOR protection, Audit Service.

---

## 2. Component Architecture & Integration Adapters

```
[ React 18 Web App (10 Languages / 11 Roles) ]
                     │
         ( REST API / JWT / RBAC )
                     │
[ Express API Server ] ──┬── [ Prisma ORM & Database ]
                         ├── [ Grounded RAG & Citation Validator ]
                         ├── [ Section 479 & 187 Rule Engine ]
                         ├── [ DLSA Triage & Matching Engine ]
                         ├── [ OCR & Voice Abstraction Adapters ]
                         └── [ Audit Logger & PII Redactor ]
```

---

## 3. Integration Status Classifications

| Subsystem | Classification | Deployment Status |
|---|---|---|
| **Legal Corpus & RAG** | `IMPLEMENTED` | Grounded over 1,060 Gazette provisions |
| **Bail & Triage Engines** | `IMPLEMENTED` | Deterministic BNSS rule engine active |
| **10-Language System** | `IMPLEMENTED` | Native dictionaries + localStorage |
| **11 Role Dashboards** | `IMPLEMENTED` | Dedicated protected React routes |
| **OCR & Voice Intelligence** | `DEMO_LOCAL` | Provider abstraction with local fallback |
| **Research ML Models** | `EXPERIMENTAL` | Badged `EXPERIMENTAL_DEMO_ONLY` |
| **e-Courts / ICJS / e-Prisons** | `MOCK` | Badged `OFFICIAL_AUTHORIZATION_REQUIRED` |
| **SMS / WhatsApp / IVR** | `MOCK_GATEWAY` | Badged `MOCK_GATEWAY` |
