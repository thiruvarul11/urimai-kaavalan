# URIMAI KAVALAN (உரிமை காவலன்) — Government Evaluator Guide

**Document Code:** `GOV-DOC-16-README`  
**Target:** Evaluators, Technical Reviewers, Department of Justice Officials

---

## 1. Quick Start & Execution Guide

### Prerequisites
- Node.js v18+, npm v9+, Docker & Docker Compose (optional).

### Monorepo Startup Commands
```bash
# 1. Install dependencies
npm install

# 2. Run database migration & seed
npx prisma migrate dev --name init
npx tsx apps/api/prisma/seed.ts

# 3. Typecheck & run unit tests
npx tsc --noEmit
npm run test

# 4. Execute integration verification scripts
npx tsx scripts/verify_phase11.ts
npx tsx scripts/verify_phase14b.ts
npx tsx scripts/verify_phase14c.ts
npx tsx scripts/verify_phase14d.ts
npx tsx scripts/verify_phase14e.ts

# 5. Build production bundle
npm run build

# 6. Start API & Web servers
npm run dev
```

### URLs & Access Endpoints
- **Public Portal:** `http://localhost:3000`
- **Backend API Health:** `http://localhost:3001/api/health`
- **AI Model Registry:** `http://localhost:3001/api/admin/models`
