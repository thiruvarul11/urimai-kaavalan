# IMPLEMENTATION ROADMAP
## URIMAI KAVALAN (உரிமை காவலன்)

> **Platform Mission:**
> *"Protecting Legal Rights Through Responsible, Explainable and Human-Supervised Technology."*

---

### Phase 0 — Foundation & Monorepo Setup (CURRENT PHASE)
- [x] Verify isolated workspace (`D:\urimai kaavalan`)
- [x] Establish npm workspaces monorepo structure (`apps/*`, `packages/*`)
- [x] Write 20-section proposed architecture audit (`docs/ARCHITECTURE-AUDIT.md`)
- [x] Write complete multi-phase implementation roadmap (`docs/IMPLEMENTATION-ROADMAP.md`)
- [x] Configure PostgreSQL schema in `prisma/schema.prisma` with 28+ core models
- [x] Create safe mock interfaces for AI Providers & Government Integrations
- [x] Setup shared TypeScript packages (`types`, `validation`, `config`, `ui`)
- [x] Implement backend Express API foundation with `GET /api/health`
- [x] Implement initial frontend landing page with Tamil UI (`உரிமை காவலன்`) & demo notice banner
- [x] Setup Docker Compose for PostgreSQL & Redis
- [x] Initialize fresh Git repository
- [x] Verify compilation, tests, and build scripts

---

### Phase 1 — Core Platform & Institutional RBAC
- [ ] Implement JWT authentication & HTTP-only refresh token session pipeline
- [ ] Implement server-side RBAC authorization middleware for all 12 roles
- [ ] Build user onboarding & institution management APIs (Courts, Police, Prisons, DLSAs)
- [ ] Implement core Case Management APIs & Prisoner Registry schemas
- [ ] Develop institutional navigation headers & dynamic dashboard shells for all user roles

---

### Phase 2 — Legal Rules Engine + Legal Aid + Bail Information
- [ ] Implement deterministic Legal Rules calculation engine:
  - Remand duration limits
  - Section 167(2) CrPC / Section 187 BNSS statutory bail timelines
  - Section 436A CrPC / Section 479 BNSS undertrial detention thresholds
- [ ] Develop Legal Aid intake & DLSA allocation workflow
- [ ] Develop Bail Information module (eligibility checker, required sureties, legal checklist)
- [ ] Implement Family Case Tracking Portal & notification triggers

---

### Phase 3 — Legal RAG + Document OCR + Voice Interface
- [ ] Integrate Legal Retrieval-Augmented Generation (RAG) backend engine
- [ ] Connect statutory vector corpus (CrPC, BNSS, IPC, BNS, Constitution, High Court/Supreme Court precedents)
- [ ] Implement mandatory AI safety guardrails & confidence threshold scoring
- [ ] Implement Tesseract / Document AI OCR service for scanning court orders and FIRs
- [ ] Build bilingual speech-to-text (STT) and text-to-speech (TTS) accessibility layers for Tamil & English

---

### Phase 4 — Police + Prison + Court Institutional Workflows
- [ ] Develop Police Portal (Remand tracking, charge-sheet countdowns, statutory compliance alerts)
- [ ] Develop Prison Portal (Undertrial custody duration tracking, 436A/479 BNSS auto-flagging, visitor scheduling)
- [ ] Develop Court Portal (Cause list integration shell, bail hearing status, judicial compliance log)
- [ ] Implement Advocate Workspace (Client interview notes, bail application draft generator with HITL review)

---

### Phase 5 — Undertrial Review Committee (URC) Analytics & Reintegration
- [ ] Develop Undertrial Review Committee (URC) automated report generator
- [ ] Build District & State Legal Services Authority analytical dashboards
- [ ] Implement systemic detention bottleneck identification engine
- [ ] Develop post-release rehabilitation & legal aid follow-up tracking system

---

### Phase 6 — Responsible ML Research & Bias Audit
- [ ] Build Judicial Research Portal for anonymized systemic delay analysis
- [ ] Conduct algorithmic fairness & procedural bias audits
- [ ] Publish explainable AI transparency logs and audit metrics
- [ ] Implement privacy-preserving differential privacy analytics pipeline

---

### Phase 7 — Official Government Integrations (Institutional Authorization Required)
- [ ] Connect production-ready signed adapters for eCourts API
- [ ] Connect Inter-operable Criminal Justice System (ICJS) gateway
- [ ] Connect ePrisons portal integration
- [ ] Establish State Police Data Bank secure sync adapters
- [ ] Final institutional penetration testing, audit certification, and pilot deployment rollout
