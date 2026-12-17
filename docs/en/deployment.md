# Deployment Guidance

1. Copy `.env.example` to `.env` and configure variables if needed.
2. Build `frontend/` (`npm run build`) and run `uvicorn app.main:app --host 127.0.0.1 --port 8000`.
3. Place behind a TLS reverse proxy if exposed beyond localhost; keep frame decoding in RAM without disk storage.
