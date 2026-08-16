# URIMAI KAVALAN (உரிமை காவலன்) — Legal Corpus & Statutory Provenance

**Document Code:** `GOV-DOC-08-LEGAL-CORPUS`  
**Foundational Rule:** *"No Citation = No Legal Claim"*

---

## 1. Statutory Ingestion Scope

The legal retrieval repository contains **1,060 statutory provisions** ingested from official Ministry of Law & Justice Gazettes:

- **Bharatiya Nagarik Suraksha Sanhita (BNSS 2023):** 531 Sections.
- **Bharatiya Nyaya Sanhita (BNS 2023):** 358 Sections.
- **Bharatiya Sakshya Adhiniyam (BSA 2023):** 170 Sections.

---

## 2. SHA-256 Provenance & Verification

Every ingested section is stored with:
- `actShortTitle` (e.g. `BNSS 2023`)
- `sectionNumber` (e.g. `Section 479`)
- `sectionTitle` (e.g. `Bail in case of undertrial prisoner`)
- `chunkText` (Full statutory text)
- `pageNumber` (Official Gazette page reference)
- `sourceHash` (SHA-256 cryptographic hash of source document)

When the Citation Validator Service evaluates a claim, it matches section numbers and content against the SHA-256 registry. Claims attempting to cite non-existent legislation (e.g. "Section 9999 BNSS") are flagged as `HALLUCINATED_CITATION_DETECTED` and rejected.
