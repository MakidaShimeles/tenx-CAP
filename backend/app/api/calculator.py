from fastapi import APIRouter
from pydantic import BaseModel
from typing import cast

router = APIRouter(prefix="/calculator", tags=["Calculator"])

# ─── Knowledge Debt ──────────────────────────────────────────────────────────

class DebtInput(BaseModel):
    learners: int
    avg_salary: float = 65000
    time_to_productivity_months: float = 6
    turnover_rate: float = 0.15


class DebtOutput(BaseModel):
    productivity_loss: float
    turnover_cost: float
    total_annual_debt: float
    per_employee_cost: float
    vs_baseline: float
    shock_label: str


@router.post("/debt", response_model=DebtOutput)
async def calculate_debt(input: DebtInput) -> DebtOutput:
    """
    Pillar I: Digital Knowledge Debt Calculator
    Baseline: $13.5M loss per 1,000 employees/year
    """
    # Productivity loss from unverified skills
    productivity_loss = input.learners * input.avg_salary * 0.23

    # Turnover replacement cost
    turnover_cost = input.turnover_rate * input.learners * (input.avg_salary * 1.5)

    # Time-to-productivity penalty (each extra month beyond 3 costs 8% salary)
    ttp_penalty = max(0, input.time_to_productivity_months - 3) * (input.avg_salary * 0.08)
    ttp_total = input.learners * ttp_penalty

    total_annual_debt = productivity_loss + turnover_cost + ttp_total
    per_employee_cost = total_annual_debt / max(input.learners, 1)

    # Baseline comparison: $13.5M per 1,000 employees
    baseline = (input.learners / 1000) * 13_500_000
    vs_baseline = ((total_annual_debt - baseline) / baseline) * 100 if baseline > 0 else 0

    # Format shock label
    if total_annual_debt >= 1_000_000:
        shock_label = f"${total_annual_debt / 1_000_000:.1f}M"
    else:
        shock_label = f"${total_annual_debt:,.0f}"

    return DebtOutput(
        productivity_loss=round(productivity_loss, 2),
        turnover_cost=round(turnover_cost, 2),
        total_annual_debt=round(total_annual_debt, 2),
        per_employee_cost=round(per_employee_cost, 2),
        vs_baseline=round(vs_baseline, 1),
        shock_label=shock_label,
    )


# ─── TCU Bundle Builder ──────────────────────────────────────────────────────

# TCU Pricing tiers (Tenx Capacity Units)
# Infrastructure costs sourced from service infrastructure sheet:
#   Packet A (50 users):   Apply $27 + Learning $34 + Leap $68 + Base $61  = $190/mo infra
#   Packet B (500 users):  Apply $108 + Learning $134 + Leap $270 + Base $242 = $754/mo infra
#   Packet C (2500 users): Apply $420 + Learning $879 + Leap $917 + Base $919 = $3,135/mo infra
# Wholesale prices set at ~8× infra for Packet A, ~8× for B, ~5× for C (volume discount)

TCU_PACKETS = {
    "A": {
        "label": "Standard",
        "users": 50,
        "wholesale_monthly": 1499,
        "infra_monthly": 190,
        "infra_breakdown": {
            "Apply": 27,
            "Tenx Learning": 34,
            "Leap+": 68,
            "Base (DB + Network)": 61,
        },
        "description": "Ideal for pilot programs and SMB teams",
        "features": ["Smart Grader", "Leap+ Career Mapping", "Basic Analytics", "Email Support"],
    },
    "B": {
        "label": "Scale",
        "users": 500,
        "wholesale_monthly": 5999,
        "infra_monthly": 754,
        "infra_breakdown": {
            "Apply": 108,
            "Tenx Learning": 134,
            "Leap+": 270,
            "Base (DB + Network)": 242,
        },
        "description": "Built for growth-stage enterprises and NGOs",
        "features": ["Everything in Standard", "iPersona AI Personas", "Eagle Dashboard", "Priority Support", "API Access"],
    },
    "C": {
        "label": "Enterprise / Sovereign",
        "users": 2500,
        "wholesale_monthly": 15999,
        "infra_monthly": 3135,
        "infra_breakdown": {
            "Apply": 420,
            "Tenx Learning": 879,
            "Leap+": 917,
            "Base (DB + Network)": 919,
        },
        "description": "Government-grade infrastructure for national programs",
        "features": ["Everything in Scale", "Sovereign Data Hosting", "Custom Branding", "Dedicated CSM", "SLA 99.9%", "Custom Integrations"],
    },
}

