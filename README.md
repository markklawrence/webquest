# WebQuest — Gamified Programming Learning Platform

<p align="center">

**Turn programming into an adventure. Learn, code, solve challenges, and level up.**

[Live Demo](https://webquest-hody.vercel.app) · [Backend API](https://webquest-production.up.railway.app/docs) · [GitHub Repository](https://github.com/markklawrence/webquest)

</p>

## Overview

WebQuest is an interactive, gamified programming learning platform that transforms the coding learning experience into a story-driven adventure. Users explore virtual kingdoms, complete quests, solve coding challenges, take quizzes, and earn experience points while progressing through structured lessons.

The platform combines interactive educational content with game-inspired mechanics to make programming more engaging, accessible, and rewarding.

## Key Features

- **Adventure-Based Learning:** Explore an interactive adventure map and unlock learning kingdoms.
- **Interactive Lessons:** Learn through explanations, examples, diagrams, stories, and interactive activities.
- **Coding Challenges:** Practice programming through integrated coding challenges and exercises.
- **Quizzes & Assessments:** Test knowledge through interactive quizzes and question-based activities.
- **Gamification:** Earn XP, unlock rewards, complete quests, and track learning achievements.
- **Progress Tracking:** Monitor learning progress and completed activities.
- **User Authentication:** Register and log in with individual user accounts.
- **Player Profile:** View player statistics, achievements, and learning progress.
- **Responsive Interface:** Navigate the learning experience through an interactive React interface.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite 8, JavaScript |
| Styling | Tailwind CSS 4 |
| UI & Animations | Framer Motion, Lucide React |
| Backend | Python, FastAPI |
| Database | PostgreSQL, SQLAlchemy |
| Authentication | JWT, Passlib, Bcrypt |
| Database Migrations | Alembic |
| Deployment | Vercel, Railway |
| Database Hosting | Neon PostgreSQL |

## System Architecture

```mermaid
flowchart TD
    A[User / Browser] --> B[React Frontend]
    B --> C[Vercel Deployment]
    C --> D[FastAPI Backend]
    D --> E[Authentication & API Routes]
    E --> F[SQLAlchemy ORM]
    F --> G[(Neon PostgreSQL)]

    E --> H[Users]
    E --> I[Lessons]
    E --> J[Progress]
    E --> K[Achievements]
```

## Project Structure

```text
webquest/
│
├── backend/
│   ├── app/
│   │   ├── auth/
│   │   ├── core/
│   │   ├── database/
│   │   ├── models/
│   │   ├── routes/
│   │   └── schemas/
│   ├── requirements.txt
│   └── alembic.ini
│
├── webquest/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Python 3.10+
- PostgreSQL database

### 1. Clone the Repository

```bash
git clone https://github.com/markklawrence/webquest.git
cd webquest
```

### 2. Set Up the Backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment:

**Windows:**
```powershell
.\venv\Scripts\Activate.ps1
```

**Linux / macOS:**
```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the backend environment variables using `backend/.env.example`.

Start the API:

```bash
uvicorn app.main:app --reload
```

Backend documentation: `http://localhost:8000/docs`

### 3. Set Up the Frontend

Open another terminal:

```bash
cd webquest
npm install
```

Create a `.env` file and configure:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

Start the development server:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| `ENVIRONMENT` | Application environment |
| `DEBUG` | Debug mode |
| `DATABASE_URL` | PostgreSQL connection URL |
| `SECRET_KEY` | JWT signing secret |
| `ALGORITHM` | JWT algorithm |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Token expiration |
| `ALLOWED_ORIGINS` | Allowed frontend origins |
| `ENABLE_DB_FALLBACK` | Controls SQLite fallback |
| `SQLITE_FALLBACK_URL` | Local SQLite fallback URL |

### Frontend

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Backend API base URL |

**Security:** Never commit `.env` files, database credentials, JWT secrets, or other private configuration values.

## Backend API Modules

The backend provides API modules for:

- Authentication and account management
- User profiles
- Lessons
- Learning progress
- Achievements

Interactive API documentation is available through FastAPI Swagger UI.

## Deployment

WebQuest uses a separated frontend, backend, and database architecture:

- **Frontend:** Vercel
- **Backend:** Railway
- **Database:** Neon PostgreSQL

### Production Links

- Application: https://webquest-hody.vercel.app
- API Documentation: https://webquest-production.up.railway.app/docs

## Future Improvements

- Expand programming language support.
- Introduce additional learning paths and quests.
- Enhance personalized learning recommendations.
- Add more interactive coding exercises.
- Expand analytics and learning progress insights.

## Author

**Mark Lawrence**

Computer Science & Engineering Undergraduate

[GitHub](https://github.com/markklawrence)

---

<p align="center">

**WebQuest — Learn. Explore. Code. Level Up.**

</p>
