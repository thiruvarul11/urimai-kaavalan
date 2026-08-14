# PROPOSED ARCHITECTURE AUDIT & BLUEPRINT
## URIMAI KAVALAN (உரிமை காவலன்)

> **Mission Statement:**
> *"Protecting Legal Rights Through Responsible, Explainable and Human-Supervised Technology."*

---

## 1. Project Vision & Core Principles

Urimai Kavalan (உரிமை காவலன்) is engineered as an institutional legal-technology platform designed to safeguard statutory rights, assist undertrial prisoners, enable Legal Aid Defense Counsel Systems (LADCS/DLSA), empower Paralegal Volunteers (PLVs), and streamline procedural justice workflows across police stations, prisons, courts, and legal aid institutions.

### Core Non-Negotiable Axiom:
**"AI may assist the justice process. AI must NEVER become the justice process."**

The platform is strictly bounded by five non-negotiable architectural mandates:
1. **No Judicial Automation:** The platform shall never act as a judge, render verdicts, or predict judicial outcomes.
2. **No Outcome Guarantees:** The platform shall never guarantee bail, release, or relief.
3. **Zero Fabrication:** The platform shall never fabricate legal citations, precedents, court decisions, panel lawyers, or statutory clauses.
4. **Mandatory Human-in-the-Loop (HITL):** Every AI-generated summary, legal aid draft, or procedural check must be reviewed and countersigned by a qualified Advocate, DLSA officer, or authorized authority before official use.
5. **Separation of Environments:** Demo environments use 100% synthetic, anonymized data; live institutional deployments enforce strict end-to-end auditability and data sovereignty.

---

## 2. Overall Monorepo Architecture

The platform utilizes a modern Node.js npm workspaces monorepo architecture designed for clean separation of concerns, strict type safety, shared domain schemas, and component reusability.

```
                    ┌──────────────────────────────────────────┐
                    │               Web Client                 │
                    │        (React / Vite / Tailwind)         │
                    └────────────────────┬─────────────────────┘
                                         │ HTTPS / REST API
                                         ▼
                    ┌──────────────────────────────────────────┐
                    │              Express API                 │
                    │         (Node.js / TypeScript)           │
                    └────┬───────────────┬────────────────┬────┘
                         │               │                │
                         ▼               ▼                ▼
                    ┌─────────┐    ┌──────────┐    ┌────────────┐
                    │ Prisma  │    │ AI Mocks │    │ Integration│
                    │  ORM    │    │& Provider│    │ Adapters   │
                    └────┬────┘    └──────────┘    └────────────┘
                         │
                         ▼
                    ┌─────────┐
                    │PostgreSQL│
                    └─────────┘
```

---

## 3. Frontend Architecture

- **Framework:** React 18+ with TypeScript, bundled using Vite.
- **Routing:** React Router v6 with dynamic code-splitting and role-based route guards.
- **State Management:** React Context API + React Query (TanStack Query) for async server state caching and optimistic UI updates.
- **Styling & Design Tokens:** Vanilla CSS design variables + Tailwind CSS with custom institutional color palette:
  - Deep Trust Navy (`#0A192F`, `#1E293B`)
  - Institutional Gold/Saffron (`#D97706`, `#B45309`)
  - Neutral Slate (`#334155`, `#64748B`)
  - Clean Background Gray (`#F8FAFC`, `#FFFFFF`)
- **Typography:** Inter for global UI, Noto Sans for multilingual legibility, and **Noto Sans Tamil** for native Tamil text rendering (`உரிமை காவலன்`).
- **Accessibility & Motion:** Full support for standard screen readers, keyboard navigation, high-contrast modes, and `prefers-reduced-motion` compliance.

---

## 4. Backend Architecture

- **Engine:** Node.js with TypeScript and Express framework.
- **Routing & Middleware:** Modular route controllers wrapped with Zod request validation, async error handling, security headers (Helmet), CORS controls, and token authentication middleware.
- **Response Standardization:** Every endpoint emits standard structured payloads:
  ```json
  {
    "success": true,
    "data": { ... },
    "error": null,
    "meta": { "timestamp": "2026-08-14T19:00:00Z", "environment": "demo" }
  }
  ```
- **Error Pipeline:** Centralized error boundary capturing domain exceptions, database violations, and HTTP errors with clean stack trace sanitization in non-development modes.

---

## 5. Database Architecture

