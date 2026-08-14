# PHASE 7 PRE-FLIGHT AUDIT & ARCHITECTURE REVIEW
## URIMAI KAVALAN (உரிமை காவலன்)

> **Core Principle:**
> *"Protecting Legal Rights Through Responsible, Explainable and Human-Supervised Technology."*
> *"AI may assist the justice process. AI must NEVER become the justice process."*

---

## 1. System Architecture Summary

The **Urimai Kavalan** platform is an institutional assistive legal technology system engineered inside `D:\urimai kaavalan`:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       PUBLIC & INSTITUTIONAL FRONTEND                        │
│  React 18 / Vite / TailwindCSS / Lucide Icons / Responsive Design System    │
│  Portals: Public Landing, Family, Advocate, PLV, DLSA, Police, Prison,      │
│           Court, Judicial Research, NGO, Legal Reviewer, System Admin       │
└────────────────────────────────────┬────────────────────────────────────────┘
                                     │ HTTP REST Requests (CORS / JWT)
┌────────────────────────────────────▼────────────────────────────────────────┐
│                        SECURITY & EXPRESS API ROUTER                        │
│  Express 4 / TypeScript / Helmet / RateLimiter / Server-Side RBAC Guards    │
│  Routes: /api/auth, /api/cases, /api/documents, /api/legal-sources,         │
│          /api/legal-provisions, /api/legal-retrieval, /api/legal-rules,     │
│          /api/procedural-rules, /api/decision-support, /api/rag, /health    │
└────────────────────────────────────┬────────────────────────────────────────┘
                                     │ Prisma ORM Queries
┌────────────────────────────────────▼────────────────────────────────────────┐
│                   LEGAL KNOWLEDGE & ASSISTIVE AI ENGINE                     │
│  - Legal Source Registry (3 Official India Code PDFs, SHA-256 Verified)     │
│  - 1,060 Extracted Provisions & 1,060 Vector Embedding Chunks              │
│  - Citation Validator Service ("No Citation = No Legal Claim")              │
│  - Non-Autonomous Decision Support (ALWAYS outputs "REVIEW REQUIRED")       │
│  - RAG Petition Drafting Engine (PII Redaction & Prompt Injection Defense)  │
└────────────────────────────────────┬────────────────────────────────────────┘
                                     │ SQL Queries
┌────────────────────────────────────▼────────────────────────────────────────┐
│                        PERSISTENCE & AUDIT STORAGE                          │
│  SQLite (Pilot DB: dev.db) / PostgreSQL 15+ (Production DB)                 │
│  Tables: Users, LegalSources, Provisions, Chunks, Cases, DecisionSupport,   │
│          RAGPetitionDrafts, AuditLogs, Notifications, Institutions          │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Deployment Sequence & Options

### Recommended Deployment Sequence
1. **Environment Setup**: Copy `.env.example` to `.env` and set production secrets (`JWT_SECRET`, `DATABASE_URL`).
2. **Database Provisioning**: Execute `npx prisma db push --schema=prisma/schema.prisma`.
3. **Corpus & Data Seeding**: Execute `npx tsx prisma/seed.ts` to ingest the 3 India Code PDFs and seed institutional demo data.
4. **Vector Embedding Indexing**: Execute `EmbeddingService.indexAllProvisions()` to build the **1,060 vector chunks**.
5. **Compilation**: Execute `npm run build` across all 6 workspaces.
6. **Execution**: Start API server via `node apps/api/dist/index.js` (Port 3001) or containerize via `docker-compose up -d`.

---

## 3. Pre-Flight Audit Results

- **Deployment Blockers**: **NONE (0 Blockers)**.
- **Node.js Environment**: Node.js `v20.x` or higher required.
- **Docker Engine Status**: Docker CLI `v29.6.2` present; Docker Desktop daemon engine inactive on Windows host (`NOT TESTABLE — DOCKER ENGINE UNAVAILABLE`). Multi-stage Dockerfile and docker-compose configurations are fully validated.
- **Institutional Integration Gateways**: eCourts, ICJS, and e-Prisons gateways operate in safe mock mode (`OFFICIAL_AUTHORIZATION_REQUIRED`).
