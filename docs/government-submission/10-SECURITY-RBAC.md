# URIMAI KAVALAN (உரிமை காவலன்) — Security & Role-Based Access Control (RBAC)

## 1. Security Architecture Overview

URIMAI KAVALAN implements defense-in-depth security standards to protect sensitive criminal justice records, prevent unauthorized access, and preserve institutional boundaries.

```
+-----------------------------------------------------------------------------------+
|                            SECURITY ARCHITECTURE                                  |
+-----------------------------------------------------------------------------------+
|  [Helmet HTTP Security]  --->  [CORS Rate Limiter]  --->  [JWT Authentication]    |
|                                                                    |              |
|  [Immutable Audit Trail] <---  [PII Masking Engine] <--- [Server RBAC Middleware] |
+-----------------------------------------------------------------------------------+
```

---

## 2. Server-Side Role-Based Access Control (RBAC)

The platform supports **11 institutional user roles** enforced at the REST API route level via `requireRole` middleware in `apps/api/src/middleware/auth.ts`.

| Role Code | Role Description | Authorization Boundary & Permitted Actions |
|---|---|---|
| `FAMILY` | Undertrial Family Member | View assigned family case status, documents, alerts, rights guide, voice help |
| `ADVOCATE` | DLSA Panel Advocate | View assigned cases, review AI bail briefs, submit petitions, signoff reviews |
| `PLV` | Paralegal Volunteer | Conduct field surveys, verify family details, upload documents, escalate to DLSA |
| `DLSA` | DLSA Officer / Secretary | View district priority queue, auto-match lawyers/PLVs, assign cases, export UTMC reports |
| `POLICE` | Law Enforcement Officer | Register FIR intake, update investigation status, upload chargesheet status |
| `PRISON` | Prison Superintendent | Confirm custody status, track detention duration, manage release warrants |
| `COURT` | Judicial Court Officer | Record hearing dates, upload court orders, process bail applications |
| `JUDICIAL_RESEARCH` | Judicial Research Scholar | View anonymized statistics, statutory analytics, legal aid metrics |
| `NGO` | Partner NGO Representative | Track legal aid support requests, assist family rehabilitation |
| `LEGAL_REVIEWER` | Senior Legal Reviewer | Review AI decision support records, validate citation provenance |
| `ADMIN` | System Administrator | Manage users, legal rules, AI models, audit logs, integration boundaries |

---

## 3. Unauthorized Access Prevention (401 / 403 Standard)

Cross-role data tampering and Insecure Direct Object References (IDOR) are strictly blocked by backend checks:
- **Unauthenticated Requests:** Returned HTTP `401 Unauthorized`.
- **Unauthorized Role Operations:** Returned HTTP `403 Forbidden` (e.g. `FAMILY` user attempting to access `/api/admin/audit-logs` or `/api/triage/queue`).

---

## 4. Sensitive PII Protection & Data Scrubbing

1. **Phone Number & Email Masking:** Sensitive contact identifiers are masked in generic UI lists.
2. **AI Prompt Scrubbing:** PII identifiers are removed prior to vector embedding or language model processing by `piiRedactionService.ts`.
3. **Database Encryption & Key Management:** Password hashes are encrypted using `bcryptjs` with salt rounds = 10. JWT tokens expire after 8 hours (`JWT_EXPIRES_IN=8h`).

---

## 5. Immutable Audit Trail Logging

Every security-sensitive operation is logged in the `AuditLog` database table:
- Action Performed (e.g. `LOGIN`, `EVALUATE_BAIL_ELIGIBILITY`, `DLSA_ASSIGN_STAKEHOLDER`, `HUMAN_REVIEW_BAIL_ASSESSMENT`)
- Entity Type & Entity ID
- User ID & Institutional Role
- IP Address & User Agent
- Timestamp
