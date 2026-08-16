# URIMAI KAVALAN (உரிமை காவலன்) — Future Roadmap & Scalability Scope

## 1. Multi-Phase Enhancement Roadmap

URIMAI KAVALAN is architected for long-term expansion across state and national legal aid ecosystems.

```
PHASE 11 (Completed) -------> PHASE 12 (Current) -------> PHASE 13 (Future) -------> PHASE 14 (Future)
Original PRD Audit &         Government Presentation     Live Government Integrations  National NALSA Rollout
Feature Completion           & Pilot Submission          & ML Model Fine-Tuning        & Mobile Apps
```

---

## 2. Future Technical Modules

### 1. Machine Learning Bail Outcome Prediction Model
- **Concept:** Train explainable gradient boosting models on historical judicial bail orders to estimate bail grant probability trends per district and section.
- **Governance Boundary:** Predictions will remain strictly advisory for advocates and DLSA officers (`REVIEW REQUIRED`), never replacing judicial discretion.

### 2. Case-Duration Anomaly Detection Model
- **Concept:** ML time-series model identifying cases experiencing abnormal procedural delay relative to district averages, automatically flagging them for Undertrial Review Committee (UTMC) intervention.

### 3. Native iOS & Android Mobile Applications
- Develop native React Native mobile apps for Paralegal Volunteers (PLVs) working in rural areas and prison intake desks with offline SQLite storage.

### 4. Integration with NALSA National Legal Aid Portal
- Seamless bi-directional synchronization with NALSA's national portal to track free legal representation requests across all 36 States and Union Territories.

### 5. Automated Legal Petition Generator Expansion
- Expand RAG petition drafting capabilities to generate standardized habeas corpus petitions, interim bail petitions, and bail bond Form 45 BNSS documents.

---

## 3. Scalability & Cloud Architecture Vision

- **Multi-Region PostgreSQL Deployment:** Migration from local SQLite to high-availability PostgreSQL with read-replicas across Indian cloud regions (MeitY empaneled cloud service providers).
- **Kubernetes Auto-Scaling:** Container orchestration for microservices managing peak traffic during court working hours.
