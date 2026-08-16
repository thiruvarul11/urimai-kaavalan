# URIMAI KAVALAN (உரிமை காவலன்) — Pre-Demonstration Technical Checklist

## 1. Environment & Server Pre-Flight Verification

Before conducting any live government demonstration or presentation, execute the following pre-flight verification sequence.

| Pre-Flight Step | Target Command / URL | Expected Output / Status | Pre-Demo Status |
|---|---|---|---|
| **1. TypeScript Compilation** | `npx tsc --noEmit` | `0 errors` | **VERIFIED** |
| **2. Automated Unit Tests** | `npm run test` | `49 / 49 passed` | **VERIFIED** |
| **3. Phase 11 Integration Suite** | `npx tsx scripts/verify_phase11.ts` | `9 / 9 passed` | **VERIFIED** |
| **4. Monorepo Build Check** | `npm run build` | Clean `dist` compilation | **VERIFIED** |
| **5. API Health Check** | `http://localhost:3001/api/health` | `{"success":true,"status":"UP"}` | **VERIFIED** |
| **6. Web Frontend Server** | `http://localhost:3000` | Landing Page loads cleanly | **VERIFIED** |

---

## 2. Portal & Feature Operational Checklist

- [x] **Top Demo Banner:** Verify banner message displays *"DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE"*.
- [x] **Global Language Switcher:** Test switching between English, Tamil, and Hindi. Ensure UI text updates dynamically.
- [x] **Case Lookup Search:** Search demo FIR `FIR-2026-00421`. Verify case summary renders.
- [x] **Family Portal:** Verify custody status timeline, Voice AI modal launcher, and Surety Navigator.
- [x] **Advocate Workspace:** Verify `BailEligibilityCard` displays BNSS Sec 479 calculation and signoff controls.
- [x] **PLV Field Desk:** Verify `DocumentOCRModal` extracts FIR metadata side-by-side.
- [x] **DLSA Workspace:** Verify priority queue filters (`CRITICAL`, `HIGH`) and `UTMCReportExportModal`.
- [x] **Admin Workspace:** Verify `/admin` route displays 11 roles, audit logs, and integration badges (`e-Courts: MOCK`).

---

## 3. Browser & Presentation Hardware Setup

- **Browser Recommendation:** Google Chrome / Microsoft Edge (Latest Version).
- **Display Resolution:** 1920 x 1080 (1080p Full HD) or 16:9 ratio.
- **Audio Output:** Enabled for Voice AI speech synthesis demo.
- **Microphone Input:** Granted browser permission for live voice input test.
- **Console Check:** Open Developer Tools (F12) ➔ Console. Verify 0 unhandled exceptions or 404 errors.
