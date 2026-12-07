from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.models.user import User
from app.models.achievement import Achievement, UserAchievement
from app.schemas.achievement import AchievementResponse
from app.auth.deps import get_current_user

router = APIRouter(prefix="/achievements", tags=["Achievements"])

GLOBAL_ACHIEVEMENTS = [
    {"badge_key": "first_quest", "title": "Novice Explorer", "description": "Completed your first WebQuest lesson!", "icon": "compass", "xp_reward": 50},
    {"badge_key": "html_master", "title": "Master of the Forest", "description": "Conquered all HTML Forest challenges!", "icon": "trees", "xp_reward": 100},
    {"badge_key": "css_master", "title": "River Navigator", "description": "Mastered the flowing beauty of CSS River!", "icon": "waves", "xp_reward": 100},
    {"badge_key": "javascript_master", "title": "Mountain Alchemist", "description": "Tamed the dynamic logic of JavaScript Mountain!", "icon": "mountain", "xp_reward": 100},
    {"badge_key": "react_master", "title": "Castle Sovereign", "description": "Built reactive realms in React Castle!", "icon": "castle", "xp_reward": 100},
    {"badge_key": "volcano_master", "title": "Volcano Conqueror", "description": "Defeated the Macro Challenge Volcano!", "icon": "flame", "xp_reward": 200},
    {"badge_key": "xp_500", "title": "Apprentice of Code", "description": "Amassed over 500 XP on your adventure!", "icon": "award", "xp_reward": 50},
    {"badge_key": "xp_1000", "title": "Legendary Grandmaster", "description": "Earned over 1,000 XP across all kingdoms!", "icon": "crown", "xp_reward": 150},
]


def ensure_seed_achievements(db: Session):
    for ach in GLOBAL_ACHIEVEMENTS:
        exists = db.query(Achievement).filter(Achievement.badge_key == ach["badge_key"]).first()
        if not exists:
            new_ach = Achievement(
                badge_key=ach["badge_key"],
                title=ach["title"],
                description=ach["description"],
                icon=ach["icon"],
                xp_reward=ach["xp_reward"]
            )
            db.add(new_ach)
    db.commit()


@router.get("/", response_model=List[AchievementResponse])
def get_user_achievements(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    ensure_seed_achievements(db)
    achievements = db.query(UserAchievement).filter(
        UserAchievement.user_id == current_user.id
    ).order_by(UserAchievement.unlocked_at.desc()).all()
    return achievements


@router.get("/available")
def get_available_achievements(db: Session = Depends(get_db)):
    ensure_seed_achievements(db)
    return db.query(Achievement).order_by(Achievement.id).all()
