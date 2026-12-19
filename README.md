# TNPSC Group 4 — Learning Books & Quiz Portal

A responsive **mobile & desktop** learning website for **TNPSC Group IV** exam preparation, built with zero build tools (plain HTML5, CSS3, and JavaScript).

## Features
- **7 Core Subjects • 180 Google Drive Study Files** organized as **3D Foldable Books** (Geography, Indian Polity 35 Lessons, INM, Economics, History, Unit 5 TN Dev Admin, Unit 6 TN History, Culture & Heritage).
- **1,050 Most-Wanted MCQs** (25 unique questions per chapter/sub-topic across 42 chapters), including:
  - **Most Expected Questions (AI Exam Picks)** — 100 bonus MCQs (Tamil/Thirukkural, General Science, Current Affairs & Aptitude)
  - **தமிழ் வழி வினாடி வினா** — 25 pure Tamil-Medium MCQs
- **Bilingual (`EN | தமிழ்`) Language Switcher** for both the website UI and quizzes.
- **3D Page-Turning Flip Book Reader** with:
  - Built-in Chapter Overview & Q&A Flashcard flip pages
  - **`📂 Load PDF`** (PDF.js) to flip any downloaded PDF page-by-page
  - **`📄 Drive PDF`** inline Google Drive viewer fallback
  - Automatic server-side `/pdf?id=...` streaming proxy when run locally with `server.ps1`
- **Exam Mode & Instant Feedback Mode**, timer, shuffle, question navigator, bookmarks, wrong-answer retry, and `localStorage` progress tracking.

## Run Locally (with automatic Drive PDF Flip Book proxy)
```powershell
powershell -ExecutionPolicy Bypass -File .\server.ps1 -Port 8080
```
Then open **`http://localhost:8080/`**.

## Deploy Free on GitHub Pages
1. Create a new public repository on GitHub (e.g., `tnpsc-group4-app`).
2. Click **uploading an existing file** and drag-and-drop:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `data/` folder (all `.js` files inside)
   - `README.md`
3. Go to **Settings → Pages → Build and deployment**:
   - **Source:** Deploy from a branch
   - **Branch:** `main` / `/ (root)`
   - Click **Save**.
4. Your live link will be ready in ~1 minute at:
   `https://<your-username>.github.io/tnpsc-group4-app/`

> **Note:** On GitHub Pages (static hosting), the site works everywhere on mobile & desktop — including inline **`📄 Drive PDF`** viewing, **`📂 Load PDF`** real PDF flipping, **3D Flip Book** revision pages, and all **1,050 MCQs**. Only the local `/pdf` auto-streaming proxy requires running `server.ps1` (or deploying a small serverless proxy like Cloudflare Workers).
