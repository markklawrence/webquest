from datetime import datetime
from typing import Optional, Dict, Any, List
from pydantic import BaseModel, Field, ConfigDict


class ProgressUpdate(BaseModel):
    kingdom_id: str
    lesson_number: int = Field(..., ge=1, le=10)
    xp_earned: int = Field(default=0, ge=0)
    completed: bool = True


class ProgressResponse(BaseModel):
    id: int
    user_id: int
    kingdom_id: str
    lesson_number: int
    completed: bool
    xp_earned: int
    completed_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


class UserStatsResponse(BaseModel):
    user_id: int
    username: str
    total_xp: int
    completed_lessons: int
    kingdom_progress: Dict[str, Dict[str, Any]]
    recent_achievements: List[Dict[str, Any]]
