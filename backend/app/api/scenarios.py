from fastapi import APIRouter

router = APIRouter(prefix="/scenarios", tags=["Scenarios"])

SCENARIOS = [
    {
        "id": "cdo",
        "role": "CDO",
        "title": "Chief Digital Officer",
        "org_type": "Enterprise",
        "pain_point": "Digital transformation stalls when workforce skills lag behind tech investment.",
        "tenx_value": "Tenx closes the skill-velocity gap with SFIA-verified, AI-graded competency milestones.",
        "key_metric": "$13.5M hidden knowledge debt per 1,000 employees",
        "cta": "Calculate My Organization's Debt",
        "target_pillar": "debt",
    },
    {
        "id": "ngo",
        "role": "NGO Director",
        "title": "NGO / Development Director",
        "org_type": "NGO / Social Impact",
        "pain_point": "Donor-funded training programs lack measurable skill outcomes to justify spend.",
        "tenx_value": "Tenx delivers verifiable graduate profiles — SFIA-stamped evidence of skill for reporting.",
        "key_metric": "85% completion rate vs 30% on legacy LMS",
        "cta": "See the Completion Rate Proof",
        "target_pillar": "simulator",
    },
    {
        "id": "minister",
        "role": "Minister",
        "title": "Government Minister / MDA",
        "org_type": "Government / Public Sector",
        "pain_point": "National skill programs lack infrastructure to track citizen competency at scale.",
        "tenx_value": "Tenx Sovereign deployment — your data, your jurisdiction, national graduate certification.",
        "key_metric": "2,500-user sovereign capacity in one TCU packet",
        "cta": "Explore Sovereign Pricing",
        "target_pillar": "tcu",
    },
    {
        "id": "training_manager",
        "role": "Training Manager",
        "title": "L&D / Training Manager",
        "org_type": "Corporate",
        "pain_point": "Learning content is abundant but skill verification is manual and inconsistently applied.",
        "tenx_value": "Smart Grader eliminates manual review — every submission verified in <120 seconds.",
        "key_metric": "78% reduction in dropout rate",
        "cta": "Run the Speed Simulation",
        "target_pillar": "simulator",
    },
    {
        "id": "consultant",
        "role": "Consultant",
        "title": "Consultant / Reseller / Agency",
        "org_type": "Agency / Partner",
        "pain_point": "Reselling seats doesn't scale. White-labelling LMS takes months and margins are thin.",
        "tenx_value": "Tenx TCU model — buy wholesale, sell at 1.8x markup. Launch your Academy-as-a-Revenue-Stream.",
        "key_metric": "Up to $345,583 annual reseller profit on Enterprise packet",
        "cta": "Calculate My Reseller Margin",
        "target_pillar": "tcu",
    },
]

# Skill bridge roles for Pillar IV
SKILL_BRIDGE_ROLES = [
    {
        "id": "ai_engineer",
        "label": "AI Engineer",
        "sfia_level": 5,
        "degree_skills": ["Python Basics", "Statistics", "ML Concepts", "Academic Research"],
        "tenx_skills": ["LLM Integration", "Vector DBs", "Real-Time Observability", "GitHub CI/CD", "Prompt Engineering", "MLOps", "SFIA Level 5 Badge"],
        "gap_skills": ["LLM Integration", "Vector DBs", "Real-Time Observability", "GitHub CI/CD", "Prompt Engineering", "MLOps"],
        "time_to_bridge_weeks": 12,
        "salary_lift_pct": 42,
    },
    {
        "id": "data_analyst",
        "label": "Data Analyst",
        "sfia_level": 4,
        "degree_skills": ["Excel", "Basic SQL", "Statistics", "Reporting"],
        "tenx_skills": ["Python/Pandas", "Advanced SQL", "BI Dashboards", "Data Pipelines", "Stakeholder Storytelling", "SFIA Level 4 Badge"],
        "gap_skills": ["Python/Pandas", "Data Pipelines", "Stakeholder Storytelling"],
        "time_to_bridge_weeks": 8,
        "salary_lift_pct": 28,
    },
    {
        "id": "cyber_analyst",
        "label": "Cybersecurity Analyst",
        "sfia_level": 4,
        "degree_skills": ["Networking Basics", "OS Concepts", "Compliance Theory"],
        "tenx_skills": ["SIEM Tools", "Threat Hunting", "Incident Response", "Zero Trust Architecture", "Cloud Security", "SFIA Level 4 Badge"],
        "gap_skills": ["SIEM Tools", "Threat Hunting", "Incident Response", "Zero Trust Architecture"],
        "time_to_bridge_weeks": 10,
        "salary_lift_pct": 35,
    },
    {
        "id": "cloud_architect",
        "label": "Cloud Architect",
        "sfia_level": 5,
        "degree_skills": ["Networking", "Linux", "Virtualization Basics"],
        "tenx_skills": ["AWS/Azure/GCP", "IaC (Terraform)", "Kubernetes", "Cost Optimization", "Multi-Cloud Strategy", "SFIA Level 5 Badge"],
        "gap_skills": ["IaC (Terraform)", "Kubernetes", "Cost Optimization", "Multi-Cloud Strategy"],
        "time_to_bridge_weeks": 14,
        "salary_lift_pct": 51,
    },
    {
        "id": "product_manager",
        "label": "Product Manager",
        "sfia_level": 4,
        "degree_skills": ["Business Analysis", "Communication", "Project Management"],
        "tenx_skills": ["Agile/Scrum Mastery", "OKR Frameworks", "User Research", "Data-Driven Decisions", "Roadmap Strategy", "SFIA Level 4 Badge"],
        "gap_skills": ["OKR Frameworks", "User Research", "Data-Driven Decisions", "Roadmap Strategy"],
        "time_to_bridge_weeks": 9,
        "salary_lift_pct": 32,
    },
]


@router.get("/")
async def list_scenarios():
    return {"data": SCENARIOS, "error": None, "meta": {"count": len(SCENARIOS)}}


@router.get("/{scenario_id}")
async def get_scenario(scenario_id: str):
    scenario = next((s for s in SCENARIOS if s["id"] == scenario_id), None)
    if not scenario:
        return {"data": None, "error": "Scenario not found", "meta": {}}
    return {"data": scenario, "error": None, "meta": {}}


@router.get("/skill-bridge/roles")
async def list_skill_bridge_roles():
    return {"data": SKILL_BRIDGE_ROLES, "error": None, "meta": {"count": len(SKILL_BRIDGE_ROLES)}}


@router.get("/skill-bridge/roles/{role_id}")
async def get_skill_bridge_role(role_id: str):
    role = next((r for r in SKILL_BRIDGE_ROLES if r["id"] == role_id), None)
    if not role:
        return {"data": None, "error": "Role not found", "meta": {}}
    return {"data": role, "error": None, "meta": {}}
