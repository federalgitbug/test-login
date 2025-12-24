# E-commerce login project (MERN)

This workspace contains a minimal scaffold for backend (`backend`) and frontend (`frontend`).

Next steps: install dependencies in each folder, set environment variables, then run backend and frontend.

Run backend (requires Node.js/npm):

```powershell
cd login\backend
npm install
copy .env.example .env
# Edit .env to set MONGO_URI and JWT_SECRET
npm run dev
```

Run frontend:

```powershell
cd login\frontend
npm install
npm start
```

API endpoints (local):
- POST `/api/auth/register` - body: `{name,email,phone,password}`
- POST `/api/auth/login` - body: `{identifier,password}` (identifier = email or phone)
- GET `/api/auth/me` - header `Authorization: Bearer <token>`

Quick tests (PowerShell):

Register:
```powershell
Invoke-RestMethod -Uri http://localhost:5000/api/auth/register -Method POST -Body (ConvertTo-Json @{name='Test'; email='test@example.com'; phone='9999999999'; password='pass1234'}) -ContentType 'application/json'
```

Login:
```powershell
Invoke-RestMethod -Uri http://localhost:5000/api/auth/login -Method POST -Body (ConvertTo-Json @{identifier='test@example.com'; password='pass1234'}) -ContentType 'application/json'
```

Get current user:
```powershell
#$token = '<paste token from login>'
Invoke-RestMethod -Uri http://localhost:5000/api/auth/me -Headers @{ Authorization = "Bearer $token" } -Method GET
```

If `npm` is not available, install Node.js from https://nodejs.org/ and retry.

Run backend with in-memory MongoDB (no external Mongo required):

```powershell
cd login\backend
npm install
# then on Windows PowerShell:
npm run dev:mem
```

This starts the server using `mongodb-memory-server` so you can register/login without configuring a MongoDB instance. Stop the server to discard in-memory data.

GitHub Pages deployment (frontend)

- Update `login/frontend/package.json` `homepage` value to `https://<GITHUB_USERNAME>.github.io/test-login` (replace `<GITHUB_USERNAME>`).
- Create a new GitHub repository named `test-login` and push this project to it.
- The included GitHub Action `.github/workflows/deploy-frontend.yml` builds `login/frontend` and publishes `login/frontend/build` to the `gh-pages` branch automatically on push to `main`/`master`.

Quick steps to create and push the repo (replace USERNAME):

```powershell
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<USERNAME>/test-login.git
git push -u origin main
```

After push, GitHub Actions will build and deploy the frontend. The site will be available at `https://<GITHUB_USERNAME>.github.io/test-login` once deployment finishes.
