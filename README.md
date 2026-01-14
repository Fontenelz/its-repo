# ITS - Turborepo

Monorepo usando Turborepo contendo o frontend (Next.js) e backend (Express) separados para o sistema ITS (Interactive TouchScreen).

## 🚀 Quick Start

### Opção 1: Docker (Recomendado)

```bash
# 1. Configure as variáveis de ambiente
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local

# 2. Edite os arquivos .env com suas configurações

# 3. Inicie todos os serviços
docker-compose -f docker-compose.dev.yml up
```

Acesse:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- Prisma Studio: http://localhost:5555

### Opção 2: Desenvolvimento Local

```bash
# 1. Instale as dependências
npm install

# 2. Configure o banco de dados PostgreSQL
# Certifique-se de ter PostgreSQL rodando localmente

# 3. Configure as variáveis de ambiente
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local

# 4. Gere o Prisma Client
npm run db:generate

# 5. Execute as migrations
npm run db:migrate

# 6. Inicie o backend e frontend
npm run dev
```

## 📁 Estrutura do Projeto

```
.
├── apps/
│   ├── api/                  # API Express com Prisma
│   │   ├── src/
│   │   │   ├── routes/       # Rotas da API
│   │   │   ├── middleware/  # Middlewares (auth, etc)
│   │   │   └── lib/         # Bibliotecas (Prisma, etc)
│   │   ├── prisma/          # Schema e migrations do Prisma
│   │   └── Dockerfile       # Docker para produção
│   │
│   └── web/                 # Next.js Frontend
│       ├── app/             # App Router do Next.js
│       ├── components/      # Componentes React
│       ├── lib/             # Utilitários e API client
│       └── Dockerfile       # Docker para produção
│
├── packages/                # Pacotes compartilhados
│   ├── ui/                  # Componentes UI compartilhados
│   ├── eslint-config/       # Configuração ESLint
│   └── typescript-config/   # Configuração TypeScript
│
├── docker-compose.yml       # Docker Compose para produção
├── docker-compose.dev.yml   # Docker Compose para desenvolvimento
├── turbo.json               # Configuração do Turborepo
└── package.json            # Workspace root
```

## ⚙️ Configuração

### Variáveis de Ambiente - API (Backend)

Crie `apps/api/.env`:

```env
# Banco de Dados
DATABASE_URL=postgresql://user:password@localhost:5432/its?schema=public

# Servidor
PORT=3001
NODE_ENV=development

# Autenticação
JWT_SECRET=your-secret-key-here
NEXTAUTH_SECRET=your-secret-key-here

# URLs
APP_URL=http://localhost:3000
FRONTEND_URL=http://localhost:3000

# Uploads
UPLOAD_PATH=./public/assets/uploads
```

### Variáveis de Ambiente - Web (Frontend)

Crie `apps/web/.env.local`:

```env
# API Backend
NEXT_PUBLIC_API_URL=http://localhost:3001

# NextAuth
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000
```

> **Nota**: Use o mesmo `NEXTAUTH_SECRET` no backend e frontend.

## 🛠️ Desenvolvimento

### Rodar tudo junto

```bash
npm run dev
```

Isso inicia:
- API (Backend) na porta 3001
- Web (Frontend) na porta 3000

### Rodar separadamente

```bash
# API apenas
turbo dev --filter=api

# Web apenas
turbo dev --filter=web
```

### Comandos úteis

```bash
# Prisma
npm run db:generate    # Gerar Prisma Client
npm run db:migrate     # Executar migrations
npm run db:push        # Push schema (dev)
npm run db:studio      # Abrir Prisma Studio
npm run db:seed        # Popular banco com dados iniciais

# Build
npm run build          # Build de todos os pacotes
turbo build --filter=api   # Build apenas da API
turbo build --filter=web   # Build apenas do Web

# Lint
npm run lint           # Lint de todos os pacotes
turbo lint --filter=api    # Lint apenas da API
turbo lint --filter=web    # Lint apenas do Web

# Type checking
npm run check-types    # Verificar tipos de todos os pacotes
```

## 🐳 Docker

### Desenvolvimento

```bash
# Iniciar todos os serviços (PostgreSQL, API, Web, Prisma Studio)
docker-compose -f docker-compose.dev.yml up

# Em background
docker-compose -f docker-compose.dev.yml up -d

# Ver logs
docker-compose -f docker-compose.dev.yml logs -f

# Parar
docker-compose -f docker-compose.dev.yml down
```

### Produção

```bash
# Build e iniciar
docker-compose up --build

# Parar
docker-compose down
```

> 📖 Veja [DOCKER.md](./DOCKER.md) para documentação completa do Docker.

## 📡 API Endpoints

O backend expõe uma API REST em `http://localhost:3001`:

### Autenticação
- `POST /api/auth/login` - Login de usuário
- `GET /api/auth/me` - Informações do usuário autenticado

