from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.orm import relationship
from app.database.base import Base


class Lesson(Base):
    __tablename__ = "lessons"

    id = Column(Integer, primary_key=True, index=True)
    kingdom_id = Column(String(50), index=True, nullable=False)  # html, css, javascript, react, volcano
    lesson_number = Column(Integer, nullable=False)  # 1 to 5
    title = Column(String(100), nullable=False)
    quest = Column(String(150), nullable=True)
    description = Column(String(500), nullable=True)
    objective = Column(String(255), nullable=True)
    content = Column(String, nullable=True)
    xp_reward = Column(Integer, default=100, nullable=False)
    difficulty = Column(Integer, default=1, nullable=False)
    is_locked = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)

    # Relationships
    progress_records = relationship("UserProgress", back_populates="lesson", cascade="all, delete-orphan")
