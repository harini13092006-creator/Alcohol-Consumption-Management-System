# ACMRS — Alcohol Consumption Management & Reward System

**Government of India · Digital Health Platform**

A secure government-connected platform that tracks alcohol purchases, enforces health-based consumption limits, and rewards responsible drinking. Connects buyers, licensed sellers, and government authorities into one verified ecosystem.

## Project Structure

```
backend/          Django REST API (Python 3.12)
frontend/         React + Vite frontend (Node.js 20)
docs/PRD.md       Full product requirements document
```

## Tech Stack

| Layer     | Technology                                    |
|-----------|-----------------------------------------------|
| Frontend  | React 19, Vite 8, Tailwind CSS, React Router  |
| Backend   | Django 5, Django REST Framework, SimpleJWT    |
| Database  | PostgreSQL                                    |
| Auth      | JWT + OTP (Aadhaar-linked)                    |

## Design Theme

- **Primary:** Government Green `#2E7D32` / Dark Green `#1B5E20`
- **Accent:** Light Green `#E8F5E9`
- **Style:** Mobile-first, clean, government-grade, accessible

## Running the Frontend

The frontend Vite dev server runs on **port 5173** via the "Frontend (React)" workflow.

```bash
cd frontend && npm run dev
```

## Running the Backend

The Django backend runs on **port 8000**. It requires a PostgreSQL database and a `.env` file configured from `backend/.env.example`.

```bash
cd backend && pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

## Backend Environment Variables

Copy `backend/.env.example` to `backend/.env` and fill in:

| Variable                    | Description                          |
|-----------------------------|--------------------------------------|
| `SECRET_KEY`                | Django secret key                    |
| `DB_NAME/USER/PASSWORD/HOST`| PostgreSQL connection details        |
| `AADHAAR_ENCRYPTION_KEY`    | 32-byte base64 key for Aadhaar encryption |
| `CORS_ALLOWED_ORIGINS`      | Frontend origin (e.g. http://localhost:5173) |

## Frontend API Proxy

The Vite dev server proxies `/api/*` → `http://127.0.0.1:8000`. When the backend is running locally, the frontend connects to it automatically with no CORS issues.

## User Roles

| Role       | Default route         |
|------------|-----------------------|
| Buyer      | `/buyer/dashboard`    |
| Seller     | `/seller/dashboard`   |
| Government | `/` (TBD)             |

## User Preferences

- Green/white government theme throughout
- Mobile-first design with bottom navigation
- Minimal, clean, professional aesthetic
