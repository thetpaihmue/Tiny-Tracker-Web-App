# Tiny Tracker

A tiny web app to track per-user button clicks, built with **React**, **Firebase Authentication**, **Firestore**, and a minimal **Node.js backend** deployed on **Cloud Run**.

## Live Demo

* **Frontend:** [https://tiny-tracker-f6770.web.app](https://tiny-tracker-f6770.web.app)
* **Backend API:** [https://backend-925570228554.us-central1.run.app](https://backend-925570228554.us-central1.run.app)

## Features

* Firebase Authentication (email/password)
* Per-user click tracking stored in Firestore
* Backend API for protected routes and user info
* Simple dashboard showing click count and user info
* Hosted on Firebase Hosting (frontend) and Google Cloud Run (backend)

## Tech Stack

* Frontend: React
* Backend: Node.js, Express, Firebase Admin SDK
* Database: Firestore
* Hosting: Firebase Hosting (frontend), Cloud Run (backend)
* Auth: Firebase Authentication

## Setup

1. Clone the repo:

   ```bash
   git clone https://github.com/<your-username>/tiny-tracker.git
   cd tiny-tracker
   ```

2. Install frontend dependencies:

   ```bash
   npm install
   ```

3. Install backend dependencies:

   ```bash
   cd backend
   npm install
   ```

4. Create `.env.local` in `backend` folder with your Firebase service account:

   ```env
   FIREBASE_SERVICE_ACCOUNT='{"type":"service_account", ... }'
   ```

5. Update frontend `Dashboard.js` with your **Cloud Run backend URL**.

## Run Locally

* **Frontend**:

  ```bash
  npm start
  ```
* **Backend**:

  ```bash
  cd backend
  node index.js
  ```

## Deployment

* **Frontend**: Firebase Hosting

  ```bash
  npm run build
  firebase deploy
  ```
* **Backend**: Cloud Run

  ```bash
  gcloud builds submit --tag gcr.io/<PROJECT_ID>/tiny-tracker-backend
  gcloud run deploy backend --image gcr.io/<PROJECT_ID>/tiny-tracker-backend --platform managed --region us-central1 --allow-unauthenticated
  ```

## Security Notes

* **Firestore rules** ensure only authenticated users can read/write their own click counts.
* **Backend** verifies Firebase ID tokens for all protected endpoints.

---

Next steps:

1. Save this as `README.md` in your **project root** (`tiny-tracker/`).
2. Push your project to GitHub:

   ```bash
   git add .
   git commit -m "Add README and final deployment"
   git push origin main
   ```
3. Send the **GitHub repo link** and **frontend live URL** to the recruiter.

---
