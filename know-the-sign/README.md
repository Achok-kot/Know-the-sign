# Know the Sign — Fullstack

## Stack
| Layer    | Tech                        |
|----------|-----------------------------|
| Frontend | React + Vite + Tailwind     |
| API      | Node.js + Express           |
| Database | PostgreSQL 16               |
| Infra    | Docker + Docker Compose     |

## Run with Docker (recommended)

```bash
docker compose up --build
```

| Service  | URL                        |
|----------|----------------------------|
| Frontend | http://localhost           |
| API      | http://localhost:4000      |

## Run locally (without Docker)

### 1. Start PostgreSQL and create the DB
```bash
psql -U postgres -c "CREATE USER kts WITH PASSWORD 'kts';"
psql -U postgres -c "CREATE DATABASE kts OWNER kts;"
psql -U kts -d kts -f init.sql
```

### 2. Start the API
```bash
cd kts-api
npm install
npm run dev
```

### 3. Start the frontend
```bash
cd kts-react
npm install
npm run dev
```

## API Endpoints

| Method | Path             | Description                  |
|--------|------------------|------------------------------|
| GET    | /health          | Health check                 |
| POST   | /api/checks      | Save a check result          |
| GET    | /api/checks      | List last 50 checks          |
| GET    | /api/chw/stats   | Aggregated CHW dashboard data|

### POST /api/checks body
```json
{ "level": "r", "signs": ["q1","q3"], "county": "Jonglei", "lang": "en" }
```
