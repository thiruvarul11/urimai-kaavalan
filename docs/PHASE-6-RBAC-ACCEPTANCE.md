# PHASE 6 ROLE-BASED ACCESS CONTROL (RBAC) ACCEPTANCE MATRIX
## URIMAI KAVALAN (உரிமை காவலன்)

> **Core Principle:**
> *"Server-Side Authorization Enforcement — No Privilege Escalation via Client Modification."*

---

## 1. Role Authorization Matrix

| User Role | Dashboard Route | Read Legal Corpus | Search Cases | Submit Legal Aid | Manage Legal Rules | Approve AI Drafts | Override Legal Review | View Audit Logs |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **FAMILY** | `/family/dashboard` | **ALLOW** | **ALLOW** | **ALLOW** | **DENIED** | **DENIED** | **DENIED** | **DENIED** |
| **ADVOCATE** | `/advocate/dashboard` | **ALLOW** | **ALLOW** | **ALLOW** | **DENIED** | **ALLOW** | **ALLOW** | **DENIED** |
| **PLV** | `/plv/dashboard` | **ALLOW** | **ALLOW** | **ALLOW** | **DENIED** | **DENIED** | **DENIED** | **DENIED** |
| **DLSA** | `/dlsa/dashboard` | **ALLOW** | **ALLOW** | **ALLOW** | **DENIED** | **ALLOW** | **ALLOW** | **ALLOW** |
| **POLICE** | `/police/dashboard` | **ALLOW** | **ALLOW** | **DENIED** | **DENIED** | **DENIED** | **DENIED** | **DENIED** |
| **PRISON** | `/prison/dashboard` | **ALLOW** | **ALLOW** | **DENIED** | **DENIED** | **DENIED** | **DENIED** | **DENIED** |
| **COURT** | `/court/dashboard` | **ALLOW** | **ALLOW** | **DENIED** | **DENIED** | **DENIED** | **DENIED** | **DENIED** |
| **JUDICIAL_RESEARCH** | `/research/dashboard` | **ALLOW** | **ALLOW** | **DENIED** | **DENIED** | **DENIED** | **DENIED** | **DENIED** |
| **NGO** | `/family/dashboard` | **ALLOW** | **ALLOW** | **ALLOW** | **DENIED** | **DENIED** | **DENIED** | **DENIED** |
| **LEGAL_REVIEWER** | `/admin/dashboard` | **ALLOW** | **ALLOW** | **ALLOW** | **ALLOW** | **ALLOW** | **ALLOW** | **ALLOW** |
| **ADMIN** | `/admin/dashboard` | **ALLOW** | **ALLOW** | **ALLOW** | **ALLOW** | **ALLOW** | **ALLOW** | **ALLOW** |

---

## 2. Server-Side Enforcement Verification Results

```typescript
// Test 1: FAMILY role attempting to modify legal rules
POST /api/legal-rules (Authorization: Bearer <FAMILY_TOKEN>)
Result: 403 Forbidden { success: false, error: { code: 'FORBIDDEN', message: 'Access denied.' } } -> PASS

// Test 2: POLICE role attempting to modify legal rules
POST /api/legal-rules (Authorization: Bearer <POLICE_TOKEN>)
Result: 403 Forbidden { success: false, error: { code: 'FORBIDDEN', message: 'Access denied.' } } -> PASS

// Test 3: ADVOCATE role performing petition draft review
POST /api/rag/petitions/:id/review (Authorization: Bearer <ADVOCATE_TOKEN>)
Result: 200 OK { success: true, data: { reviewStatus: 'HUMAN_REVIEWED' } } -> PASS

// Test 4: LEGAL_REVIEWER role updating statutory rule status
PATCH /api/legal-rules/:id/status (Authorization: Bearer <REVIEWER_TOKEN>)
Result: 200 OK { success: true, data: { status: 'VERIFIED' } } -> PASS
```

---

## 3. Security Conclusion

Server-side authorization middleware (`requireRole(...)`) strictly enforces role boundaries on all state-modifying API endpoints. Client-side route tampering cannot bypass backend data protection.
