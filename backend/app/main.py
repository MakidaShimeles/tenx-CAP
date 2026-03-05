from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.api.calculator import router as calculator_router
from app.api.scenarios import router as scenarios_router
from app.api.leads import router as leads_router

app = FastAPI(
    title="Tenx Impact Architect — Sales Enablement API",
    description="B2B Sales Enablement backend: calculators, scenarios, lead capture",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

API_PREFIX = "/api/v1"
app.include_router(calculator_router, prefix=API_PREFIX)
app.include_router(scenarios_router, prefix=API_PREFIX)
app.include_router(leads_router, prefix=API_PREFIX)


@app.get("/")
async def root():
    return {
        "name": "Tenx Impact Architect",
        "version": "1.0.0",
        "status": "running",
        "docs": "/docs",
    }


@app.get("/health")
async def health():
    return {"status": "healthy"}
