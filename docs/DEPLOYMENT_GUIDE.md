# Deployment Guide

This guide covers deploying the HireUp platform using modern PaaS providers.

## MongoDB Atlas Setup
Before deploying the applications, you must set up a cloud database.
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Under "Network Access", allow access from anywhere (`0.0.0.0/0`) since PaaS IPs are dynamic.
3. Under "Database Access", create a database user with a password.
4. Get your connection string (URI). Replace `<password>` with your user's password.

## 1. Deploying to Render.com (Recommended)

Render is highly recommended as we have provided a `render.yaml` Blueprint file.

1. Create a Render account and connect your GitHub repository.
2. In the Render Dashboard, click **New > Blueprint**.
3. Select your repository. Render will automatically read the `render.yaml` file in the root.
4. Render will prompt you to provide values for the sync=false environment variables:
   - `MONGO_URI`: Your MongoDB Atlas URI.
   - `GEMINI_API_KEY`: Your Gemini API key.
5. Click **Apply**. Render will automatically provision and deploy both the Node.js backend and the Python FastAPI service.

## 2. Deploying to Railway.app

1. Connect your GitHub account to Railway.
2. Click **New Project > Deploy from GitHub repo**.
3. Railway will usually detect the mono-repo structure. If it doesn't, you may need to define custom build commands or deploy the `/backend` and `/ai` folders as separate services within the same project.
4. Add the necessary Environment Variables (`MONGO_URI`, `JWT_SECRET`, `GEMINI_API_KEY`) under the Variables tab for both services.

## 3. Deploying to Vercel (Backend Only)

*Note: Vercel is optimized for Serverless functions. While Express can run on Vercel via serverless wrappers, it is not recommended for heavy long-running tasks or WebSocket integrations. The Python ML service is better suited for Render or Railway.*

1. Create a `vercel.json` in the `/backend` directory.
2. Configure rewrites to route all traffic to `server.js`.
3. Import the `/backend` folder into Vercel and supply the `MONGO_URI` environment variable.
