from typing import Optional, List
from pydantic import BaseModel, ConfigDict


class LessonBase(BaseModel):
    kingdom_id: str
    lesson_number: int
    title: str
    quest: Optional[str] = None
    objective: Optional[str] = None
    xp_reward: int = 100
    difficulty: int = 1
    is_locked: bool = False


class LessonCreate(LessonBase):
    pass


class LessonResponse(LessonBase):
    id: int
    completed: bool = False
    xp_earned: int = 0

    model_config = ConfigDict(from_attributes=True)


class KingdomLessonsResponse(BaseModel):
    kingdom_id: str
    lessons: List[LessonResponse]
    total_xp_available: int
    user_xp_earned: int
    completed_count: int
    total_count: int
