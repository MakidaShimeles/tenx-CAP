# Tech Stack — Tenx Impact Architect

## Frontend
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Vanilla CSS with custom properties (Red/White enterprise theme)
- **Charts**: Recharts (already installed)
- **3D/Canvas**: CSS 3D transforms + Canvas API for skill bridge visualization
- **Icons**: Lucide React
- **Routing**: React Router DOM v7
- **HTTP**: Axios via centralized api.ts

## Backend
- **Framework**: FastAPI (Python 3.12), async-first
- **Database**: PostgreSQL 16 + SQLAlchemy 2.0 (minimal — mainly for lead capture)
- **Auth**: JWT via python-jose + bcrypt (simplified role-select for demo)
- **API Prefix**: `/api/v1/`
- **Response envelope**: `{ data, error, meta }`

## Key API Endpoints
- `POST /api/v1/calculator/debt` — Knowledge debt calculation
- `POST /api/v1/calculator/tcu` — TCU pricing + reseller margin
- `GET /api/v1/calculator/simulation` — Speed simulator data
- `GET /api/v1/scenarios` — Role scenario data
- `POST /api/v1/leads` — Lead capture (book demo / get proposal)

## Branding
- Primary Red: `#D42B2B`
- Light Red: `#FF4444`
- Dark: `#0A0A0A`
- White: `#FFFFFF`
- Off-White: `#F8F8F8`
- Border: `#E5E5E5`
