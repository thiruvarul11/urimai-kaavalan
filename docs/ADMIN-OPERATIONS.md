# URIMAI KAVALAN (உரிமை காவலன்) — ADMINISTRATIVE OPERATIONS MANUAL

> **Core Principle:**
> *"Operational security, data governance, and immutable audit compliance."*

---

## 1. Environment & Server Initialization

```bash
# 1. Environment configuration check
cp .env.example .env

# Mandatory Production Tokens:
# APP_ENV=production
# JWT_SECRET=<min-32-character-secret>
# DATABASE_URL=postgresql://urimai_user:password@localhost:5432/urimai_db

# 2. Database Schema Sync
npx prisma db push --schema=prisma/schema.prisma

# 3. Seed Synthetic Data & Ingest 3 Gazette PDFs
npx tsx prisma/seed.ts

# 4. Generate 1,060 Vector Embedding Chunks
npx tsx -e "import { EmbeddingService } from './apps/api/src/services/embeddingService'; EmbeddingService.indexAllProvisions();"
```

---

## 2. System Health & Observability

Monitor API server health and database connectivity latency:

```bash
curl -s http://localhost:3001/api/health | jq
```

Expected Output:
```json
{
  "success": true,
  "status": "UP",
  "node": "URIMAI_KAVALAN_API_PILOT",
  "environment": "production",
  "uptimeSeconds": 14205,
  "dbLatencyMs": 3,
  "timestamp": "2026-08-14T22:12:00.000Z"
}
```

---

## 3. Database Backup & Disaster Recovery

### PostgreSQL Production Backup
```bash
# Daily automated backup
pg_dump -U urimai_user -h localhost urimai_kavalan_db | gzip > /var/backups/urimai_db_$(date +%Y%m%d).sql.gz
```

### Legal Corpus Hash Verification
To ensure source law PDFs have not been corrupted or altered:
```bash
npx tsx scripts/verify_phase6.ts
```

---

## 4. Audit Log Monitoring

All critical system actions (`USER_LOGIN`, `USER_LOGOUT`, `GENERATE_RAG_PETITION_DRAFT`, `REVIEW_RAG_PETITION_DRAFT`, `REJECT_PROMPT_INJECTION`) are written to the immutable `AuditLog` database table with timestamp, user ID, action code, IP address, and user agent.

System administrators can view audit logs via `/api/admin/audit-logs` or the System Admin dashboard (`/admin/dashboard`).
