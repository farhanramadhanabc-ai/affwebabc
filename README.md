# ABC Threads AI — MVP v3 (Gemini Only)

Versi ini menggunakan **Google Gemini saja** untuk AI generation. OpenAI sudah dihapus dari dependency, backend, dan UI.

## Fitur
- Gemini BYOK (user memasukkan API key masing-masing)
- Gemini API key terenkripsi AES-256-GCM di server
- Default model: `gemini-2.5-flash`
- Generate 3–5 variasi Threads
- Custom Post tanpa AI
- Post Now melalui Threads API
- Post Schedule dengan persistent queue
- Background scheduler worker
- Post History: scheduled / publishing / published / failed

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Buka **Settings** di dashboard dan masukkan Gemini API key milik user.

Jalankan scheduler di proses terpisah:

```bash
npm run worker
```

Worker membutuhkan:

```bash
APP_URL=http://localhost:3000
CRON_SECRET=change-me
```

## Environment server

```bash
MASTER_ENCRYPTION_KEY=buat-secret-panjang-dan-random
THREADS_ACCESS_TOKEN=
THREADS_USER_ID=
CRON_SECRET=change-me
```

Gemini API key tidak perlu diletakkan di `.env`; user memasukkannya melalui Settings.

## Production
Sebelum multi-user launch, migrasikan SQLite ke PostgreSQL dan tambahkan authentication agar setiap user mempunyai Gemini key, Threads connection, schedule, dan history masing-masing.


## Railway security fix

This build pins Next.js to `15.5.21`, the current Next.js 15 Maintenance LTS security release as of August 2026.

Before deploy, generate a fresh lockfile:

```bash
npm install
```

Then commit both `package.json` and the new `package-lock.json`.

This removes the old `next@15.2.4` pin that Railway blocked for known security vulnerabilities.
