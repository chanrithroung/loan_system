# Simple Loan System

A full-stack MVP loan management system based on the provided project plan.

## Stack

- Backend: Spring Boot, Spring Security, JWT, JPA
- Frontend: Next.js App Router, TypeScript
- Database: PostgreSQL

## Project Structure

```text
backend/   Spring Boot API
frontend/  Next.js web app
```

## Default Users

The backend seeds these accounts on first run:

- Admin: `admin@loansystem.local` / `Admin@123`
- Loan Officer: `officer@loansystem.local` / `Officer@123`

## Run PostgreSQL

```bash
docker compose up -d postgres
```

## Run Backend

```bash
cd backend
mvn spring-boot:run
```

The API runs on `http://localhost:8080`.

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

The web app runs on `http://localhost:3000`.

## Environment

See:

- `backend/.env.example`
- `frontend/.env.local.example`

## Main Features

- JWT login and role-aware access
- Customer create, update, view, and search
- Loan create, update, approve, reject, and disburse flows
- Repayment schedule generation and payment tracking
- Dashboard summary metrics
