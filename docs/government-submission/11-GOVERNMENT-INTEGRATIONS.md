# URIMAI KAVALAN (உரிமை காவலன்) — Government Integration Architecture

## 1. Governance & Integration Principles

URIMAI KAVALAN is engineered to integrate seamlessly into existing Indian e-Governance infrastructure. 

To maintain strict truthfulness during demonstration and evaluation, the platform explicitly distinguishes **active prototype mock integration adapters** from **live production government endpoints requiring official authorization/MoUs**.

---

## 2. Official Government System Boundary Matrix

| System Name | System Description | Integration Status | Required Authorization / MoU |
|---|---|---|---|
| **e-Courts System** | National e-Courts Portal & Case Status Database | `MOCK / DEMO ACTIVE` | `OFFICIAL_AUTHORIZATION_REQUIRED` (Department of Justice / e-Committees) |
| **ICJS** | Inter-operable Criminal Justice System (MHA) | `MOCK / DEMO ACTIVE` | `OFFICIAL_AUTHORIZATION_REQUIRED` (Ministry of Home Affairs / NCRB) |
| **e-Prisons System** | National Prisons Information Portal | `MOCK / DEMO ACTIVE` | `OFFICIAL_AUTHORIZATION_REQUIRED` (State Prison Headquarters / MHA) |
| **NALSA / SLSA Portal** | Legal Services Authorities Portal | `MOCK / DEMO ACTIVE` | `OFFICIAL_AUTHORIZATION_REQUIRED` (NALSA / TNSLSA Authority) |
| **Bhashini AI Gateway** | National Language Translation Mission | `CONFIGURED (DEMO)` | Production API Key Configuration Required |
| **Local Legal Corpus** | BNSS 2023 / BNS 2023 / BSA 2023 Statutory Texts | `VERIFIED & LOADED` | Production Ready (1,060 Provisions Loaded) |

---

## 3. Integration Provider Abstraction Architecture

In the codebase, third-party integrations inherit from clean interface abstractions (`govMock.ts`, `translationService.ts`, `multiChannelNotificationService.ts`):

```typescript
// Example Government Provider Interface
export interface IGovernmentCourtProvider {
  getCaseStatus(cnrNumber: string): Promise<CourtCaseRecord>;
  fetchHearingCalendar(courtId: string): Promise<HearingSchedule[]>;
}

// Mock Implementation for Prototype Demonstration
export class MockECourtsProvider implements IGovernmentCourtProvider {
  // Returns deterministic demo data clearly badged as MOCK
}
```

When official government credentials or API tokens are provided, switching from `MOCK` to `LIVE` requires only updating environment variable flags without altering application business logic.

---

## 4. UI Transparency Standards

Every institutional dashboard and administrative screen displays high-visibility status badges indicating the active integration mode:

> **System Status Panel:**  
> `e-Courts API: MOCK (OFFICIAL AUTHORIZATION REQUIRED)`  
> `ICJS Integration: MOCK (OFFICIAL AUTHORIZATION REQUIRED)`  
> `e-Prisons System: MOCK (OFFICIAL AUTHORIZATION REQUIRED)`  
> `Telephony Gateways: MOCK_SMS_GATEWAY / MOCK_WHATSAPP_GATEWAY`

This guarantees complete transparency during government demonstrations and pilot evaluations.
