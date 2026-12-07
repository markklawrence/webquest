from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict


class AchievementCreate(BaseModel):
    badge_key: str
    title: str
    description: Optional[str] = None
    icon: Optional[str] = None


class AchievementResponse(BaseModel):
    id: int
    user_id: int
    badge_key: str
    title: str
    description: Optional[str] = None
    icon: Optional[str] = None
    unlocked_at: datetime

    model_config = ConfigDict(from_attributes=True)