RESELLER_MARKUP = 1.8


class TCUInput(BaseModel):
    packet: str  # "A", "B", or "C"
    is_reseller: bool = False
    num_packets: int = 1


class TCUOutput(BaseModel):
    packet: str
    label: str
    users: int
    wholesale_monthly: float
    retail_monthly: float
    reseller_margin: float
    reseller_annual_profit: float
    total_users: int
    cost_per_user: float
    description: str
    features: list[str]


@router.post("/tcu", response_model=TCUOutput)
async def calculate_tcu(input: TCUInput) -> TCUOutput:
    """Pillar III: TCU Bundle Builder with reseller margin"""
    packet_key = input.packet.upper()
    if packet_key not in TCU_PACKETS:
        packet_key = "A"

    p = TCU_PACKETS[packet_key]
    n = max(1, input.num_packets)

    wholesale: float = float(cast(int, p["wholesale_monthly"]) * n)
    retail: float = float(wholesale * RESELLER_MARKUP)
    margin: float = float(retail - wholesale)
    annual_profit: float = float(margin * 12)

    total_users: int = cast(int, p["users"]) * n
    cost_per_user: float = float(wholesale / max(total_users, 1))

    return TCUOutput(
        packet=packet_key,
        label=p["label"],
        users=p["users"],
        wholesale_monthly=round(wholesale, 2),
        retail_monthly=round(retail, 2),
        reseller_margin=round(margin, 2),
        reseller_annual_profit=round(annual_profit, 2),
        total_users=total_users,
        cost_per_user=round(cost_per_user, 2),
        description=p["description"],
        features=p["features"],
    )


@router.get("/tcu/packets")
async def get_tcu_packets():
    """Return all available TCU packets for display"""
    result = []
    for key, p in TCU_PACKETS.items():
        result.append({
            "packet": key,
            "label": p["label"],
            "users": p["users"],
            "wholesale_monthly": p["wholesale_monthly"],
            "retail_monthly": round(p["wholesale_monthly"] * RESELLER_MARKUP, 2),
            "description": p["description"],
            "features": p["features"],
        })
    return {"data": result, "error": None, "meta": {}}


# ─── Speed Simulation ────────────────────────────────────────────────────────

@router.get("/simulation")
async def get_simulation_data():
    """
    Pillar II: Zero-Latency simulation data
    Legacy: 14 days | Tenx Smart Grader: <120 seconds
    """
    return {
        "data": {
            "legacy": {
                "label": "Traditional LMS",
                "grading_time_days": 14,
                "grading_time_seconds": 14 * 24 * 3600,
                "dropout_rate": 0.70,
                "completion_rate": 0.30,
                "feedback_loop": "Manual — batch graded weekly",
            },
            "tenx": {
                "label": "Tenx Smart Grader",
                "grading_time_seconds": 120,
                "grading_time_days": round(120 / 86400, 4),
                "dropout_rate": 0.15,
                "completion_rate": 0.85,
                "feedback_loop": "Instant — AI-verified in real time",
            },
            "lift": {
                "completion_rate_multiplier": 2.8,
                "dropout_reduction_pct": 78,
                "speed_multiplier": 5040,
                "revenue_impact_label": "3–5x Completion Rate Lift",
            },
        },
        "error": None,
        "meta": {},
    }
