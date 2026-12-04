# ABC Rummy Games — Production Deployment Guide (Vercel + Render + MongoDB Atlas)

This guide covers deploying **ABC Rummy Games** from `https://github.com/amnkmr61-ai/Abc-Rummy` (`main` branch) with:
- **Frontend:** Vercel (`frontend/`, React + CRACO)
- **Backend:** Render (`backend/`, FastAPI + Uvicorn)
- **Database:** MongoDB Atlas (existing cluster & data preserved)

---

## A. MongoDB Atlas Setup (Preserve Existing Data)

1. Log in to [MongoDB Atlas](https://cloud.mongodb.com/) and select your existing cluster. Do **not** drop or reset your `abcrummygames` database or collections.
2. **Verify Database User:**
   - Go to **Database Access** and confirm your database user has `readWrite` permissions on `abcrummygames`.
   - If your password contains special characters (`@`, `#`, `%`, `/`, `:`, `?`, `&`), either:
     - **Recommended:** Use `MONGO_USER`, `MONGO_PASSWORD`, and `MONGO_HOST` separately in Render (the backend encodes them automatically with `urllib.parse.quote_plus`), **or**
     - Percent-encode the password in `MONGO_URL` (e.g. `#` -> `%23`, `@` -> `%40`).
3. **Configure Network Access for Render:**
   - After creating your Render Web Service (Section B), open the Render service → **Connect** (or **Outbound IP Addresses**) to copy Render's static outbound IP addresses.
   - In MongoDB Atlas → **Network Access** → **Add IP Address**, add each Render outbound IP address.
   - *(Avoid leaving `0.0.0.0/0` permanently open in production; use Render's outbound IPs.)*

---

## B. Render Backend Setup

1. Open [Render Dashboard](https://dashboard.render.com/) → **New +** → **Web Service**.
2. Connect GitHub repository **`amnkmr61-ai/Abc-Rummy`** and select branch **`main`**.
3. Configure service settings:
   - **Name:** `abc-rummy-games-api`
   - **Root Directory:** `backend`
   - **Runtime / Language:** `Python 3` *(or `Docker` — both work because `Root Directory` is `backend`)*
   - If **Python 3**:
     - **Build Command:** `pip install -r requirements.txt`
     - **Start Command:** `uvicorn server:app --host 0.0.0.0 --port $PORT`
   - **Health Check Path:** `/api/health`
4. Add **Environment Variables** (see `backend/.env.example`):
   - `DB_NAME`: `abcrummygames`
   - `MONGO_HOST`, `MONGO_USER`, `MONGO_PASSWORD` *(or a properly URL-encoded `MONGO_URL`)*
   - `JWT_SECRET`: long random string (64+ hex characters)
   - `ADMIN_EMAIL`: your admin email
   - `ADMIN_PASSWORD`: your admin password
   - `CORS_ORIGINS`: `*` temporarily (update to your exact Vercel URL in Section D)
5. Click **Create Web Service**.
6. Verify deployment:
   - Check Render **Logs** for clean Uvicorn startup without `MONGO_URL` or env errors.
   - Open `https://<your-render-service>.onrender.com/api/health` and confirm HTTP `200` with `{"status":"ok","database":"connected"}`.

---

## C. Vercel Frontend Setup

1. Open [Vercel Dashboard](https://vercel.com/new) → **Import Git Repository** → select **`amnkmr61-ai/Abc-Rummy`**.
2. Configure **Project Settings**:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Create React App`
   - **Build Command:** `yarn install --frozen-lockfile && yarn build`
   - **Output Directory:** `build`
3. Add **Environment Variable** (Production):
   - **Name:** `REACT_APP_BACKEND_URL`
   - **Value:** `https://<your-render-service>.onrender.com` *(no trailing slash)*
4. Click **Deploy**.
5. Verify routes after deploy:
   - `/` loads apps from Render API.
   - Direct refresh on `/new-apps`, `/game/category/yono-games`, `/game/<slug>`, and `/admin` loads without 404 (handled by `frontend/vercel.json`).
   - Unknown routes (e.g. `/does-not-exist`) render the 404 page with `noindex, nofollow`.

---

## D. Connect Frontend & Backend (CORS & Auth Cookies)

Because the frontend (`https://<your-app>.vercel.app`) and backend (`https://<your-api>.onrender.com`) are on separate origins and use `withCredentials: true` HTTP-only cookies:

1. In Render → **Environment**, set:
   - `CORS_ORIGINS` = `https://<your-app>.vercel.app` *(exact origin, no trailing slash; comma-separated if adding a custom domain)*.
2. Save changes so Render redeploys.
3. Test `/admin` login, app reordering, SEO CRUD, and logout on your live Vercel URL.

---

## E. Optional Custom Domain Setup

1. **Frontend (Vercel):** Project → **Settings** → **Domains** → add `abcrummygames.com` (and `www.abcrummygames.com`) and configure the DNS records Vercel provides.
2. **Backend (Render, optional):** Service → **Settings** → **Custom Domains** → add `api.abcrummygames.com` if you want same-site cookies.
3. **Update CORS & Frontend Env:**
   - Update `CORS_ORIGINS` on Render to include your custom frontend domain (e.g. `https://abcrummygames.com,https://www.abcrummygames.com`).
   - If you add a custom API domain, update `REACT_APP_BACKEND_URL` on Vercel and redeploy.
