from datetime import datetime, timezone
from typing import Dict, Any
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.models.user import User
from app.models.lesson import Lesson
from app.models.progress import UserProgress
from app.models.achievement import Achievement, UserAchievement
from app.schemas.progress import ProgressUpdate, ProgressResponse, UserStatsResponse
from app.auth.deps import get_current_user

router = APIRouter(prefix="/progress", tags=["Progress"])

ACHIEVEMENT_DEFINITIONS = {
    "first_quest": {
        "title": "Novice Explorer",
        "description": "Completed your first WebQuest lesson!",
        "icon": "compass"
    },
    "html_master": {
        "title": "Master of the Forest",
        "description": "Conquered all HTML Forest challenges!",
        "icon": "trees"
    },
    "css_master": {
        "title": "River Navigator",
        "description": "Mastered the flowing beauty of CSS River!",
        "icon": "waves"
    },
    "javascript_master": {
        "title": "Mountain Alchemist",
        "description": "Tamed the dynamic logic of JavaScript Mountain!",
        "icon": "mountain"
    },
    "react_master": {
        "title": "Castle Sovereign",
        "description": "Built reactive realms in React Castle!",
        "icon": "castle"
    },
    "volcano_master": {
        "title": "Volcano Conqueror",
        "description": "Defeated the Macro Challenge Volcano!",
        "icon": "flame"
    },
    "xp_500": {
        "title": "Apprentice of Code",
        "description": "Amassed over 500 XP on your adventure!",
        "icon": "award"
    },
    "xp_1000": {
        "title": "Legendary Grandmaster",
        "description": "Earned over 1,000 XP across all kingdoms!",
        "icon": "crown"
    }
}


def check_and_award_achievements(user: User, db: Session) -> list:
    awarded = []
    user_badges = {a.badge_key for a in user.achievements}

    total_completed = db.query(UserProgress).filter(
        UserProgress.user_id == user.id,
        UserProgress.completed == True
    ).count()

    # 1. First Quest
    if total_completed >= 1 and "first_quest" not in user_badges:
        info = ACHIEVEMENT_DEFINITIONS["first_quest"]
        master = db.query(Achievement).filter(Achievement.badge_key == "first_quest").first()
        ach = UserAchievement(
            user_id=user.id,
            achievement_id=master.id if master else None,
            badge_key="first_quest",
            title=info["title"],
            description=info["description"],
            icon=info["icon"]
        )
        db.add(ach)
        awarded.append(info)

    # 2. XP Milestones
    if user.total_xp >= 500 and "xp_500" not in user_badges:
        info = ACHIEVEMENT_DEFINITIONS["xp_500"]
        ach = UserAchievement(
            user_id=user.id,
            badge_key="xp_500",
            title=info["title"],
            description=info["description"],
            icon=info["icon"]
        )
        db.add(ach)
        awarded.append(info)

    if user.total_xp >= 1000 and "xp_1000" not in user_badges:
        info = ACHIEVEMENT_DEFINITIONS["xp_1000"]
        ach = UserAchievement(
            user_id=user.id,
            badge_key="xp_1000",
            title=info["title"],
            description=info["description"],
            icon=info["icon"]
        )
        db.add(ach)
        awarded.append(info)

    # 3. Kingdom completion
    kingdoms = ["html", "css", "javascript", "react", "volcano"]
    for k in kingdoms:
        badge_key = f"{k}_master"
        if badge_key not in user_badges:
            k_completed = db.query(UserProgress).filter(
                UserProgress.user_id == user.id,
                UserProgress.kingdom_id == k,
                UserProgress.completed == True
            ).count()
            if k_completed >= 5:
                info = ACHIEVEMENT_DEFINITIONS.get(badge_key, {
                    "title": f"{k.capitalize()} Champion",
                    "description": f"Completed all quests in {k.capitalize()}!",
                    "icon": "trophy"
                })
                ach = UserAchievement(
                    user_id=user.id,
                    badge_key=badge_key,
                    title=info["title"],
                    description=info["description"],
                    icon=info["icon"]
                )
                db.add(ach)
                awarded.append(info)

    return awarded


@router.post("/complete", response_model=Dict[str, Any])
def complete_lesson(
    update_data: ProgressUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    kingdom_id = update_data.kingdom_id.lower()
    lesson_num = update_data.lesson_number

    # Look up corresponding lesson to verify or get default xp
    lesson = db.query(Lesson).filter(
        Lesson.kingdom_id == kingdom_id,
        Lesson.lesson_number == lesson_num
    ).first()

    xp_to_award = update_data.xp_earned if update_data.xp_earned > 0 else (lesson.xp_reward if lesson else 100)

    # Find existing progress
    progress = db.query(UserProgress).filter(
        UserProgress.user_id == current_user.id,
        UserProgress.kingdom_id == kingdom_id,
        UserProgress.lesson_number == lesson_num
    ).first()

    is_new_completion = False

    if not progress:
        progress = UserProgress(
            user_id=current_user.id,
            kingdom_id=kingdom_id,
            lesson_id=lesson.id if lesson else None,
            lesson_number=lesson_num,
            completed=True,
            xp_earned=xp_to_award,
            completed_at=datetime.now(timezone.utc)
        )
        db.add(progress)
        current_user.total_xp += xp_to_award
        is_new_completion = True
    else:
        if not progress.completed:
            progress.completed = True
            progress.xp_earned = xp_to_award
            progress.completed_at = datetime.now(timezone.utc)
            current_user.total_xp += xp_to_award
            is_new_completion = True

    db.commit()
    db.refresh(progress)
    db.refresh(current_user)

    # Award any newly unlocked achievements
    new_achievements = check_and_award_achievements(current_user, db)
    db.commit()

    return {
        "status": "success",
        "progress": ProgressResponse.model_validate(progress),
        "total_xp": current_user.total_xp,
        "is_new_completion": is_new_completion,
        "new_achievements": new_achievements
    }


@router.get("/stats", response_model=UserStatsResponse)
def get_user_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    progress_records = db.query(UserProgress).filter(
        UserProgress.user_id == current_user.id
    ).all()

    kingdoms = ["html", "css", "javascript", "react", "volcano"]
    kingdom_stats = {k: {"completed": 0, "total": 5, "xp": 0} for k in kingdoms}

    for p in progress_records:
        if p.kingdom_id in kingdom_stats and p.completed:
            kingdom_stats[p.kingdom_id]["completed"] += 1
            kingdom_stats[p.kingdom_id]["xp"] += p.xp_earned

    recent_ach = [
        {"badge_key": a.badge_key, "title": a.title, "description": a.description, "icon": a.icon, "unlocked_at": a.unlocked_at}
        for a in current_user.achievements
    ]

    return UserStatsResponse(
        user_id=current_user.id,
        username=current_user.username,
        total_xp=current_user.total_xp,
        completed_lessons=sum(k["completed"] for k in kingdom_stats.values()),
        kingdom_progress=kingdom_stats,
        recent_achievements=recent_ach
    )
