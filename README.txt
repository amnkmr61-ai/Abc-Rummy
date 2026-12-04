ABC Rummy Games - full site backup (2026-11-30)

frontend/  React site (src = code, public = logos, images, sitemaps, robots.txt)
backend/   FastAPI server (server.py, seed_data.py)
database/  apps.json (all 117 apps with links, bonus, logos), meta.json
scripts/   generate_sitemaps.py
memory/    project notes

.env files (passwords/keys) are NOT included for safety.
Restore DB: mongoimport --db <name> --collection apps --jsonArray --file database/apps.json
Frontend: cd frontend && yarn install && yarn build
