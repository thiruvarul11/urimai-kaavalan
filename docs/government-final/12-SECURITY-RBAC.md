# URIMAI KAVALAN (உரிமை காவலன்) — Security & Role-Based Access Control

**Document Code:** `GOV-DOC-12-SECURITY-RBAC`  
**Classification:** INSTITUTIONAL-GRADE SECURITY ARCHITECTURE

---

## 1. Authentication & Role-Based Authorization

- **JWT Authentication:** Stateful HTTP header bearer tokens (`Authorization: Bearer <token>`).
- **Server-Side RBAC Middleware:** `requireRole(['DLSA', 'ADMIN'])` evaluates role permissions on every API request.
- **Client Route Protection:** React `ProtectedRoute` wrappers guard user workspaces.

---

## 2. IDOR Protection & Audit Logging

- **IDOR Protection:** `CaseService.getCaseById` verifies assignment records for restricted roles (`FAMILY`, `ADVOCATE`, `PLV`). Cross-user or unassigned case inspection returns HTTP 403 Forbidden (`FORBIDDEN_IDOR`).
- **Immutable Audit Logging:** `AuditService.record()` logs actions, user IDs, role context, entity IDs, IP addresses, and timestamps into the `AuditLog` table.
- **PII Scrubbing:** PII Redaction Service scrubs phone numbers and Aadhaar numbers (`[PHONE_NUMBER_1]`) prior to model prompt processing.
