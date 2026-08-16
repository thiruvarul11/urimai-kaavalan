# URIMAI KAVALAN (உரிமை காவலன்) — Prototype Limitations & Government Authorization Requirements

**Document Code:** `GOV-DOC-14-LIMITATIONS`  
**Classification:** PILOT PROTOTYPE BOUNDARIES

---

## 1. Prototype Limitations

1. **Demonstration Gateways:** SMS, WhatsApp, and IVR gateways operate as mock loggers (`MOCK_GATEWAY`).
2. **Local Speech & OCR:** Voice ASR/TTS uses browser APIs; OCR uses local pattern matchers. Production deployment requires Bhashini and official Cloud OCR API credentials.
3. **Research ML Status:** Bail risk model (`model-bnss-479-rf-demo`) is classified as `EXPERIMENTAL_DEMO_ONLY — SYNTHETIC DATA ONLY`.
4. **Judicial Authority Boundary:** AI does NOT make court decisions or issue judicial orders.

---

## 2. Mandatory Government Authorization Requirements

To transition from pilot prototype to live state/national deployment:
- **MoU & Data Protection Agreement:** Department of Justice / State Legal Services Authority agreement.
- **API Access Credentials:** ICJS, e-Courts, and e-Prisons official API keys.
- **Telecom Gateways:** Approved CDAC / NIC SMS and WhatsApp Business API credentials.
- **STQC / CERT-In Security Certification:** Third-party cybersecurity audit.
