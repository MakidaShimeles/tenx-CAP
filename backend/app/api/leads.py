from fastapi import APIRouter
from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime, timezone

router = APIRouter(prefix="/leads", tags=["Leads"])

# In-memory store for MVP (replace with DB in production)
_leads: list[dict] = []


class LeadInput(BaseModel):
    name: str
    email: EmailStr
    organization: str
    role: str
    interest: str  # "demo", "proposal", "reseller"
    pillar: Optional[str] = None  # which pillar triggered the CTA
    message: Optional[str] = None


@router.post("/")
async def capture_lead(lead: LeadInput):
    entry = {
        "id": len(_leads) + 1,
        "name": lead.name,
        "email": lead.email,
        "organization": lead.organization,
        "role": lead.role,
        "interest": lead.interest,
        "pillar": lead.pillar,
        "message": lead.message,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    _leads.append(entry)
    return {
        "data": {"id": entry["id"], "message": "Thank you! A Tenx advisor will reach out within 24 hours."},
        "error": None,
        "meta": {},
    }


@router.get("/")
async def list_leads():
    return {"data": _leads, "error": None, "meta": {"count": len(_leads)}}
