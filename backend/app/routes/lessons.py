from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.models.lesson import Lesson
from app.models.progress import UserProgress
from app.models.user import User
from app.schemas.lesson import LessonResponse, KingdomLessonsResponse
from app.auth.deps import get_optional_current_user

router = APIRouter(prefix="/lessons", tags=["Lessons"])

DEFAULT_REALMS = {
    "html": [
        {"lesson_number": 1, "title": "HTML Foundations", "quest": "The Ancient Scroll", "objective": "Create your first valid HTML document.", "xp_reward": 100, "difficulty": 1},
        {"lesson_number": 2, "title": "Text & Lists", "quest": "Voices of the Forest", "objective": "Learn how webpages display text and organize information using lists.", "xp_reward": 120, "difficulty": 1},
        {"lesson_number": 3, "title": "Links, Images & Tables", "quest": "Explorer's Journal", "objective": "Connect pages, display images and organize data using tables.", "xp_reward": 140, "difficulty": 2},
        {"lesson_number": 4, "title": "Forms", "quest": "Messenger's Portal", "objective": "Collect information from visitors using HTML forms.", "xp_reward": 170, "difficulty": 2},
        {"lesson_number": 5, "title": "Semantic HTML", "quest": "Temple of Structure", "objective": "Build webpages using semantic HTML for accessibility and organization.", "xp_reward": 200, "difficulty": 3},
    ],
    "css": [
        {"lesson_number": 1, "title": "CSS Basics", "quest": "Whispering Currents", "objective": "Discover how CSS styles HTML elements with selectors and properties.", "xp_reward": 100, "difficulty": 2},
        {"lesson_number": 2, "title": "Colors & Typography", "quest": "Palette of the Rapids", "objective": "Master typography, font hierarchy, text styling and flowing gradients.", "xp_reward": 120, "difficulty": 2},
        {"lesson_number": 3, "title": "Box Model", "quest": "Stone Foundations", "objective": "Master the fundamental building blocks of spacing and sizing in web design.", "xp_reward": 140, "difficulty": 2},
        {"lesson_number": 4, "title": "Flexbox & Grid", "quest": "Weaving the Waters", "objective": "Harness powerful modern CSS layout engines to align elements effortlessly.", "xp_reward": 180, "difficulty": 3},
        {"lesson_number": 5, "title": "Responsive Design", "quest": "The Shifting Banks", "objective": "Make pages gracefully adapt to any screen size with media queries.", "xp_reward": 200, "difficulty": 3},
    ],
    "javascript": [
        {"lesson_number": 1, "title": "Variables & Types", "quest": "Echoes of the Peaks", "objective": "Harness data streams and declare immutable foundations.", "xp_reward": 100, "difficulty": 3},
        {"lesson_number": 2, "title": "Functions & Scope", "quest": "Forge of Logic", "objective": "Write reusable logic blocks, control flow, and master functional scope.", "xp_reward": 140, "difficulty": 3},
        {"lesson_number": 3, "title": "DOM Manipulation", "quest": "Awakening the Runes", "objective": "Select and transform living DOM elements directly from code.", "xp_reward": 160, "difficulty": 3},
        {"lesson_number": 4, "title": "Events & State", "quest": "Pulse of the Mountain", "objective": "Respond to user clicks, keyboard events, and dynamic triggers.", "xp_reward": 180, "difficulty": 4},
        {"lesson_number": 5, "title": "Async & Fetch", "quest": "Summit Signals", "objective": "Communicate across distance with Promises, async/await, and APIs.", "xp_reward": 220, "difficulty": 4},
    ],
    "react": [
        {"lesson_number": 1, "title": "Components", "quest": "Bricks of the Castle", "objective": "Assemble modern modular UI blocks using functional components and JSX.", "xp_reward": 120, "difficulty": 4},
        {"lesson_number": 2, "title": "Props", "quest": "Royal Messages", "objective": "Pass royal data streams down from parent to child components.", "xp_reward": 150, "difficulty": 4},
        {"lesson_number": 3, "title": "State", "quest": "Living Tapestries", "objective": "Command reactive component memory that updates UI automatically.", "xp_reward": 180, "difficulty": 4},
        {"lesson_number": 4, "title": "Hooks", "quest": "Tower of Memory", "objective": "Master side effects, timers, and data synchronization with useEffect.", "xp_reward": 210, "difficulty": 4},
        {"lesson_number": 5, "title": "Routing", "quest": "Castle Corridors", "objective": "Construct multi-room seamless single-page navigation with React Router.", "xp_reward": 250, "difficulty": 5},
    ],
    "volcano": [
        {"lesson_number": 1, "title": "Mini Project", "quest": "Trial of Embers", "objective": "Forge an all-in-one interactive project in the volcanic forge.", "xp_reward": 200, "difficulty": 5},
        {"lesson_number": 2, "title": "Portfolio", "quest": "Scroll of Mastery", "objective": "Craft a developer portfolio ready to showcase to the world.", "xp_reward": 250, "difficulty": 5},
        {"lesson_number": 3, "title": "Debugging", "quest": "Extinguishing Bugs", "objective": "Track down elusive bugs and extinguish volcanic exceptions.", "xp_reward": 250, "difficulty": 5},
        {"lesson_number": 4, "title": "Deployment", "quest": "Summit of the World", "objective": "Package your creation and launch it live onto the web.", "xp_reward": 300, "difficulty": 5},
        {"lesson_number": 5, "title": "Final Boss Quest", "quest": "Volcano Overlord", "objective": "Defeat the Volcano Overlord in the ultimate master challenge!", "xp_reward": 500, "difficulty": 5},
    ],
}


