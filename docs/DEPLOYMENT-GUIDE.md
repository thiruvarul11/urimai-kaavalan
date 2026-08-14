# URIMAI KAVALAN (உரிமை காவலன்) — PRODUCTION DEPLOYMENT GUIDE

> **Core Principle:**
> *"Protecting Legal Rights Through Responsible, Explainable and Human-Supervised Technology."*

---

## 1. System Requirements

- **Operating System**: Linux (Ubuntu 22.04 LTS recommended), macOS, or Windows Server.
- **Node.js Runtime**: Node.js `v20.x` LTS or higher.
- **Package Manager**: `npm` `v10.x` or `pnpm`.
- **Database Engine**: PostgreSQL `15+` (production recommended) or SQLite (local pilot).
- **RAM**: Minimum 4 GB (8 GB recommended for Transformers vector embedding indexing).
- **Disk Space**: Minimum 10 GB SSD space.

---

## 2. Environment Configuration

Copy `.env.example` to `.env` and set production secrets:

```bash
# Environment & Server
NODE_ENV=production
APP_ENV=production
PORT=3001
CORS_ORIGIN=https://app.urimaikavalan.org

# Security & Tokens (MUST BE SET FOR PRODUCTION)
JWT_SECRET=production-secret-jwt-token-key-minimum-32-characters-required!
SESSION_SECRET=production-secret-session-key-minimum-32-characters!

# Database Connection
DATABASE_URL=postgresql://urimai_user:SecurePassword123!@localhost:5432/urimai_kavalan_db?schema=public

# AI Provider Configuration (Mock active by default)
AI_PROVIDER=mock
RAG_PROVIDER=mock
EMBEDDING_PROVIDER=mock

# Government Integration Status (OFFICIAL_AUTHORIZATION_REQUIRED)
ECOURTS_INTEGRATION_STATUS=NOT_CONFIGURED
ICJS_INTEGRATION_STATUS=NOT_CONFIGURED
EPRISONS_INTEGRATION_STATUS=NOT_CONFIGURED
```

---

## 3. Database Initialization & Seeding

```bash
# 1. Push database schema
npx prisma db push --schema=prisma/schema.prisma

# 2. Ingest legal corpus PDFs & seed institutional demo data
npx tsx prisma/seed.ts

# 3. Generate 1,060 vector embedding chunks
npx tsx -e "import { EmbeddingService } from './apps/api/src/services/embeddingService'; EmbeddingService.indexAllProvisions();"
```

---

## 4. Production Build & Execution

```bash
# 1. Compile all 6 workspaces
npm run build

# 2. Start Production REST API Server (Port 3001)
node apps/api/dist/index.js
```

---

## 5. Docker Container Deployment

```bash
# Build production multi-stage image
docker build -t urimai-kaavalan:latest .

# Run container stack with health check
docker-compose up -d --build

# Verify container status
docker-compose ps
```

---

## 6. Health & Observability Verification

```bash
# Curl health check endpoint
curl -i http://localhost:3001/api/health

# Expected Response (HTTP 200 OK):
# {
#   "success": true,
#   "status": "UP",
#   "node": "URIMAI_KAVALAN_API_PILOT",
#   "dbLatencyMs": 4,
#   "timestamp": "2026-08-14T22:05:00.000Z"
# }
```

---

## 7. Rollback & Backup Strategy

1. **Database Backup**: Schedule daily PostgreSQL backups (`pg_dump -U urimai_user urimai_kavalan_db > backup.sql`).
2. **Corpus Immutability Verification**: Execute `npx tsx scripts/verify_phase6.ts` to confirm PDF SHA-256 hashes match official gazette signatures.
3. **Application Rollback**: Revert Git tag (`git checkout v0.1.0-pilot`) and restart server process.

---

## 8. Pre-Release Security Checklist

- [x] Zero passwords, API keys, or JWT secrets committed in source code.
- [x] `.env` listed in `.gitignore`.
- [x] Helmet security headers active (`X-Content-Type-Options`, `HSTS`).
- [x] Rate limiting active (`express-rate-limit` on `/api/auth` and `/api`).
- [x] Server-side RBAC guards active (`requireRole` middleware).
- [x] Production error stack trace sanitization enabled (`APP_ENV === 'production'`).
- [x] All 3 legal PDFs SHA-256 verified.
- [x] Prompt injection detector active (`isPromptInjection`).
- [x] Non-autonomous verdict policy active (`"REVIEW REQUIRED"`).
