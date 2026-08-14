# URIMAI KAVALAN (உரிமை காவலன்) — FINAL SYSTEM ARCHITECTURE SPECIFICATION

> **Core Principles:**
> 1. *"Protecting Legal Rights Through Responsible, Explainable and Human-Supervised Technology."*
> 2. *"AI may assist the justice process. AI must NEVER become the justice process."*

---

## 1. System Overview & Technology Stack

**Urimai Kavalan (உரிமை காவலன்)** is a multi-tenant, role-authenticated assistive legal technology monorepo (`@urimai-kaavalan/*`) engineered inside `D:\urimai kaavalan`:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      FRONTEND PRESENTATION LAYER                           │
│  React 18 / Vite 5 / TailwindCSS / Lucide Icons / Responsive Design System  │
│  Portals: Public Landing, Family, Advocate, PLV, DLSA, Police, Prison,      │
│           Court, Judicial Research, NGO, Legal Reviewer, System Admin       │
└────────────────────────────────────┬────────────────────────────────────────┘
                                     │ REST API (JSON / JWT / CORS)
┌────────────────────────────────────▼────────────────────────────────────────┐
│                   SECURITY & REST API EXPRESS SERVER                        │
│  Express 4 / TypeScript / Helmet / Express-Rate-Limit / Server-Side RBAC   │
│  Routes: /api/auth, /api/cases, /api/documents, /api/notifications,         │
│          /api/legal-sources, /api/legal-provisions, /api/legal-retrieval,   │
│          /api/legal-rules, /api/procedural-rules, /api/decision-support,    │
│          /api/rag, /api/health                                              │
└────────────────────────────────────┬────────────────────────────────────────┘
                                     │ Prisma ORM Service Calls
┌────────────────────────────────────▼────────────────────────────────────────┐
│                  LEGAL KNOWLEDGE & ASSISTIVE AI ENGINE                      │
│  - Legal Source Registry: 3 Official India Code Gazette PDFs                │
│    (BNSS Act 46/2023, BNS Act 45/2023, BSA Act 47/2023)                     │
│  - Provision Engine: 1,060 Page-Derived Provisions                          │
│  - Vector Embedding Index: 1,060 LegalEmbeddingChunk Records                │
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

## 2. Component Architecture & Data Flow

### A. Legal Provenance & Retrieval Engine
1. **Source Ingestion**: PDFs in `legal-corpus/` are scanned, hashed with SHA-256, and verified page-by-page.
2. **Provision Extraction**: **1,060 statutory provisions** stored with section numbers, act titles, chapter hierarchy, and gazette page numbers.
3. **Vector Embeddings**: **1,060 chunks** indexed in `LegalEmbeddingChunk` using cosine similarity for hybrid semantic + keyword retrieval.
4. **Citation Validation**: `CitationValidatorService` verifies all generated draft references against stored provisions. Uncited claims are rejected with `CITATION_FAILED`.

### B. Safety & Human-in-the-Loop Workflow
- **PII Scrubbing**: `PIIRedactionService` redacts sensitive accused names and phone numbers before assembling context prompts for LLM completion.
- **Prompt Injection Interception**: `isPromptInjection(...)` checks incoming prompts for malicious patterns and sets `reviewStatus: 'REJECTED'`.
- **Non-Autonomous Decision Support**: `DecisionSupportService` evaluates detention metrics and statutory rules, outputting `recommendationStatus: "REVIEW REQUIRED"`. Zero automated verdict models exist.
- **Advocate Petition Review**: RAG petition drafts start in state `AI_DRAFT` and require panel advocate countersign to reach state `HUMAN_REVIEWED`.

---

## 3. Institutional Gateways Status

All external government system interfaces (eCourts, Inter-operable Criminal Justice System / ICJS, e-Prisons) operate in safe mock mode labeled:

```text
OFFICIAL_AUTHORIZATION_REQUIRED
```

No live external government APIs are invoked without explicit official authorization and clearance.
