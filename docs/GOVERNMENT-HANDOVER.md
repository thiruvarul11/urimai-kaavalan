# URIMAI KAVALAN (உரிமை காவலன்) — GOVERNMENT HANDOVER DOCUMENTATION

**Project:** URIMAI KAVALAN (உரிமை காவலன்)  
**Workspace:** `D:\urimai kaavalan`  
**Target Audience:** Government Technical Teams, Legal Aid Authorities (DLSA/SLSA), Judicial Reviewers, System Administrators  
**Date:** August 15, 2026  

---

## 1. System Vision & Core Governance Principles

URIMAI KAVALAN is an enterprise AI-assisted legal aid, remand tracking, and legal rights protection platform tailored for legal aid authorities, Advocates, Paralegal Volunteers (PLVs), law enforcement, prison officials, courts, and undertrial families.

### Fundamental Directives

> **Motto:** *"Protecting Legal Rights Through Responsible, Explainable and Human-Supervised Technology."*  
> **Governance Directive:** *"AI may assist the justice process. AI must NEVER become the justice process."*

Key governance rules enforced by design:
1. **Human-in-the-Loop:** AI draft outputs (e.g. bail petitions, legal summaries) start in `AI_DRAFT` status and MUST receive explicit human legal reviewer approval (`HUMAN_REVIEWED`) before formal filing.
2. **No Citation = No Legal Claim:** Every AI legal suggestion must cite verified statutory provisions from BNSS, BNS, or BSA. Uncited or fictitious citations (e.g. Section 9999 BNSS) are strictly rejected by server-side validators.
3. **Strict RBAC Controls:** Access to sensitive case data, remand records, and legal drafting functions is strictly guarded by server-side Role-Based Access Control (RBAC).

---

## 2. Monorepo Architecture Overview

```
urimai-kaavalan/
├── apps/
│   ├── api/             # Express.js REST API with Prisma ORM & RAG services
│   └── web/             # React + Vite frontend application (Bilingual: TA/EN)
├── packages/
│   ├── types/           # Shared TypeScript interfaces and domain types
│   ├── validation/      # Shared Zod validation schemas
│   └── ui/              # Shared UI component library
├── legal-corpus/        # Official PDF statutory documents & SHA-256 hashes
│   ├── Bharatiya Nagarik Suraksha Sanhita 2023.pdf
│   ├── Bharatiya Nyaya Sanhita 2023.pdf
│   └── Bharatiya Sakshya Adhiniyam 2023.pdf
├── scripts/             # Verification and database seeding scripts
├── docker-compose.yml   # Production container composition
└── Dockerfile           # Multi-stage production container build
```

---

## 3. Supported Institutional Roles (11 Roles)

URIMAI KAVALAN supports 11 authenticated roles, each with dedicated dashboard interfaces and permission scopes:

1. **`FAMILY`** — Case status tracking, remand day counter, legal aid request submission.
2. **`ADVOCATE`** — Remand review, draft petition generation, client consultation.
3. **`PLV` (Paralegal Volunteer)** — Community legal aid intake, field reporting, rights guidance.
4. **`DLSA` (District Legal Services Authority)** — Legal aid allocation, advocate assignment, oversight.
5. **`POLICE`** — Arrest logging, 24h remand compliance tracking, statutory rights notice.
6. **`PRISON`** — Custody entry, undertrial custody period tracking, legal aid entitlement alerts.
7. **`COURT`** — Remand hearing status tracking, legal aid representation verification.
8. **`JUDICIAL_RESEARCH`** — Verified legal provision search, cross-statute analytics.
9. **`NGO`** — Legal aid referral, undertrial welfare monitoring.
10. **`LEGAL_REVIEWER`** — Audit of AI-generated drafts, human review signoff (`HUMAN_REVIEWED`).
11. **`ADMIN`** — User management, system audit log inspection, legal corpus updates.

---

## 4. Production Deployment & Operational Setup

### Prerequisites
- Docker Engine 24+ with Docker Compose v2+
- Node.js v20+ (for local CLI / verification tasks)
- Ports `3000` (Web) and `3001` (API) available

### Standard Production Container Deployment

```bash
# 1. Clone or navigate to the production workspace
cd "D:\urimai kaavalan"

# 2. Verify environment configuration
cp .env.example .env

# 3. Build and launch Docker containers
docker compose up -d --build

# 4. Verify container health status
docker compose ps
curl.exe -s http://localhost:3001/api/health
```

---

## 5. Rollback & Emergency Operational Procedures

In the event of a deployment issue or operational failure:

### Quick Container Rollback
```bash
# Stop current container deployment
docker compose down

# Start previous healthy image
docker compose up -d
```

### Database Safety & Backup
- Database state is maintained via volume persistence or PostgreSQL backups.
- Seed data can be re-applied safely using `npx ts-node scripts/seed-demo.ts`.

---

## 6. Official Institutional System Boundaries

> [!IMPORTANT]
> The current system operates with verified statutory corpus data and synthetic demonstration records.
> Integration with government portals (eCourts, ICJS, e-Prisons) requires official institutional authorization, API credentials, and MoU execution.
> Mock endpoints in the demo environment clearly output: `OFFICIAL_AUTHORIZATION_REQUIRED`.

---

## 7. Handover Checklist & Support

- [x] Verified SHA-256 Hashes for Legal Corpus PDFs
- [x] Server-Side RBAC Enforcement across 11 Roles
- [x] AI Prompt Injection Defense & PII Redaction Active
- [x] Citation Validation ("No Citation = No Legal Claim")
- [x] Human Legal Review Transition Control (`AI_DRAFT` -> `HUMAN_REVIEWED`)
- [x] Docker Container Health Monitoring Endpoint (`/api/health`)
- [x] Monorepo Build Clean (`tsc`, `vitest`, `npm run build`)
