import logging
from typing import Generator
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from app.core.config import settings

logger = logging.getLogger(__name__)

def get_engine():
    connect_args = {}
    db_url = settings.DATABASE_URL

    if "sqlite" in db_url:
        connect_args["check_same_thread"] = False
        return create_engine(db_url, connect_args=connect_args)
    
    try:
        # Try primary database (e.g. PostgreSQL)
        engine = create_engine(db_url, pool_pre_ping=True)
        # Verify connection
        with engine.connect():
            logger.info("Successfully connected to primary database: %s", db_url.split("@")[-1])
            return engine
    except Exception as e:
        if settings.ENABLE_DB_FALLBACK:
            logger.warning(
                "Could not connect to primary database (%s). Falling back to SQLite (%s). Error: %s",
                db_url, settings.SQLITE_FALLBACK_URL, str(e)
            )
            return create_engine(settings.SQLITE_FALLBACK_URL, connect_args={"check_same_thread": False})
        raise e


engine = get_engine()
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
