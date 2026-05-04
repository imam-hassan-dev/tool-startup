# ConvertSaaS - 100% Free Production Architecture

This is a production-ready file conversion SaaS utilizing completely free tiers from Vercel and Render.com.

## Components

1. **Frontend**: Next.js app in `/frontend`
2. **Worker/Backend**: Express server with system dependencies in `/worker`

## Architecture Flow
User Uploads File via Next.js UI -> File is sent directly via `multipart/form-data` to the Render Worker -> Worker processes the file locally on its ephemeral disk -> Worker sends the converted file back in the HTTP response -> Worker deletes local files -> User downloads the file.

## Deployment Instructions (No Credit Card Required)

### 1. Deploy Worker to Render.com (Free Tier)
- Go to [Render.com](https://render.com) and create an account.
- Click **New +** -> **Web Service**.
- Connect your GitHub repository.
- Render will automatically detect the `Dockerfile` in the `/worker` directory (make sure to configure the Root Directory as `/worker`).
- Select the **Free** instance type.
- Click **Deploy**. Render will install all system dependencies (`ffmpeg`, `libreoffice`, etc.) and start your Express server.
- Copy your Render URL (e.g., `https://convertsaas-worker.onrender.com`).

### 2. Deploy Frontend to Vercel (Free Tier)
- Go to [Vercel.com](https://vercel.com) and create an account.
- Click **Add New** -> **Project**.
- Connect your GitHub repository and select the `/frontend` directory as the Root Directory.
- In the Environment Variables section, add:
  - `NEXT_PUBLIC_WORKER_URL`: The URL you copied from Render (e.g., `https://convertsaas-worker.onrender.com`).
- Click **Deploy**.

## Local Development

1. **Start the Worker**:
   ```bash
   cd worker
   npm install
   npm start
   ```
   The worker runs on `http://localhost:8080`.

2. **Start the Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   The frontend runs on `http://localhost:3000`. By default, it will look for the worker at `http://localhost:8080` if `NEXT_PUBLIC_WORKER_URL` is not set.
