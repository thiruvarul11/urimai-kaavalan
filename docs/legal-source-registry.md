# LEGAL SOURCE REGISTRY & PROVENANCE ARCHITECTURE
## URIMAI KAVALAN (உரிமை காவலன்)

> **Core Principle:**
> *"AI may assist the justice process. AI must NEVER become the justice process."*

---

## 1. Why Official Sources Are Mandatory

In legal technology, language models and unverified web texts present severe risks of legal hallucination, obsolete statutory references, or inaccurate section numbers.

To guarantee complete non-negotiable legal safety:
1. **Primary Sources Only:** All legal rules, calculations, and retrieval mechanisms must be anchored in official, unmodified primary sources obtained directly from the **India Code Repository** (Government of India / Legislative Department).
2. **Byte-for-Byte Immutability:** PDFs downloaded from official repositories remain immutable on disk. Their SHA-256 cryptographic checksums are stored upon ingestion.
3. **No Unverified Legal AI:** The platform strictly refuses to synthesize legal answers or draft petitions unless every underlying clause links back to a `VERIFIED` legal source in this registry.

---

## 2. Source Provenance & Verification Lifecycle

Every legal document ingested into Urimai Kavalan moves through a strict human-supervised verification lifecycle:

```
┌───────────────────┐      Authorized Review      ┌───────────────────┐
│  SOURCE_IMPORTED  │ ─────────────────────────►  │  PENDING_REVIEW   │
└─────────┬─────────┘                             └─────────┬─────────┘
          │                                                 │
          │ Initial Ingestion                               │ Human Verification
          ▼                                                 ▼
┌───────────────────┐                              ┌───────────────────┐
│     REJECTED      │ ◄─────────────────────────── │     VERIFIED      │
└───────────────────┘                              └─────────┬─────────┘
                                                            │ Superseded by
                                                            │ Amendment Act
                                                            ▼
                                                   ┌───────────────────┐
                                                   │    SUPERSEDED     │
                                                   └───────────────────┘
```

### Lifecycle Status Definitions:

1. **`SOURCE_IMPORTED` (Default Initial State):**
   - Recorded automatically upon initial corpus scan.
   - Provenance authority recorded (e.g. `"India Code / Government of India"`).
   - SHA-256 hash calculated byte-for-byte.
   - Cannot be consumed by live legal rules engines until reviewed.

2. **`PENDING_REVIEW`:**
   - Assigned when an authorized `LEGAL_REVIEWER` or `ADMIN` initiates formal audit against the official Gazette publication.

3. **`VERIFIED`:**
   - Granted ONLY after a licensed advocate or authorized legal reviewer verifies that the PDF matches the enacted Act published in the Gazette of India.
   - Unlocks the source for inclusion in legal rules compilation and RAG vector indexing.

4. **`SUPERSEDED`:**
   - Assigned when a newer Amendment Act or statutory replacement supercedes the source (e.g., Code of Criminal Procedure 1973 superseded by Bharatiya Nagarik Suraksha Sanhita 2023).
   - Preserves historical version lineage (`supersededById`) for retroactivity checks.

5. **`REJECTED`:**
   - Assigned if a document fails cryptographic hash validation or exhibits scanning corruption.

---

## 3. Cryptographic Integrity & Tamper Detection

- **SHA-256 Hashing:** Every source file generates an immutable 256-bit SHA-256 checksum upon registration.
- **Duplicate Prevention:** The registry rejects duplicate filings with matching SHA-256 hashes (`DUPLICATE_SOURCE_HASH`).
- **Disk Tamper Monitoring:** Function `verifyFileIntegrity(sourceId)` re-computes the live file hash on disk and flags any discrepancy between the stored hash and disk bytes.

---

## 4. Representation of Statutory Amendments & Lineage

- **Parent-Child Supersession:** Models support explicit `supersededById` relations, enabling version trees across statutory transitions (e.g., CrPC 1973 ➔ BNSS 2023).
- **Commencement & Effective Dates:** Fields `commencementDate` and `effectiveFrom` track when specific statutory sections come into force.
- **Repeal Status:** Boolean flag `repealStatus` demarcates repealed acts while maintaining historical auditability.

---

## 5. Human Verification Workflow & Audit Trails

- **Role Guard:** Status transitions (`PATCH /api/legal-sources/:id/verify`) are restricted server-side to `LEGAL_REVIEWER` and `ADMIN` roles.
- **Verification History:** Every status change inserts an immutable audit log entry in `LegalSourceVerification` recording:
  - `reviewerId` (Identity of the authorized reviewer)
  - `previousStatus` & `newStatus`
  - `notes` (Official Gazette reference / justification)
  - `verifiedAt` timestamp
- **System Audit Log:** Simultaneously logs a `UPDATE_LEGAL_SOURCE_VERIFICATION` entry in the central `AuditLog` system table.

---

## 6. Future Citation & RAG Reference Standards

When Retrieval-Augmented Generation (RAG) is integrated in later phases, every AI-assisted draft will append verifiable citation metadata referencing this registry:

```json
{
  "citation": {
    "sourceId": "legal-src-bnss-2023-uuid",
    "shortTitle": "BNSS 2023",
    "sectionNumber": "Section 187",
    "sha256Hash": "e4a28...",
    "verificationStatus": "VERIFIED",
    "officialSourceUrl": "https://www.indiacode.nic.in/handle/123456789/20063"
  }
}
```
