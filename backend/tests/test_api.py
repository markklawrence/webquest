import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from app.main import app
from app.database.base import Base
from app.database.session import get_db

# Use an in-memory SQLite database with StaticPool for isolated test execution
SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"
test_engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)


@pytest.fixture(scope="module", autouse=True)
def setup_test_db():
    Base.metadata.create_all(bind=test_engine)
    yield
    Base.metadata.drop_all(bind=test_engine)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db
client = TestClient(app)


def test_root_and_health():
    res = client.get("/")
    assert res.status_code == 200
    assert res.json()["status"] == "online"

    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["status"] == "healthy"


def test_user_registration_and_login():
    # Register
    reg_payload = {
        "username": "questhero",
        "email": "hero@webquest.realm",
        "password": "adventurepassword123"
    }
    reg_res = client.post("/api/auth/register", json=reg_payload)
    assert reg_res.status_code == 201
    data = reg_res.json()
    assert "access_token" in data
    assert data["user"]["username"] == "questhero"
    assert data["user"]["total_xp"] == 0

    # Duplicate username check
    dup_res = client.post("/api/auth/register", json=reg_payload)
    assert dup_res.status_code == 400

    # Login
    login_payload = {
        "username_or_email": "questhero",
        "password": "adventurepassword123"
    }
    login_res = client.post("/api/auth/login", json=login_payload)
    assert login_res.status_code == 200
    token = login_res.json()["access_token"]

    # Verify /me endpoint
    headers = {"Authorization": f"Bearer {token}"}
    me_res = client.get("/api/auth/me", headers=headers)
    assert me_res.status_code == 200
    assert me_res.json()["username"] == "questhero"


def test_lessons_endpoints():
    res = client.get("/api/lessons/react")
    assert res.status_code == 200
    data = res.json()
    assert data["kingdom_id"] == "react"
    assert len(data["lessons"]) == 5
    assert data["lessons"][0]["title"] == "Components"

    # Volcano lessons
    v_res = client.get("/api/lessons/volcano")
    assert v_res.status_code == 200
    v_data = v_res.json()
    assert v_data["kingdom_id"] == "volcano"
    assert len(v_data["lessons"]) == 5


def test_lesson_progress_and_xp_persistence():
    # Login as questhero
    login_res = client.post("/api/auth/login", json={
        "username_or_email": "questhero",
        "password": "adventurepassword123"
    })
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Complete lesson 1 in React Castle
    complete_payload = {
        "kingdom_id": "react",
        "lesson_number": 1,
        "xp_earned": 120,
        "completed": True
    }
    comp_res = client.post("/api/progress/complete", json=complete_payload, headers=headers)
    assert comp_res.status_code == 200
    result = comp_res.json()
    assert result["status"] == "success"
    assert result["total_xp"] == 120
    assert result["is_new_completion"] is True
    assert len(result["new_achievements"]) >= 1  # Should unlock "Novice Explorer"

    # Completing the same lesson again should not duplicate XP
    comp_res2 = client.post("/api/progress/complete", json=complete_payload, headers=headers)
    assert comp_res2.status_code == 200
    result2 = comp_res2.json()
    assert result2["total_xp"] == 120
    assert result2["is_new_completion"] is False

    # Check stats endpoint
    stats_res = client.get("/api/progress/stats", headers=headers)
    assert stats_res.status_code == 200
    stats = stats_res.json()
    assert stats["total_xp"] == 120
    assert stats["completed_lessons"] == 1
    assert stats["kingdom_progress"]["react"]["completed"] == 1

    # Check achievements endpoint
    ach_res = client.get("/api/achievements/", headers=headers)
    assert ach_res.status_code == 200
    achievements = ach_res.json()
    assert len(achievements) >= 1
    assert any(a["badge_key"] == "first_quest" for a in achievements)
