# URIMAI KAVALAN (உரிமை காவலன்) — Visual Screenshot & Demonstration Evidence Checklist

## 1. Screenshot Requirements for Government Submission Dossier

This checklist outlines the visual evidence screenshots required for inclusion in formal government pilot submission dossiers, project reports, and presentation slide decks.

| Screenshot ID | Required Visual Element | Screen / Location | Key Features to Capture |
|---|---|---|---|
| `SHOT-01` | **Public Landing Page** | `/` (Header + Hero) | Multilingual header selector, search bar, demo banner |
| `SHOT-02` | **Multilingual Switcher (Tamil)** | `/` (Tamil UI) | UI rendered in Tamil (`தமிழ்`), localized headers |
| `SHOT-03` | **Case Search Results** | `/` (Search Output) | Search by FIR # `FIR-2026-00421`, prisoner summary |
| `SHOT-04` | **Family Portal & Voice AI** | `/family` | Spoken voice AI modal (`VoiceAssistantModal`), citations |
| `SHOT-05` | **Bail Bond Surety Navigator** | `/family` (Surety Guide) | 5-step Form 45 BNSS surety preparation checklist |
| `SHOT-06` | **Explainable Bail Screening** | `/advocate` | `BailEligibilityCard`, 1/3rd BNSS Sec 479 threshold |
| `SHOT-07` | **Advocate Review Signoff** | `/advocate` (Signoff Modal) | Human signoff notes input, immutable audit log toast |
| `SHOT-08` | **PLV Field Desk & OCR** | `/plv` | `DocumentOCRModal` side-by-side verification UI |
| `SHOT-09` | **DLSA Triage Queue** | `/dlsa` | Urgency score badges (`CRITICAL`, `HIGH`), queue filters |
| `SHOT-10` | **UTMC Quarterly Report Export** | `/dlsa` (UTMC Modal) | CSV, JSON, and Printable export options |
| `SHOT-11` | **Stakeholder Auto-Matching** | `/dlsa` (Matching) | Ranked advocate candidates, workload & language scores |
| `SHOT-12` | **Admin Governance & Health** | `/admin` | Integration status badges (`e-Courts: MOCK`), audit trail |
| `SHOT-13` | **Mobile Responsive View (375px)** | `/` (Mobile Viewport) | Responsive mobile drawer, zero horizontal overflow |
| `SHOT-14` | **Docker Readiness & CLI Tests** | Terminal Console | `npx tsc --noEmit` 0 errors, `vitest` 49/49 passed |

---

## 2. Image Asset Quality Standards

- **Format:** PNG / WebP (High Resolution)
- **Minimum Width:** 1920px (Desktop) / 375px (Mobile)
- **Annotations:** Highlight key badges (`AI_DRAFT`, `MOCK`, `VERIFIED_SOURCE`) with high-contrast callout boxes.
