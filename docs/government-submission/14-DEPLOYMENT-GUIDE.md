# URIMAI KAVALAN (உரிமை காவலன்) — Production Deployment Guide

## 1. Environment Requirements

- **Operating System:** Ubuntu 22.04 LTS / Debian 12 / Windows Server 2022
- **Runtime:** Node.js v18.0.0+ & npm v9.0.0+
- **Database Engine:** SQLite (Local Dev/Demo) / PostgreSQL 15+ (Production)
- **Container Engine:** Docker Engine v24.0+ & Docker Compose v2.20+

---

## 2. Step-by-Step Local & Staging Deployment

### Step 1: Clone Workspace & Install Dependencies
```powershell
cd "d:\urimai kaavalan"
npm install
```

### Step 2: Configure Environment Variables (`.env`)
Create a `.env` file in the root directory:
```env
PORT=3001
NODE_ENV=production
APP_ENV=production
DATABASE_URL="file:./dev.db"
JWT_SECRET=urimai-kaavalan-production-jwt-secret-min-32-chars-2026!
JWT_EXPIRES_IN=8h
CORS_ORIGIN=*
ECOURTS_API_MODE=MOCK
ICJS_API_MODE=MOCK
EPRISONS_API_MODE=MOCK
BHASHINI_API_MODE=CONFIGURED
SMS_GATEWAY_MODE=MOCK
WHATSAPP_GATEWAY_MODE=MOCK
```

### Step 3: Run Database Migrations & Seed Legal Corpus
```powershell
npm run prisma:generate
npm run prisma:push
npm run prisma:seed
```

### Step 4: Execute Production Build
```powershell
npm run build
```

### Step 5: Start Application Services
```powershell
# Start API Backend (Port 3001)
npm run start --workspace=apps/api

# Serve Web Frontend static dist (Port 3000)
npm run preview --workspace=apps/web
```

---

## 3. Docker Container Deployment

### Docker Compose Configuration Verification
```powershell
docker compose config
```

### Build & Launch Containers
```powershell
docker compose build
docker compose up -d
```

### Inspect Container Health & Status
```powershell
docker compose ps
docker compose logs -f api
```

---

## 4. Post-Deployment Verification Commands

```powershell
# 1. Check API Health Endpoint
curl http://localhost:3001/api/health

# 2. Run TypeScript Typecheck
npx tsc --noEmit

# 3. Run Automated Unit Test Suite
npm run test

# 4. Run Phase 11 Automated Integration Verification
npx tsx scripts/verify_phase11.ts
```
