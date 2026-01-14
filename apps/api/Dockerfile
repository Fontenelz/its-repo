# Dockerfile para Backend (Express)
FROM node:18-alpine AS base

# Instalar dependências apenas quando necessário
FROM base AS deps
RUN apk add --no-cache libc6-compat openssl
WORKDIR /app

# Copiar arquivos de dependências do workspace
COPY package.json package-lock.json* ./
COPY apps/api/package.json ./apps/api/

# Instalar dependências do workspace
RUN npm ci

# Rebuild do código fonte apenas quando necessário
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules

# Copiar código do backend
COPY apps/api/package.json ./apps/api/
COPY apps/api/tsconfig.json ./apps/api/
COPY apps/api/prisma ./apps/api/prisma
COPY apps/api/src ./apps/api/src

WORKDIR /app/apps/api

# Gerar Prisma Client
RUN npx prisma generate

# Build da aplicação
RUN npm run build

# Imagem de produção
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3001

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nodejs

# Copiar arquivos necessários
COPY --from=builder /app/apps/api/dist ./dist
COPY --from=builder /app/apps/api/node_modules ./node_modules
COPY --from=builder /app/apps/api/prisma ./prisma
COPY --from=builder /app/apps/api/package.json ./

# Criar diretório para uploads
RUN mkdir -p /app/public/assets/uploads && \
    mkdir -p /app/public/assets/uploads/vinhetas && \
    mkdir -p /app/public/assets/uploads/bases && \
    mkdir -p /app/public/assets/uploads/tempo && \
    mkdir -p /app/public/assets/uploads/programa && \
    chown -R nodejs:nodejs /app

USER nodejs

EXPOSE 3001

CMD ["node", "dist/index.js"]