- **ORM & Database:** Prisma ORM backed by PostgreSQL 16+.
- **Primary Keys:** Standardized UUID (v4) for all core entity IDs to prevent enumeration attacks and support distributed sync.
- **Schema Domains (28+ Entities):**
  - *Identity & Access:* `User`, `Role`, `Permission`, `UserRole`, `Institution`, `District`
  - *Institutional Stakeholders:* `Court`, `PoliceStation`, `Prison`, `DLSA`, `Lawyer`, `PLV`, `Prisoner`
  - *Case & Event Management:* `Case`, `CaseParty`, `CaseFamilyMember`, `CaseAssignment`, `CaseEvent`
  - *Document Vault:* `Document`, `DocumentVersion`
  - *Governance & AI Oversight:* `Notification`, `AuditLog`, `LegalDocument`, `LegalRule`, `LegalRuleVersion`, `AISource`, `HumanReview`, `Consent`, `IntegrationLog`
- **Indexing Strategy:** Composite indexes on `(tenant/institution_id, status)`, `(case_id, created_at)`, `(prisoner_id)`, and `(user_id, role)`.

---

## 6. Authentication Architecture

- **Token Mechanism:** Stateless JSON Web Tokens (JWT) for session management with short-lived access tokens and secure HTTP-Only refresh cookies.
- **Password Security:** Argon2id / bcrypt hashing with per-user salt and enforced complexity rules.
- **Session Protection:** Protection against replay attacks, mandatory IP & User-Agent fingerprinting, and account lockout after repeated failed attempts.

---

## 7. Role-Based Access Control (RBAC) Architecture

- **Principle:** Server-side strict authorization. Frontend role information is strictly treated as presentation-only; every API route evaluates server-side claims.
- **System Roles (12 Roles):**
  1. `FAMILY`: Access to case updates, legal aid request tracking, rights information, and communication channels.
  2. `ADVOCATE`: Access to assigned cases, client interviews, bail applications, legal research drafts, and document uploads.
  3. `PLV` (Paralegal Volunteer): Access to undertrial prisoner surveys, legal aid initial intake, legal awareness dispatch.
  4. `DLSA` (District Legal Services Authority): Access to legal aid assignments, LADCS review, panel lawyer allocations, case progress oversight.
  5. `POLICE`: Access to remand duration tracking, charge-sheet timeline compliance, FIR document management.
  6. `PRISON`: Access to undertrial custody statistics, 436A CrPC / 479 BNSS eligibility lists, family visitor management.
  7. `COURT`: Access to cause-list updates, bail hearing schedules, institutional compliance logs.
  8. `JUDICIAL_RESEARCH`: Access to anonymized analytical query engine, systemic detention research, procedural delay metrics.
  9. `NGO`: Access to human rights monitoring, legal awareness campaigns, prisoner welfare programs.
  10. `LEGAL_REVIEWER`: Access to legal rules validation engine, statutory update approvals, AI output evaluation.
  11. `ADMIN`: System configuration, user onboarding, role provisioning, security settings.
  12. `AUDITOR`: Institutional compliance officer with read-only access to system audit logs and integration streams.

---

## 8. Legal Rules Architecture

- **Determinism:** Legal calculations (such as maximum remand durations, 436A CrPC / 479 BNSS maximum detention limits, statutory bail eligibility periods under Section 167(2) CrPC / 187 BNSS) are executed using a **deterministic statutory rules engine**, NOT language models.
- **Version Control:** Legal rules are stored as versioned entities (`LegalRule`, `LegalRuleVersion`) with explicit validity dates (e.g., Bharatiya Nagarik Suraksha Sanhita 2023 vs. Code of Criminal Procedure 1973).

---

## 9. Legal Retrieval-Augmented Generation (RAG) Architecture

- **Pipeline:** Document Chunking → Embedding Generation → Vector Indexing → Hybrid Retrieval → Citation Attachment → Human Review.
- **Grounding Mandate:** RAG answers must link every claim to a specific statutory section or official legal corpus document ID stored in `AISource`.
- **Confidence Threshold:** If vector similarity falls below standard threshold, the system defaults to: *"Insufficient legal precedent in verified corpus. Professional legal consultation required."*

---

## 10. AI Safety & Explainability Architecture

- **Guardrails:** Pre-execution prompt sanitization and post-execution response validation.
- **Confidence & Watermarking:** Every AI draft displays an explicit disclaimer:
  `"AI-ASSISTED DRAFT — MUST BE REVIEWED AND VERIFIED BY A QUALIFIED ADVOCATE BEFORE SUBMISSION"`
