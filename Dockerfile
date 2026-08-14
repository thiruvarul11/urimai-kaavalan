# Stage 1: Build Monorepo
FROM node:20-alpine AS builder
WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/api/package*.json ./apps/api/
COPY apps/web/package*.json ./apps/web/
COPY packages/config/package*.json ./packages/config/
COPY packages/types/package*.json ./packages/types/
COPY packages/ui/package*.json ./packages/ui/
COPY packages/validation/package*.json ./packages/validation/

RUN npm ci

# Copy source files
COPY . .

# Generate Prisma Client and build
RUN npx prisma generate --schema=prisma/schema.prisma
RUN npm run build

# Stage 2: Production API Runner
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV APP_ENV=production
ENV PORT=3001

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/api/dist ./apps/api/dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/legal-corpus ./legal-corpus

EXPOSE 3001

CMD ["node", "apps/api/dist/index.js"]
