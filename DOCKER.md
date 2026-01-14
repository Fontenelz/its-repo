# Docker Setup

Este projeto usa Docker para facilitar o desenvolvimento e deploy. O monorepo está configurado com containers separados para backend e frontend.

## Estrutura

- **Backend**: Express API na porta 3001
- **Frontend**: Next.js na porta 3000
- **PostgreSQL**: Banco de dados na porta 5432

## Desenvolvimento

### Iniciar todos os serviços

```bash
docker-compose -f docker-compose.dev.yml up
```

Ou em background:

```bash
docker-compose -f docker-compose.dev.yml up -d
```

### Parar os serviços

```bash
docker-compose -f docker-compose.dev.yml down
```

### Ver logs

```bash
# Todos os serviços
docker-compose -f docker-compose.dev.yml logs -f

# Apenas backend
docker-compose -f docker-compose.dev.yml logs -f backend

# Apenas frontend
docker-compose -f docker-compose.dev.yml logs -f frontend
```

### Rebuild após mudanças

```bash
docker-compose -f docker-compose.dev.yml up --build
```

## Produção

### Build e iniciar

```bash
docker-compose up --build
```

### Parar

```bash
docker-compose down
```

## Serviços Disponíveis

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **PostgreSQL**: localhost:5432
- **Prisma Studio** (dev): http://localhost:5555

## Variáveis de Ambiente

### Backend

Crie `packages/backend/.env`:

```env
DATABASE_URL=postgresql://its:its_password@postgres:5432/its?schema=public
PORT=3001
JWT_SECRET=your-secret-here
NEXTAUTH_SECRET=your-secret-here
APP_URL=http://localhost:3000
FRONTEND_URL=http://localhost:3000
UPLOAD_PATH=./public/assets/uploads
```

### Frontend

Crie `packages/frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXTAUTH_SECRET=your-secret-here
NEXTAUTH_URL=http://localhost:3000
```

## Comandos Úteis

### Executar comandos dentro dos containers

```bash
# Backend
docker-compose -f docker-compose.dev.yml exec backend sh

# Frontend
docker-compose -f docker-compose.dev.yml exec frontend sh

# PostgreSQL
docker-compose -f docker-compose.dev.yml exec postgres psql -U its -d its
```

### Prisma Migrations

```bash
# Executar migrations no backend
docker-compose -f docker-compose.dev.yml exec backend npm run db:migrate

# Gerar Prisma Client
docker-compose -f docker-compose.dev.yml exec backend npm run db:generate
```

### Limpar volumes e containers

```bash
# Parar e remover containers, volumes e networks
docker-compose -f docker-compose.dev.yml down -v

# Remover imagens também
docker-compose -f docker-compose.dev.yml down -v --rmi all
```

## Troubleshooting

### Porta já em uso

Se as portas 3000, 3001 ou 5432 já estiverem em uso, você pode:

1. Parar os serviços locais que estão usando essas portas
2. Modificar as portas no `docker-compose.yml`:

```yaml
ports:
  - "3002:3000"  # Frontend na porta 3002
  - "3003:3001"  # Backend na porta 3003
```

### Problemas com node_modules

Se houver problemas com dependências:

```bash
# Rebuild completo
docker-compose -f docker-compose.dev.yml down -v
docker-compose -f docker-compose.dev.yml build --no-cache
docker-compose -f docker-compose.dev.yml up
```

### Banco de dados não conecta

Verifique se o PostgreSQL está rodando:

```bash
docker-compose -f docker-compose.dev.yml ps postgres
```

Verifique os logs:

```bash
docker-compose -f docker-compose.dev.yml logs postgres
```