- **Human Oversight:** Any document generated for court filing requires an explicit `HumanReview` record signed by a licensed advocate.

---

## 11. Document Architecture

- **Storage:** Secure object storage (S3-compatible / local encrypted file store for dev).
- **Versioning:** Immutable document versions (`DocumentVersion`) with SHA-256 content hashes to prevent tampering.
- **OCR:** Tesseract / Document AI integration interface for scanning physical court papers into searchable text with confidence metrics.

---

## 12. Government Integration Architecture

- **Integration Mode:** Plug-and-play provider interfaces (`ECourtsProvider`, `ICJSProvider`, `EPrisonsProvider`, `PoliceProvider`, `DLSAProvider`).
- **No Unauthorized Scraping:** Strictly avoids non-sanctioned scraping of government portals.
- **Mock Adapters:** In non-institutional environments, mock adapters return explicit status:
  `"OFFICIAL INTEGRATION NOT CONFIGURED — AUTHORIZATION REQUIRED"`

---

## 13. Privacy & Data Protection Architecture

- **Data Minimization:** Only collects legal and procedural data strictly required for case processing and legal aid.
- **Anonymization Engine:** Synthetic generation for demo/test environments; automatic PII masking (names, addresses, phone numbers) for research and analytics datasets.
- **Consent Logs:** Tracks prisoner and family consent for legal aid representation (`Consent`).

---

## 14. Security Architecture

- **Encryption:** AES-256 encryption for data at rest; TLS 1.3 for data in transit.
- **Headers:** HTTP security headers via Helmet (CSP, HSTS, X-Frame-Options, X-Content-Type-Options).
- **Input Validation:** Strict Zod schema validation on every API endpoint preventing SQL injection, XSS, and parameter pollution.
- **Rate Limiting:** IP and user-based bucket rate limiting to prevent abuse.

---

## 15. Audit & Compliance Architecture

- **Immutable Audit Trail:** Every critical action (login, document view, case edit, legal aid assignment, AI request) records an immutable entry in `AuditLog`.
- **Payload Capturing:** Captures `user_id`, `action`, `entity_type`, `entity_id`, `ip_address`, `user_agent`, `old_values`, `new_values`, and `timestamp`.

---

## 16. Demo / Pilot / Production Separation

| Environment | Data Source | Government APIs | AI Provider | Watermark Banner |
| :--- | :--- | :--- | :--- | :--- |
| **Development** | Local Postgres | Mock Adapters | Safe Mock Provider | DEV ENV |
| **Demo** | Synthetic Seed Data | Mock Adapters | Safe Mock Provider | DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA |
| **Pilot** | Controlled Pilot District | Sandbox Adapters | Enterprise AI Gateway | PILOT DEPLOYMENT — INSTITUTIONAL SUPERVISION |
| **Production** | Live Isolated DB | Signed ICJS/eCourts | Enterprise Dedicated Model | OFFICIAL INSTITUTIONAL DEPLOYMENT |

---

## 17. Testing Strategy

- **Unit Testing:** Vitest for utility functions, legal rules calculation engine, and Zod schemas.
- **API Integration Testing:** Supertest + Vitest testing Express endpoints, middleware, and database operations.
- **Frontend Component Testing:** React Testing Library verifying render states, accessibility, and form interactions.
- **End-to-End Testing:** Playwright suites for user journeys (Family case lookup, Advocate intake flow, DLSA review).

---

## 18. Deployment Strategy

- **Containerization:** Docker container images for `apps/api` and `apps/web`.
- **Orchestration:** Docker Compose for single-node deployments; Kubernetes manifests prepared for institutional cloud environments (NIC / State Data Center).
- **CI/CD:** Automated linting, typechecking, test execution, and container build pipeline.

---

## 19. Disaster Recovery & Resilience Architecture

- **Backup Schedule:** Daily automated PostgreSQL WAL archival and full database dumps.
- **Stateless API:** API instances are completely stateless to allow instant horizontal auto-scaling and zero-downtime rolling updates.
- **Database Failover:** PostgreSQL Primary-Standby replica setup with automated health probes.

---

## 20. Future Scalability & Extensibility

- **Multilingual Support:** Architecture structured for easy translation addition (Tamil, English, Hindi, Telugu, Malayalam).
- **Extensible Adapters:** Modular interface design allows seamless connection to state-level e-governance systems once official MoUs and API credentials are provided.
