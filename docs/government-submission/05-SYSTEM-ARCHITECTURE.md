# URIMAI KAVALAN (உரிமை காவலன்) — System Architecture

## 1. Monorepo Architecture Overview

URIMAI KAVALAN is engineered as an enterprise TypeScript monorepo using Node.js, Express, Prisma ORM, Vite, React, and TailwindCSS.

```
D:\urimai kaavalan\
├── apps/
│   ├── api/                  # Express REST API Backend (Port 3001)
│   └── web/                  # Vite + React Frontend SPA (Port 3000)
├── packages/
│   ├── types/                # Shared TypeScript Interface Package
│   ├── validation/           # Shared Zod Validation Schemas
│   ├── config/               # Shared Environment Configuration
│   └── ui/                   # Shared UI Design System & Components
├── prisma/
│   ├── schema.prisma         # Unified SQLite / PostgreSQL Prisma Schema
│   ├── seed.ts               # Demo & Corpus Seeding Script
│   └── dev.db                # SQLite Development Database
├── legal-corpus/             # Verified PDF Statutory Documents (BNSS, BNS, BSA)
└── scripts/                  # Automated Phase Verification Scripts
```

---

## 2. Technology Stack Specifications

| Tier | Component / Technology | Purpose |
|---|---|---|
| **Frontend Framework** | React 18 + TypeScript | Component-driven UI architecture |
| **Build Tool & Bundler** | Vite 5.4 | Fast module replacement & bundle optimization |
| **Styling & Theme** | TailwindCSS + Lucide Icons | Accessible, high-contrast UI design system |
| **State & Context** | React Context API | `AuthContext`, `LanguageContext` |
| **Backend API** | Node.js 18+ & Express 4 | Secure RESTful API endpoints |
| **ORM & Database** | Prisma ORM 5.10 + SQLite / PostgreSQL | Type-safe database queries & migration management |
| **Security & Middleware** | Helmet, CORS, Rate Limit, JWT | Rate limiting, HTTP header security, RBAC middleware |
| **Document Processing** | pdf-parse, OCR Extraction Engine | Text & entity parsing from FIRs and court orders |
| **Testing Engine** | Vitest 1.2 & TypeScript `tsc` | Automated unit testing & type validation |

---

## 3. Layered Architectural Flow Diagram

```
+-----------------------------------------------------------------------------------+
|                              PRESENTATION LAYER                                   |
|  [Family Portal]  [DLSA Portal]  [Advocate Portal]  [PLV Portal]  [Admin Portal]   |
|  [Voice UI Modal] [Document OCR Modal] [UTMC Export Modal] [Language Switcher]   |
+-----------------------------------------------------------------------------------+
                                         | REST HTTP / JSON
+-----------------------------------------------------------------------------------+
|                                 APPLICATION LAYER                                 |
|  [Auth Middleware (JWT/RBAC)]   [Rate Limiter]   [Audit Logger]                   |
|  [Bail Eligibility Engine]      [DLSA Priority Triage Engine]                     |
|  [Lawyer/PLV Matching Engine]   [OCR Extraction Service]  [Voice AI Service]      |
|  [Translation Service (i18n)]   [Multi-Channel Notification Manager]              |
+-----------------------------------------------------------------------------------+
                                         | Prisma ORM Query Engine
+-----------------------------------------------------------------------------------+
|                                DATA & KNOWLEDGE LAYER                             |
|  [Prisma DB (SQLite/PostgreSQL)] [Verified Statutory Corpus (1,060 Provisions)]   |
|  [Legal Rules & Version Registry] [Audit Trail Logs] [Integration Status Log]     |
+-----------------------------------------------------------------------------------+
```

---

## 4. RESTful API Endpoint Registry

```
AUTH:
  POST  /api/auth/otp/request
  POST  /api/auth/otp/verify
  POST  /api/auth/login

CASES & BAIL ENGINE:
  GET   /api/cases
  GET   /api/cases/:id
  GET   /api/cases/:id/eligibility
  POST  /api/cases/:id/eligibility/evaluate
  POST  /api/cases/:id/eligibility/review

TRIAGE & MATCHING:
  GET   /api/triage/queue
  POST  /api/triage/evaluate/:caseId
  POST  /api/matching/recommend-lawyer
  POST  /api/matching/recommend-plv
  POST  /api/matching/assign

DOCUMENT OCR & VOICE AI:
  POST  /api/ocr/process
  POST  /api/ocr/confirm
  POST  /api/voice/session
  POST  /api/voice/synthesize

NOTIFICATIONS & GOVERNANCE:
  POST  /api/notifications/multi-channel
  GET   /api/notifications/logs
  GET   /api/admin/system-health
  GET   /api/admin/audit-logs
  GET   /api/admin/legal-rule-versions
```
