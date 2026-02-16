# Deployment Guide

## Backend (Vercel)

1.  **Install Vercel CLI**: `npm i -g vercel`
2.  **Login**: `vercel login`
3.  **Deploy**: Run `vercel` in the root directory.
    -   Set the project name to `lyric-web-backend`.
    -   Vercel should automatically detect the `vercel.json` configuration.
4.  **Environment Variables**:
    -   Go to the Vercel Dashboard for your project -> Settings -> Environment Variables.
    -   Add `SUPABASE_URL`, `SUPABASE_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` from your local `.env`.

## Frontend (Netlify)

1.  **Install Netlify CLI**: `npm i -g netlify-cli`
2.  **Login**: `netlify login`
3.  **Build**: `cd frontend && npm run build`
4.  **Deploy**: Run `netlify deploy --prod` from the root directory (or inside `frontend` folder).
    -   If asked for publish directory, ensure it is `frontend/dist`.
5.  **Environment Variables**:
    -   Go to Netlify Dashboard -> Site Settings -> Environment Variables.
    -   Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

## Manual Deployment (GUI)

-   **Vercel**: Push your code to GitHub. Import the repository in Vercel. It should detect Python/FastAPI. Add env vars.
-   **Netlify**: Push your code to GitHub. Import the repository in Netlify. Set build command to `npm run build` and publish directory to `dist`. Add env vars.
