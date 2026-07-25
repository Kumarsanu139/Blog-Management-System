# Deployment Guide: Vercel Frontend + Render Backend

## Architecture

- **Frontend**: React + Vite → Vercel
- **Backend**: Django + PostgreSQL → Render
- **Database**: PostgreSQL → Render (included)

---

## Step 1: Deploy Backend to Render

### 1.1 Create Render Account
- Go to [render.com](https://render.com)
- Sign up with GitHub account

### 1.2 Push Backend to GitHub
```bash
git add .
git commit -m "Configure for Vercel + Render deployment"
git push origin main
```

### 1.3 Deploy to Render
1. In Render dashboard, click **"New +"** → **"Web Service"**
2. Connect your GitHub repository
3. Select the repository
4. Configure:
   - **Name**: `blog-management-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Python 3.9`
   - **Build Command**: `pip install -r requirements.txt && python manage.py migrate --noinput`
   - **Start Command**: `gunicorn config.wsgi:application`

### 1.4 Set Environment Variables in Render Dashboard

| Key | Value |
|-----|-------|
| `SECRET_KEY` | Generate: `python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"` |
| `DEBUG` | `False` |
| `ALLOWED_HOSTS` | `your-service-name.onrender.com` |
| `CORS_ALLOWED_ORIGINS` | `https://your-vercel-app.vercel.app` |
| `CSRF_TRUSTED_ORIGINS` | `https://your-vercel-app.vercel.app` |

**Note**: Render automatically provides `DATABASE_URL` for the PostgreSQL database.

---

## Step 2: Deploy Frontend to Vercel

### 2.1 Connect GitHub to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click **"New Project"**
3. Connect your GitHub repository
4. Select the repository

### 2.2 Configure Project Settings
1. **Framework Preset**: Vite
2. **Root Directory**: `frontend`
3. **Build Command**: `npm run build`
4. **Output Directory**: `dist`
5. **Install Command**: `npm install`

### 2.3 Set Environment Variables

| Key | Value |
|-----|-------|
| `VITE_API_BASE_URL` | `https://your-service-name.onrender.com/api` |

**Example**: If your Render backend is `https://blog-api.onrender.com`, use `https://blog-api.onrender.com/api`

### 2.4 Deploy
- Click **"Deploy"**
- Wait for build to complete
- Your frontend is now live!

---

## Step 3: Verify Everything Works

### 3.1 Test API Connection
1. Visit your Vercel app URL
2. Go to **Login** page
3. Check browser console for API errors
4. Try creating a test account

### 3.2 Check Render Logs
- Go to Render dashboard
- Select your backend service
- Check **Logs** tab for errors

---

## Local Development

### 3.1 Backend (Django)

```bash
# Navigate to backend
cd backend

# Copy .env.example to .env and fill in local values
cp .env.example .env

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run migrations (requires PostgreSQL running locally)
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Start development server
python manage.py runserver
```

### 3.2 Frontend (React)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on `http://localhost:5173` and API calls will go to `http://127.0.0.1:8000/api` (configured in `.env.development`)

---

## Troubleshooting

### Frontend can't connect to backend
- Check `VITE_API_BASE_URL` in Vercel environment variables
- Ensure backend CORS_ALLOWED_ORIGINS includes frontend URL
- Check Render backend logs

### Database connection error
- Ensure `DATABASE_URL` is set in Render environment
- Check PostgreSQL database is running
- Run migrations: `python manage.py migrate`

### Static files not loading
- Backend doesn't serve static files in production
- Use Render's built-in CDN or AWS S3

### CORS errors
- Update `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS` in backend environment variables
- Format: `https://your-vercel-app.vercel.app` (no trailing slash)

---

## File Structure

```
blog-management-system/
├── backend/
│   ├── render.yaml          # Render deployment config
│   ├── .env.example         # Environment variables template
│   ├── requirements.txt      # Python dependencies
│   ├── manage.py
│   ├── config/
│   │   ├── settings.py      # Django settings
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── accounts/
│   └── blog/
│
├── frontend/
│   ├── vercel.json          # Vercel deployment config
│   ├── .env.example         # Environment variables template
│   ├── .env.development     # Dev environment
│   ├── .env.production      # Production environment
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── api/
│       │   └── client.js    # API client (points to Render)
│       └── ...
│
└── .gitignore
```

---

## Useful Links

- [Render Documentation](https://render.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Django Deployment Guide](https://docs.djangoproject.com/en/stable/howto/deployment/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
