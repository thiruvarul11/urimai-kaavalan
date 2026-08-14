# URIMAI KAVALAN (உரிமை காவலன்) — PRE-RELEASE ACCEPTANCE CHECKLIST

> **Core Principle:**
> *"Verification baseline before institutional deployment."*

---

| Check Category | Verification Item | Target Standard | Status |
| :--- | :--- | :--- | :---: |
| **TypeScript** | `npx tsc --noEmit` | 0 errors across 6 workspaces | **PASS** |
| **Monorepo Tests** | `npm test` | All package tests pass | **PASS** |
| **Vitest Test Suite** | `npx vitest run` | **40 / 40 tests pass** (7 test files) | **PASS** |
| **Production Build** | `npm run build` | Clean compilation across 6 workspaces | **PASS** |
| **Legal Corpus** | PDF SHA-256 Hashes | BNS, BNSS, BSA gazette hashes match | **PASS** |
| **Legal Provisions** | Provision Count | **1,060 provisions** extracted & verified | **PASS** |
| **Vector Index** | Embedding Chunks | **1,060 vector chunks** indexed | **PASS** |
| **Authentication** | All 11 Demo Roles | 11/11 roles authenticate cleanly | **PASS** |
| **Role Navigation** | Dashboard Redirects | Roles redirect to correct dashboards | **PASS** |
| **Server-Side RBAC** | Forbidden API Access | Rejected with HTTP 403 Forbidden | **PASS** |
| **Citation Guard** | Citation Validator | "No Citation = No Legal Claim" enforced | **PASS** |
| **RAG Safety** | Prompt Injection Defense | Malicious override prompts rejected | **PASS** |
| **AI Decision Support**| Non-Autonomous Policy | ALWAYS outputs `"REVIEW REQUIRED"` | **PASS** |
| **PII Redaction** | Privacy Filter | PII scrubbed prior to LLM prompt assembly | **PASS** |
| **Security Headers** | Helmet Security | HSTS, X-Content-Type-Options active | **PASS** |
| **Rate Limiting** | Express Rate Limit | 100 req/15min API, 15 req/15min Auth | **PASS** |
| **Error Sanitization** | Production Stack Mask | Stack traces hidden in production | **PASS** |
| **Health Observability**| `GET /api/health` | Status 200 UP with DB latency metrics | **PASS** |
| **Docker Compose** | Production Container | Dockerfile & compose validated | **PASS** |
| **Phase 6 Script** | `verify_phase6.ts` | 100% automated pass | **PASS** |

---

```
RELEASE READINESS: VERIFIED & APPROVED FOR INSTITUTIONAL PILOT
```
