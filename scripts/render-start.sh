#!/bin/sh
set -e

echo "[URIMAI KAVALAN DEPLOYMENT] Starting production initialization..."

# 1. Generate Prisma Client
npx prisma generate --schema=prisma/schema.prisma

# 2. Push schema to Render PostgreSQL database (production-safe, non-destructive)
if [ -n "$DATABASE_URL" ]; then
  echo "[URIMAI KAVALAN DEPLOYMENT] Pushing Prisma schema to target PostgreSQL database..."
  npx prisma db push --schema=prisma/schema.prisma --skip-generate
fi

# 3. Seed synthetic demo records & legal rules
if [ "$SEED_DATABASE" = "true" ] || [ -n "$DATABASE_URL" ]; then
  echo "[URIMAI KAVALAN DEPLOYMENT] Seeding synthetic demonstration data & gazette rules..."
  npx tsx prisma/seed.ts || echo "[URIMAI KAVALAN DEPLOYMENT] Database already seeded."
fi

# 4. Start Production Express API & Static Web Server
echo "[URIMAI KAVALAN DEPLOYMENT] Launching HTTP Server on port ${PORT:-3001}..."
exec node apps/api/dist/index.js
