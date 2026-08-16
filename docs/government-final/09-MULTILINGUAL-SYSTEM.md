# URIMAI KAVALAN (உரிமை காவலன்) — Multilingual System Architecture

**Document Code:** `GOV-DOC-09-MULTILINGUAL`  
**Coverage:** 10 Constitutionally Recognized Indian Languages

---

## 1. Supported Languages & Native Dictionaries

The centralized i18n system in `apps/web/src/i18n` registers 10 full native localized dictionaries:

1. `en` — English
2. `ta` — தமிழ் (Tamil)
3. `hi` — हिन्दी (Hindi)
4. `te` — తెలుగు (Telugu)
5. `kn` — ಕನ್ನಡ (Kannada)
6. `ml` — മലയാളം (Malayalam)
7. `bn` — বাংলা (Bengali)
8. `mr` — मराठी (Marathi)
9. `gu` — ગુજરાતી (Gujarati)
10. `pa` — ਪੰਜਾਬੀ (Punjabi)

---

## 2. Dynamic Switching & State Persistence

- **State Persistence:** Saved via `localStorage` key `urimai_kaavalan_language`.
- **HTML Document Sync:** Updates `document.documentElement.lang` dynamically to support screen readers and browser accessibility tooling.
- **Persistence Across Navigation:** Preserved across page refreshes, route changes, authentication logins, and dashboard switches.
