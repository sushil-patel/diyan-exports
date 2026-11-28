# Diyan Exports

Marketing and enquiry platform for **Diyan Exports**, a merchant exporter of agricultural commodities (spices, oil seeds, powdered spices, herbs, pulses, grains, feeds, cotton yarn) based in Mehsana, Gujarat, India.

## Tech Stack

| Layer | Stack |
|-------|-------|
| Backend | Java 21, Spring Boot 3.5, Spring Web, Spring Data JPA, Spring Security (HTTP Basic), Spring Actuator, PostgreSQL, Flyway, Lombok, Maven |
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, lucide-react, SheetJS (`xlsx`) |

## Repository Layout

```
.
├── backend/   Spring Boot REST API + Flyway migrations + Dockerfile
└── frontend/  Next.js App Router + /api proxy routes + admin portal
```

## Environment Setup

`.env` and `.env.*` files are git-ignored — never commit them. Copy `.env.example` and fill in real values.

### Backend (`backend/.env`)

Create `backend/.env` (no defaults for `DB_PASSWORD`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`):
```properties
DB_URL=jdbc:postgresql://localhost:5432/diyan_exports
DB_USERNAME=postgres
DB_PASSWORD=your_postgres_password
ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=your_admin_password
# Optional
PORT=8080
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

### Frontend (`frontend/.env.local`)

```bash
cp frontend/.env.example frontend/.env.local
```
```properties
# Backend API URL — server-side only, never exposed to the browser
BACKEND_URL=http://localhost:8080
```

## Running Locally

1. Create databases:
```sql
CREATE DATABASE diyan_exports;
CREATE DATABASE diyan_exports_test;
```

2. Backend (`http://localhost:8080`):
```bash
cd backend
./mvnw spring-boot:run      # macOS / Linux
.\mvnw.cmd spring-boot:run  # Windows
```

3. Frontend (`http://localhost:3000`):
```bash
cd frontend
npm install
npm run dev
```

## Verification

```bash
# Backend tests
cd backend && ./mvnw test

# Frontend lint + production build
cd frontend && npm run lint && npm run build
```

## Deployment (Free Tier)

- **Backend:** Deploy `backend/` via its `Dockerfile` on a container host (Render, Koyeb, or Railway) connected to a managed PostgreSQL (Neon, Supabase, or Render/Railway Postgres). Set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `CORS_ALLOWED_ORIGINS` (your Vercel frontend URL).
- **Frontend:** Deploy `frontend/` to Vercel with root directory `frontend`. Set `BACKEND_URL` to your deployed backend URL. Builds run on every push to the connected branch.
