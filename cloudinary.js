# MANI Research Organisation — Full Stack Multi-Page Site

## Pages
| File | Description |
|------|-------------|
| index.html | Home / Landing page |
| research.html | Research feed with filters, search, tabs |
| submit.html | 5-step paper submission wizard |
| patents.html | Patent portal + lifecycle visualiser |
| profile.html | User profile, my papers, notifications |
| community.html | Researcher directory, rankings |

## Admin Dashboard
Click **Admin** in any page's nav bar. Features:
- **Paper Review Queue** — Accept / Reject / Request Revision with reason
- Reject modal sends reason to author
- Revision modal sends instructions + deadline
- Paper detail modal for full review before deciding
- Bulk accept selected papers
- User management (ban/unban)
- Analytics, Settings, Integrations

## Quick Start (Frontend Only)
Open `index.html` in any browser. Works in Demo Mode — all UI is functional.

## Full Stack Setup
```bash
cd backend
cp .env.example .env
# Fill in MongoDB, Cloudinary, Google OAuth credentials
npm install
npm run dev        # starts on http://localhost:5000
```
Then open any HTML file — API connects automatically.

## API Endpoints Used
- POST /api/auth/register, /api/auth/login, /api/auth/logout
- GET  /api/auth/me
- GET  /api/research?status=published
- POST /api/research  (submit paper)
- POST /api/research/:id/like
- GET  /api/research/my
- GET  /api/admin/dashboard
- GET  /api/admin/research/pending
- PATCH /api/admin/research/:id/review  { decision, comment }
- GET  /api/admin/users
- PATCH /api/admin/users/:id/ban
- GET/POST /api/patents
