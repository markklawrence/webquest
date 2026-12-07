from app.routes.auth import router as auth_router
from app.routes.users import router as users_router
from app.routes.lessons import router as lessons_router
from app.routes.progress import router as progress_router
from app.routes.achievements import router as achievements_router

__all__ = [
    "auth_router",
    "users_router",
    "lessons_router",
    "progress_router",
    "achievements_router"
]