def ensure_seed_lessons(db: Session):
    count = db.query(Lesson).count()
    if count == 0:
        for realm, lessons in DEFAULT_REALMS.items():
            for l_data in lessons:
                lesson = Lesson(
                    kingdom_id=realm,
                    lesson_number=l_data["lesson_number"],
                    title=l_data["title"],
                    quest=l_data.get("quest"),
                    objective=l_data.get("objective"),
                    xp_reward=l_data["xp_reward"],
                    difficulty=l_data["difficulty"],
                    is_locked=False
                )
                db.add(lesson)
        db.commit()


@router.get("/", response_model=List[LessonResponse])
def get_all_lessons(
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_current_user)
):
    ensure_seed_lessons(db)
    lessons = db.query(Lesson).order_by(Lesson.kingdom_id, Lesson.lesson_number).all()
    
    user_progress_map = {}
    if current_user:
        progress_records = db.query(UserProgress).filter(UserProgress.user_id == current_user.id).all()
        for p in progress_records:
            user_progress_map[(p.kingdom_id, p.lesson_number)] = p

    results = []
    for lesson in lessons:
        resp = LessonResponse.model_validate(lesson)
        p = user_progress_map.get((lesson.kingdom_id, lesson.lesson_number))
        if p:
            resp.completed = p.completed
            resp.xp_earned = p.xp_earned
        results.append(resp)

    return results


@router.get("/{kingdom_id}", response_model=KingdomLessonsResponse)
def get_kingdom_lessons(
    kingdom_id: str,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_current_user)
):
    ensure_seed_lessons(db)
    lessons = db.query(Lesson).filter(Lesson.kingdom_id == kingdom_id.lower()).order_by(Lesson.lesson_number).all()
    if not lessons:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"Kingdom '{kingdom_id}' not found")

    user_progress_map = {}
    if current_user:
        progress_records = db.query(UserProgress).filter(
            UserProgress.user_id == current_user.id,
            UserProgress.kingdom_id == kingdom_id.lower()
        ).all()
        for p in progress_records:
            user_progress_map[p.lesson_number] = p

    total_xp_avail = sum(l.xp_reward for l in lessons)
    user_xp_earned = 0
    completed_count = 0
    lesson_responses = []

    for l in lessons:
        resp = LessonResponse.model_validate(l)
        p = user_progress_map.get(l.lesson_number)
        if p and p.completed:
            resp.completed = True
            resp.xp_earned = p.xp_earned
            user_xp_earned += p.xp_earned
            completed_count += 1
        lesson_responses.append(resp)

    return KingdomLessonsResponse(
        kingdom_id=kingdom_id.lower(),
        lessons=lesson_responses,
        total_xp_available=total_xp_avail,
        user_xp_earned=user_xp_earned,
        completed_count=completed_count,
        total_count=len(lessons)
    )
