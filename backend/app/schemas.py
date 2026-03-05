import uuid
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr
from app.models.user import UserRole


# ─── Auth Schemas ────────────────────────────────────────────────────────────

class UserRegister(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    role: UserRole = UserRole.TRAINEE


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    user_id: str
    role: str


# ─── User Schemas ────────────────────────────────────────────────────────────

class UserOut(BaseModel):
    id: uuid.UUID
    email: str
    full_name: str
    role: UserRole
    avatar_url: Optional[str] = None
    bio: Optional[str] = None
    is_active: bool
    total_xp: int
    current_level: int
    created_at: datetime

    class Config:
        from_attributes = True


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    avatar_url: Optional[str] = None
    bio: Optional[str] = None


# ─── Track Schemas ───────────────────────────────────────────────────────────

class TrackCreate(BaseModel):
    title: str
    description: Optional[str] = None


class TrackUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    spec_content: Optional[str] = None
    plan_content: Optional[str] = None
    review_notes: Optional[str] = None


class TrackOut(BaseModel):
    id: uuid.UUID
    title: str
    description: Optional[str]
    status: str
    spec_content: Optional[str]
    plan_content: Optional[str]
    review_notes: Optional[str]
    owner_id: uuid.UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# ─── Submission Schemas ──────────────────────────────────────────────────────

class SubmissionCreate(BaseModel):
    title: str
    submission_type: str
    content: Optional[str] = None
    track_id: Optional[uuid.UUID] = None


class SubmissionOut(BaseModel):
    id: uuid.UUID
    title: str
    submission_type: str
    status: str
    score: Optional[float]
    max_score: float
    ai_feedback: Optional[str]
    instructor_feedback: Optional[str]
    rubric_scores: Optional[dict]
    user_id: uuid.UUID
    track_id: Optional[uuid.UUID]
    submitted_at: datetime
    graded_at: Optional[datetime]

    class Config:
        from_attributes = True


# ─── XP Schemas ──────────────────────────────────────────────────────────────

class XPEventOut(BaseModel):
    id: uuid.UUID
    category: str
    points: int
    description: str
    source: Optional[str]
    earned_at: datetime

    class Config:
        from_attributes = True


class LeaderboardEntryOut(BaseModel):
    user_id: uuid.UUID
    total_xp: int
    rank: int
    level: int
    streak_days: int
    user_name: Optional[str] = None

    class Config:
        from_attributes = True


# ─── Dashboard Schemas ───────────────────────────────────────────────────────

class EagleMetrics(BaseModel):
    engagement_score: float
    satisfaction_score: float
    experience_score: float
    total_users: int
    active_users: int
    completion_rate: float
    avg_response_time: float


class DashboardStats(BaseModel):
    total_tracks: int
    completed_tracks: int
    pending_submissions: int
    total_xp: int
    current_level: int
    rank: Optional[int] = None


# ─── Chat Schemas ────────────────────────────────────────────────────────────

class ChatMessage(BaseModel):
    message: str
    context: Optional[str] = None


class ChatResponse(BaseModel):
    reply: str
    suggestions: list[str] = []


# ─── API Response Envelope ───────────────────────────────────────────────────

class APIResponse(BaseModel):
    data: Optional[dict | list] = None
    error: Optional[str] = None
    meta: Optional[dict] = None
