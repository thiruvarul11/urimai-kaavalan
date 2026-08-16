# URIMAI KAVALAN (உரிமை காவலன்) — 20-Slide Government Presentation Deck Content

**Document Code:** `GOV-DOC-20-PPT-CONTENT`  
**Format:** Slide-by-slide titles, bullet points, speaker notes, and diagram layouts

---

## Slide Deck Overview (20 Slides)

### Slide 1: Title Slide
- **Title:** URIMAI KAVALAN (உரிமை காவலன்) — Justice Companion
- **Subtitle:** AI-Assisted Legal Access & Undertrial Safeguard Platform
- **Presenter:** Technical & Civic-Tech Engineering Team
- **Governance Mandate:** *"AI may assist the justice process. AI must NEVER become the justice process."*

### Slide 2: The Undertrial Challenge in India
- 75%+ of prison population are undertrials.
- Indigent prisoners lack legal awareness and representation.
- Communication and language barriers prevent timely bail applications.

### Slide 3: The BNSS 2023 Statutory Paradigm
- **Section 479 BNSS:** 1/3rd detention threshold for first-time offenders.
- **Section 187 BNSS:** 60/90-day chargesheet default bail triggers.
- Need for institutional technology to enforce statutory timelines automatically.

### Slide 4: Proposed Solution — URIMAI KAVALAN
- Integrated multi-tier platform connecting citizens, DLSA, Police, Prisons, and Courts.
- Grounded Legal RAG, deterministic rule engines, OCR document review, voice AI.
- 10 Indian languages and 11 institutional role-based workspaces.

### Slide 5: System Architecture & Tech Stack
- Frontend: React 18, TypeScript, Vite, i18n native dictionaries.
- Backend: Node.js, Express, Prisma ORM, REST APIs.
- Security: JWT, server-side RBAC, IDOR protection, Audit Logger.

### Slide 6: Public & Citizen Experience
- Multilingual Know Your Rights discovery.
- Free legal aid intake with instant request reference ID.
- Secure case tracking and notification center.

### Slide 7: Grounded Legal RAG & Statutory Citation Engine
- 1,060 Gazette statutory provisions (`BNSS 2023`, `BNS 2023`, `BSA 2023`).
- SHA-256 statutory provenance validation (*"No Citation = No Legal Claim"*).
- Intercepts hallucinated section queries.

### Slide 8: Deterministic Bail Eligibility & Urgency Triage
- Rule-based Section 479 & Section 187 BNSS threshold evaluation.
- DLSA Priority Triage score (0–100) identifying urgent undertrial cases.

### Slide 9: Advocate & PLV Recommendation Matching Engine
- Multi-parameter ranking algorithm.
- Ranks candidate advocates based on district, language, specialization, and availability.

### Slide 10: OCR Document Intelligence & Verification
- Extracted structured fields from FIRs, chargesheets, and bail orders.
- Side-by-side verification modal requiring explicit human confirmation before DB save (*"AI extracted — verify before saving"*).

### Slide 11: Multilingual Voice Assistant
- Browser ASR/TTS speech input and audio playback.
- Integrated safety pipeline: PII redaction (`[PHONE_NUMBER_1]`) and prompt injection filtering.

### Slide 12: 10 Constitutionally Recognized Indian Languages
- `en`, `ta`, `hi`, `te`, `kn`, `ml`, `bn`, `mr`, `gu`, `pa`.
- Persistent language switching via `localStorage`.

### Slide 13: 11 Dedicated Institutional Workspaces
- Dedicated React routes for Family, Advocate, PLV, DLSA, Police, Prison, Court, Research, NGO, Legal Reviewer, and Admin.

### Slide 14: AI Governance & Human-in-the-Loop Review
- All AI drafts initialize in `AI_DRAFT` / `PENDING_REVIEW` state.
- Mandatory advocate signoff transitions status to `HUMAN_REVIEWED` / `APPROVED`.

### Slide 15: Responsible Research ML Boundaries
- Research ML Bail Risk Model (`GAP-07`) and Duration Anomaly Detector (`GAP-08`).
- Badged `EXPERIMENTAL_DEMO_ONLY — SYNTHETIC DATA ONLY`.

### Slide 16: Security & Role-Based Access Control (RBAC)
- Server-side `requireRole` middleware.
- IDOR security returning HTTP 403 `FORBIDDEN_IDOR` for unauthorized case inspection.

### Slide 17: Transparent Government Integration Boundaries
- External portals badged `MOCK / OFFICIAL_AUTHORIZATION_REQUIRED`.
- Gateways badged `MOCK_GATEWAY`.

### Slide 18: System Verification & Testing Metrics
- 0 TypeScript compiler errors (`npx tsc --noEmit`).
- 54/54 Vitest unit tests passed.
- 25/25 Phase 14E integration audit checks passed.

### Slide 19: Phased Government Rollout Roadmap
- Short Term: MoU & Bhashini API integration.
- Medium Term: e-Courts & ICJS API integration.
- Long Term: National deployment across 37 States & UTs.

### Slide 20: Conclusion & Government Call to Action
- "AI assists. Verified law explains. Humans verify. Courts decide."
- Ready for official government pilot evaluation.