### Configurações
- `GET /api/config/usuarios` - Listar usuários
- `POST /api/config/usuarios` - Criar usuário
- `GET /api/config/perfis` - Listar perfis
- `GET /api/config/permissoes` - Listar permissões
- `GET /api/config/pracas` - Listar praças
- `GET /api/config/modelos` - Listar modelos
- `GET /api/config/cidades` - Listar cidades
- `GET /api/config/bases` - Listar bases
- `GET /api/config/programas` - Listar programas
- `GET /api/config/menus` - Listar menus
- `GET /api/config/estados` - Listar estados

### Telas
- `GET /api/tela` - Tela ativa (pública)
- `GET /api/tela/preview` - Tela preview (pública)
- `GET /api/tela/list` - Listar todas as telas (autenticado)
- `POST /api/tela` - Criar tela
- `PUT /api/tela/:id` - Atualizar tela
- `DELETE /api/tela/:id` - Deletar tela
- `POST /api/tela/:id/ativar` - Ativar tela
- `GET /api/tela/:id/modelos` - Listar modelos de uma tela

### Outros
- `POST /api/social/save` - Salvar mensagens sociais
- `POST /api/midias` - Listar mídias
- `GET /api/modelos/disponiveis` - Modelos disponíveis

## 🗄️ Banco de Dados

O Prisma está configurado apenas no backend (`apps/api/prisma/`).

### Comandos Prisma

```bash
# Gerar Prisma Client (necessário após mudanças no schema)
npm run db:generate

# Criar nova migration
npm run db:migrate

# Push schema diretamente (apenas desenvolvimento)
npm run db:push

# Abrir Prisma Studio (GUI para o banco)
npm run db:studio

# Popular banco com dados iniciais
npm run db:seed
```

### Schema

O schema do Prisma está em `apps/api/prisma/schema.prisma`.

## 🏗️ Build para Produção

### Build Local

```bash
# Build de todos os pacotes
npm run build

# Build individual
turbo build --filter=api
turbo build --filter=web
```

### Build com Docker

```bash
# Build e iniciar em produção
docker-compose up --build
```

## 📦 Scripts Disponíveis

### Root (Turborepo)
- `npm run dev` - Roda API e Web simultaneamente
- `npm run build` - Build de todos os pacotes
- `npm run lint` - Lint de todos os pacotes
- `npm run check-types` - Verificar tipos
- `npm run db:generate` - Gera Prisma Client
- `npm run db:migrate` - Executa migrations
- `npm run db:push` - Push schema (dev)
- `npm run db:studio` - Abre Prisma Studio
- `npm run db:seed` - Popula banco com dados iniciais

### API (Backend)
- `turbo dev --filter=api` - Servidor de desenvolvimento
- `turbo build --filter=api` - Build para produção
- `turbo start --filter=api` - Servidor de produção

### Web (Frontend)
- `turbo dev --filter=web` - Servidor de desenvolvimento
- `turbo build --filter=web` - Build para produção
- `turbo start --filter=web` - Servidor de produção

## 🔧 Troubleshooting

### Erro: "Cannot find module '@prisma/client'"

```bash
# Gere o Prisma Client
npm run db:generate
```

### Erro: "Port already in use"

Se as portas 3000, 3001 ou 5432 estiverem em uso:

1. Pare os serviços que estão usando essas portas
2. Ou modifique as portas nos arquivos de configuração

### Erro de conexão com banco de dados

1. Verifique se o PostgreSQL está rodando
2. Verifique a `DATABASE_URL` no `.env` da API
3. Teste a conexão:
   ```bash
   psql -U its -d its -h localhost
   ```

### Erro: "Module not found" no frontend

```bash
# Reinstale as dependências
rm -rf node_modules apps/*/node_modules packages/*/node_modules
npm install
```

### Problemas com Docker

```bash
# Rebuild completo
docker-compose -f docker-compose.dev.yml down -v
docker-compose -f docker-compose.dev.yml build --no-cache
docker-compose -f docker-compose.dev.yml up
```

## 📚 Tecnologias

### Backend (API)
- **Node.js** 18+
- **Express** - Framework web
- **Prisma** - ORM para PostgreSQL
- **TypeScript** - Tipagem estática
- **JWT** - Autenticação

### Frontend (Web)
- **Next.js** 14 - Framework React
- **React** 18 - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **NextAuth** - Autenticação
- **Radix UI** - Componentes acessíveis

### Infraestrutura
- **PostgreSQL** - Banco de dados
- **Docker** - Containerização
- **Turborepo** - Gerenciamento de monorepo

## 🔐 Autenticação

O sistema usa JWT para autenticação. O token é gerado no backend e usado no frontend via NextAuth.

### Fluxo de Autenticação

1. Usuário faz login no frontend
2. Frontend envia credenciais para `/api/auth/login`
3. Backend valida e retorna JWT token
4. Frontend armazena token e usa em requisições subsequentes
5. Backend valida token em rotas protegidas

## 📝 Próximos Passos

1. Configure as variáveis de ambiente
2. Execute as migrations do banco
3. Popule o banco com dados iniciais (se necessário)
4. Inicie o desenvolvimento

---

**Desenvolvido com ❤️ pelo time ITS**
