# infra-health-check

Health check service for infrastructure monitoring.

## GET /health

Returns:

```json
{
  "status": "ok",
  "uptime": "120s",
  "memory": {
    "rss": "30.50 MB",
    "heapUsed": "5.20 MB",
    "heapTotal": "8.00 MB"
  },
  "timestamp": "2026-02-19T12:00:00.000Z"
}
```

## Run locally

```bash
npm install
npm start
```

## Run with Docker

```bash
docker compose up --build
```

The service will be available at `http://localhost:3000/health`.
