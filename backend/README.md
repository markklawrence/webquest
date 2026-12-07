# WebQuest FastAPI Backend

A high-performance Python FastAPI backend with PostgreSQL, SQLAlchemy ORM, Alembic migrations, JWT authentication, and gamified progress tracking.

---

## Architecture & Features

- **FastAPI**: Modern, asynchronous REST API with automatic OpenAPI documentation (`/docs`, `/redoc`).
- **PostgreSQL & SQLAlchemy**: Relational database persistence for users, lessons, progress, and achievements.
- **Alembic**: Database migrations management.
- **JWT & Password Hashing**: Secure authentication using `bcrypt` and JSON Web Tokens.
- **Environment Configuration**: Centralized settings management via `pydantic-settings` reading from `.env`.
- **CORS Support**: Pre-configured for Vite/React frontend (`http://localhost:5173`, `http://localhost:5174`).

---

## Directory Structure

```
backend/
├── alembic/              # Database migration scripts
├── alembic.ini           # Alembic configuration
├── app/
│   ├── auth/             # Authentication dependencies & OAuth2 scheme
│   ├── core/             # Settings (config.py) and security (security.py)
│   ├── database/         # SQLAlchemy engine, session, and base
│   ├── models/           # User, Lesson, UserProgress, UserAchievement models
│   ├── routes/           # Auth, Users, Lessons, Progress, Achievements endpoints
│   ├── schemas/          # Validated Pydantic request & response schemas
│   └── main.py           # FastAPI application entrypoint with CORS
├── tests/                # Automated API test suite
├── .env                  # Local environment configuration
├── .env.example          # Template environment configuration
└── requirements.txt      # Project dependencies
```

---

## Quickstart

### 1. Activate Virtual Environment

```powershell
.\venv\Scripts\Activate.ps1
```

### 2. Run Database Migrations

```powershell
alembic upgrade head
```

### 3. Start the Development Server

```powershell
uvicorn app.main:app --reload --port 8000
```

The API will be available at:
- **Base URL**: http://localhost:8000
- **Interactive Documentation**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/api/health

---

## Running Tests

```powershell
pytest -v
```
