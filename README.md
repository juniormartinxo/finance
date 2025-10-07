# Finance Management System

Sistema de gestão financeira com API Fastify e Dashboard React.

## 🏗️ Estrutura do Projeto

```
finance/
├── api/                    # API Fastify + TypeScript
├── dashboard/              # Dashboard React + TanStack
├── packages/
│   └── db/                # Prisma + PostgreSQL
└── docker-compose.yml     # PostgreSQL local
```

## 🚀 Setup

### 1. Instalar dependências

```bash
pnpm install
```

### 2. Iniciar PostgreSQL

```bash
docker compose up -d
```

### 3. Configurar banco de dados

```bash
cd packages/db

# Criar/atualizar schema
pnpm db:push

# Popular banco com dados de exemplo
pnpm db:seed

# Abrir Prisma Studio (opcional)
pnpm db:studio
```

### 4. Iniciar API

```bash
cd api
pnpm dev
```

API disponível em: `http://localhost:3000`

### 5. Iniciar Dashboard

```bash
cd dashboard
pnpm dev
```

Dashboard disponível em: `http://localhost:5173`

## 📊 Database Schema

### Tables (English naming)

- **companies** - Empresas cadastradas
  - `id`, `name`, `tax_id` (CNPJ)

- **categories** - Categorias de transações
  - `id`, `name`, `type`, `color`

- **transactions** - Transações financeiras
  - `id`, `description`, `amount`, `type`, `due_date`
  - `company_id`, `category_id`
  - `current_installment`, `total_installments` (parcelas)
  - `paid`, `payment_date`

### Transaction Types

- `RECURRING` - Recorrente (mensal)
- `INSTALLMENT` - Parcelado
- `ONE_TIME` - Avulso (único)

## 🔌 API Endpoints

### Health & Info
- `GET /health` - Status da API e conexão com banco

### Data Endpoints
- `GET /companies` - Listar empresas
- `GET /transactions` - Listar transações
- `GET /categories` - Listar categorias

## 🗄️ Database Commands

```bash
# Gerar Prisma Client
pnpm db:generate

# Push schema (dev)
pnpm db:push

# Criar migration (prod)
pnpm db:migrate

# Popular banco
pnpm db:seed

# Abrir Prisma Studio
pnpm db:studio
```

## 🐳 Docker Commands

```bash
# Iniciar PostgreSQL
docker compose up -d

# Ver logs
docker compose logs -f postgres

# Parar
docker compose down

# Limpar volumes (⚠️ apaga dados)
docker compose down -v
```

## 🔐 Environment Variables

### packages/db/.env
```env
DATABASE_URL="postgresql://finance_user:finance_password@localhost:5432/finance_db?schema=public"
```

### api/.env
```env
DATABASE_URL="postgresql://finance_user:finance_password@localhost:5432/finance_db?schema=public"
PORT=3000
NODE_ENV=development
```

## 📦 Workspace Packages

- `@finance/db` - Prisma client compartilhado
- `api` - API Fastify
- `dashboard` - Dashboard React

## 🛠️ Tech Stack

- **Database**: PostgreSQL 16
- **ORM**: Prisma 6
- **API**: Fastify 5 + TypeScript
- **Frontend**: React 19 + TanStack Router/Table
- **Styling**: Tailwind CSS 4
- **Package Manager**: pnpm (workspaces)
