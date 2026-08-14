# URIMAI KAVALAN (உரிமை காவலன்)

> **"Protecting Legal Rights Through Responsible, Explainable and Human-Supervised Technology."**

Urimai Kavalan (உரிமை காவலன்) is a serious institutional legal-technology platform designed for human-supervised, responsible, and explainable legal assistance, legal aid support, bail information tracking, and procedural justice acceleration across Tamil Nadu and broader institutional justice framework.

---

## ⚠️ Core Non-Negotiable Principle

> **AI may assist the justice process. AI must NEVER become the justice process.**

The platform strictly adheres to the following principles:
- Never acts as a judge or predicts judicial decisions.
- Never guarantees bail or legal outcomes.
- Never fabricates court decisions, lawyers, or government integrations.
- Never fabricates legal sources or statutory references.
- Operates strictly under human supervision (Advocates, DLSAs, PLVs, Judicial Officers).

---

## 📁 Repository Structure

```
urimai kaavalan/
├── apps/
│   ├── web/               # React + Vite + TypeScript + Tailwind CSS Frontend
│   └── api/               # Node.js + Express + TypeScript REST API Backend
├── packages/
│   ├── types/             # Domain TypeScript types & interface abstractions
│   ├── validation/        # Shared Zod validation schemas
│   ├── config/            # Centralized environment configuration
│   └── ui/                # Shared design system components & brand tokens
├── prisma/
│   └── schema.prisma      # PostgreSQL Prisma database schema (28+ models)
├── docs/
│   ├── ARCHITECTURE-AUDIT.md    # Complete 20-section proposed architecture audit
│   ├── IMPLEMENTATION-ROADMAP.md # Implementation phase roadmap (Phases 0–7)
│   └── PHASE-0-COMPLETION.md    # Phase 0 verification status report
├── docker-compose.yml     # Containerized PostgreSQL & Redis orchestration
└── README.md              # Project reference & setup instructions
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0
- Docker & Docker Compose (optional for local database)

### Setup & Run
```bash
# 1. Install dependencies
npm install

# 2. Setup environment variables
cp .env.example .env

# 3. Run automated tests
npm test

# 4. Build all workspaces
npm run build

# 5. Start dev servers
npm run dev
```

---

## 🛡️ License & Institutional Governance

Built for human-supervised institutional legal tech deployment. All rights reserved.
