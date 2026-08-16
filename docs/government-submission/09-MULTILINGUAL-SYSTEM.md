# URIMAI KAVALAN (உரிமை காவலன்) — Multilingual Architecture

## 1. Multilingual Vision & Need

India is a linguistically diverse nation with 22 constitutionally recognized languages. In legal aid and undertrial support, language barriers frequently prevent families from exercising their fundamental legal rights.

URIMAI KAVALAN incorporates an enterprise **internationalization (i18n) architecture** supporting **10 Indian languages**:

```
+-----------------------------------------------------------------------------------+
|                        10 SUPPORTED INDIAN LANGUAGES                              |
+-----------------------------------------------------------------------------------+
| 1. English (en)      2. Tamil (ta - தமிழ்)      3. Hindi (hi - हिन्दी)              |
| 4. Telugu (te)       5. Kannada (kn)             6. Malayalam (ml)                |
| 7. Bengali (bn)      8. Marathi (mr)             9. Gujarati (gu)                 |
| 10. Punjabi (pa)                                                                  |
+-----------------------------------------------------------------------------------+
```

---

## 2. Technical Architecture

### 1. Centralized Translation Dictionary System
Translations are managed centrally under `apps/web/src/i18n/locales/`:
- `en.ts` (English primary dictionary)
- `ta.ts` (Tamil verified legal translation dictionary)
- `hi.ts` (Hindi verified legal translation dictionary)
- `index.ts` (Central 10-language dictionary registry and key lookup fallback)

### 2. Global Context & Persistence
- `LanguageContext.tsx` provides `language`, `setLanguage`, and `t(key, params)` translation helpers.
- User language selection is persisted across browser sessions in `localStorage` under key `urimai_kaavalan_language`.
- HTML root element `lang` attribute updates dynamically upon language selection for proper accessibility and screen-reader rendering.

### 3. Accessible UI Dropdown Selector
- `LanguageSelector.tsx` component is embedded globally in the top header (desktop and mobile drawers).
- Allows instant one-click switching between languages without page reloads.

---

## 3. Scope of Multilingual Impact Across UI

Changing the selected language dynamically affects:
- Top navigation bar & footer links
- Institutional dashboards (Family, DLSA, Advocate, PLV, Admin)
- Case lookup forms, field labels, and buttons
- Bail eligibility screening factors & recommended actions
- Voice AI spoken prompts & responses
- Document OCR summary descriptions
- Case hearing alerts & notifications
- Auxiliary support guides (Surety Navigator, UTMC Export, Offline Intake)

---

## 4. Backend Translation Service Abstraction

Backend translation workflows are handled via `translationService.ts`:
- **Same Language Passthrough:** Identical source and target language requests return immediately.
- **Verified Legal Dictionary:** Matches exact statutory and procedural phrases (e.g. *"Your case has been referred to a DLSA panel lawyer."* ↔ *"உங்கள் வழக்கு DLSA குழு வழக்கறிஞரிடம் பரிந்துரைக்கப்பட்டுள்ளது."*).
- **Static Fallback System:** Guarantees reliable operation without relying on unconfigured external APIs.
- **Bhashini / AI4Bharat Hook:** Pre-configured for direct connection to live Government Bhashini translation endpoints upon deployment.
