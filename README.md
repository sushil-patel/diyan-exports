# Diyan Exports

Marketing and enquiry platform for **Diyan Exports**, a merchant exporter of agricultural commodities (spices, oil seeds, powdered spices, herbs, pulses, grains, feeds, and cotton yarn) based in Mehsana, Gujarat, India.

## Tech Stack

| Layer | Stack | Purpose |
|-------|-------|---------|
| `backend/` | Java 21, Spring Boot 3.5, Spring Web, Spring Data JPA, Spring Security (HTTP Basic), Spring Actuator, SQLite, Lombok, Maven | REST API for product catalog, company info, enquiry intake, and admin enquiry review |
| `frontend/` | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, lucide-react, SheetJS (`xlsx`) | Public website plus `/admin` portal for viewing and exporting enquiries (CSV & XLSX) |

## Features

- Dynamic category and product catalog served from SQLite via the Spring Boot API (`products/[categorySlug]/[productSlug]`).
- Company information and interactive certification showcase.
- Enquiry intake form with client- and server-side validation, backed by a Next.js server-side API route (`/api/enquiries`) that proxies submissions cleanly to the backend without browser CORS issues.
- Admin portal (`/admin` and `/admin/enquiries`) protected by manual credential login against Spring Security (`ROLE_ADMIN` for `/admin/**`) with BCrypt password encoding, search filtering, and CSV/XLSX export.
- Single unified `application.properties` using SQLite (`diyan_exports.db`) as the default database for all environments.
- Light and dark theming driven by CSS design tokens in `frontend/src/app/globals.css`.

## Repository Layout

```text
.
├── backend/
│   ├── src/main/java/com/diyan/exports/
│   │   ├── audit/           JPA auditing support (SecurityAuditorAware)
│   │   ├── config/          Security and CORS configuration
│   │   ├── controller/      REST controllers (Public, Enquiry, Admin)
│   │   ├── dto/             Validated request DTOs
│   │   ├── exception/       Global exception handler
│   │   ├── model/           JPA entities and JSON attribute converters
│   │   ├── repositories/    Spring Data JPA repositories
│   │   └── service/         Business logic (products, enquiries, notifications)
│   ├── src/main/resources/
│   │   ├── application.properties   Unified SQLite & security configuration
│   │   ├── data.sql                 Idempotent SQLite seed data
│   │   └── static/images/           Product images served by the backend
│   ├── Dockerfile
│   ├── .env.example
│   └── pom.xml
└── frontend/
    ├── src/app/             App Router pages, /admin portal, and /api proxy routes
    ├── src/components/      Shared UI (Navbar, Footer, Certifications, AdminEnquiriesClient)
    ├── src/lib/             Server-side API client & CSV/XLSX export helpers
    ├── .env.example
    └── package.json
```

## Prerequisites

- **Java 21** and the bundled Maven wrapper (`backend/mvnw` / `backend/mvnw.cmd`)
- **Node.js 20+** and npm

## Environment Setup

`.env` and `.env.local` files are git-ignored and must **never** be committed. Copy the `.env.example` templates and fill in your credentials:

1. **Backend (`backend/.env`):**
   ```bash
   cp backend/.env.example backend/.env
   ```
   Configure `ADMIN_USERNAME` and `ADMIN_PASSWORD` (required, no defaults).

2. **Frontend (`frontend/.env.local`):**
   ```bash
   cp frontend/.env.example frontend/.env.local
   ```
   Configure `BACKEND_URL` (e.g. `http://localhost:8080`).

## Running Locally

### 1. Run the Backend (`http://localhost:8080`)

```bash
cd backend
./mvnw spring-boot:run        # macOS / Linux
mvnw.cmd spring-boot:run      # Windows (PowerShell / CMD)
```

SQLite automatically creates and seeds `diyan_exports.db` on startup.

Useful endpoints:

| Method | Path | Access | Description |
|--------|------|--------|-------------|
| GET | `/actuator/health` | Public | Application health check |
| GET | `/api/categories` | Public | List product categories |
| GET | `/api/categories/{slug}` | Public | List products in a category |
| GET | `/api/products/{slug}` | Public | Get product details |
| GET | `/api/company-info` | Public | Get company information |
| POST | `/api/enquiries` | Public | Submit an enquiry |
| GET | `/admin/enquiries` | `ROLE_ADMIN` | List submitted enquiries |

### 2. Run the Frontend (`http://localhost:3000`)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` (or `http://localhost:3000/admin` for the admin dashboard).

## Verification

```bash
# Backend tests (runs with in-memory SQLite via 'test' profile)
cd backend && ./mvnw test

# Frontend lint & production build
cd frontend && npm run lint && npm run build
```

## Deployment (Free Tier)

- **Backend (`backend/`):** Deploy using the included `backend/Dockerfile` on a container host (e.g. Render, Koyeb, or Railway) with `ADMIN_USERNAME` and `ADMIN_PASSWORD` environment variables configured.
- **Frontend (`frontend/`):** Deploy to Vercel with root directory `frontend` and `BACKEND_URL` set to your deployed backend URL.
