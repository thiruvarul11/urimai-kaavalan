# URIMAI KAVALAN (உரிமை காவலன்) — Legal Corpus & Statutory Provenance

## 1. Verified Legal Corpus Overview

URIMAI KAVALAN relies exclusively on verified, official legal source texts published by the Ministry of Law and Justice, Government of India (via India Code repository). 

The platform does NOT scrape unverified internet legal forums or opinion blogs.

```
+-----------------------------------------------------------------------------------+
|                        VERIFIED STATUTORY LEGAL CORPUS                            |
+-----------------------------------------------------------------------------------+
| 1. Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS) — Act No. 46 of 2023           |
| 2. Bharatiya Nyaya Sanhita, 2023 (BNS) — Act No. 45 of 2023                       |
| 3. Bharatiya Sakshya Adhiniyam, 2023 (BSA) — Act No. 47 of 2023                   |
| 4. Code of Criminal Procedure, 1973 (CrPC) — Historical Cross-Reference           |
| 5. Legal Services Authorities Act, 1987 & NALSA Legal Aid Regulations             |
+-----------------------------------------------------------------------------------+
```

---

## 2. Statutory Provisions & Database Metrics

| Legal Source Document | Official Act No. | Provisions Ingested | Verification Status | Hash Integrity Check |
|---|---|---|---|---|
| **BNSS 2023** | Act No. 46 of 2023 | 531 Sections | `VERIFIED_SOURCE` | SHA-256 Verified |
| **BNS 2023** | Act No. 45 of 2023 | 358 Sections | `VERIFIED_SOURCE` | SHA-256 Verified |
| **BSA 2023** | Act No. 47 of 2023 | 171 Sections | `VERIFIED_SOURCE` | SHA-256 Verified |
| **Total Statutory Provisions** | — | **1,060 Provisions** | **PROD_READY** | **100% Hash Verified** |

---

## 3. Cryptographic Provenance & Hash Verification Architecture

To guarantee that legal source files cannot be tampered with or corrupted:
1. Every source PDF uploaded to `legal-corpus/` has its **SHA-256 checksum** computed upon ingestion by `legalSourceService.ts`.
2. When the PDF parser (`PDFExtractionService`) processes statutory text, it re-verifies the SHA-256 checksum against `LegalSource.sha256Hash` stored in the database.
3. If a SHA-256 hash mismatch is detected, ingestion is immediately aborted and logged in `AuditLog`.

---

## 4. Key Statutory Provisions Implemented in Engines

### 1. Section 479 BNSS 2023 (Maximum Period for Undertrial Prisoners)
- **First-Time Offender Proviso:** Enables mandatory bail after serving **1/3rd** of the maximum period of imprisonment specified for the offense.
- **General Undertrial Rule:** Enables mandatory bail after serving **1/2** of the maximum period of imprisonment.
- **Exclusion:** Does not apply to offenses punishable with death or life imprisonment.

### 2. Section 187 BNSS 2023 (Custody & Investigation Deadlines)
- **60-Day Window:** Mandatory default bail trigger for offenses punishable up to 10 years if police chargesheet is not filed within 60 days.
- **90-Day Window:** Mandatory default bail trigger for offenses punishable with 10+ years, life, or death.

### 3. Section 478 BNSS 2023 (Bail in Bailable Offenses)
- Entitlement to bail as a matter of right upon furnishing personal bond or surety.

### 4. Legal Services Authorities Act, 1987 (Article 39A Access to Justice)
- Entitlement to free legal aid for incarcerated undertrials, women, children, SC/ST, and low-income individuals.
