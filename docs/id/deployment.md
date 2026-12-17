# Panduan Deployment

1. Salin `.env.example` ke `.env` dan sesuaikan variabel bila perlu.
2. Build `frontend/` (`npm run build`) dan jalankan `uvicorn app.main:app --host 127.0.0.1 --port 8000`.
3. Gunakan *reverse proxy* ber-TLS jika diakses lintas jaringan; pertahankan pemrosesan *frame* di RAM tanpa penyimpanan video.
