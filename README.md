# README.md

````markdown
# CIA — Code Impact Analyzer

CIA (Code Impact Analyzer) is a lightweight software analysis platform designed to analyze source code dependencies, visualize relationships between modules, and track how code changes affect a project.

The project provides a modern dashboard interface with dependency analysis, impact tracking, project history, and analytics visualization.

---

# Features

## Current Features

- Source code dependency analysis
- Upload and analyze code files
- Dependency graph visualization
- Project history tracking
- Dashboard analytics
- Change impact analysis
- Frontend and backend integration
- Modern responsive UI/UX

---

# Technology Stack

## Frontend
- React
- Vite
- Axios
- React Router
- ReactFlow
- Recharts

## Backend
- FastAPI
- Python
- Uvicorn

---

# Project Structure

```text
CIA/
│
├── backend/
│   ├── app/
│   │   ├── analyzers/
│   │   ├── api/
│   │   ├── services/
│   │   └── main.py
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── start-project.bat
├── stop-project.bat
└── README.md
````

---

# Installation Guide

## Prerequisites

Install the following software before running the project:

* Python 3.10+
* Node.js
* Git

---

# Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/software-analysis-tool.git
```

Go into the project folder:

```bash
cd software-analysis-tool
```

---

# Backend Setup

Go to backend folder:

```bash
cd backend
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

If requirements.txt does not exist:

```bash
pip install fastapi uvicorn python-multipart
```

---

# Frontend Setup

Open another terminal.

Go to frontend folder:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

---

# Running The Project

## Start Backend

```bash
cd backend
python -m uvicorn app.main:app --reload
```

Backend runs on:

```text
http://127.0.0.1:8000
```

---

## Start Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# One-Click Startup (Windows)

Double-click:

```text
start-project.bat
```

This automatically starts:

* Backend server
* Frontend server

---

# One-Click Stop

Double-click:

```text
stop-project.bat
```

---

# Example Usage

1. Open the frontend application
2. Upload a source code file
3. Analyze dependencies
4. View:

   * dependency graph
   * analytics dashboard
   * project history
   * change impact results

---

# Example Input

```python
import os
import sys
from math import sqrt
```

---

# Example Output

```json
{
  "dependencies": [
    "os",
    "sys",
    "math"
  ],
  "impact": {
    "total_dependencies": 3
  }
}
```

---

# Future Improvements

* Multi-language support
* Full project folder uploads
* Git integration
* AI-assisted impact prediction
* Real-time collaboration
* Authentication system
* Exportable reports
* Database persistence

---

# Git Workflow

## Save Changes

```bash
git add .
git commit -m "Describe changes"
git push
```

---

# Author

Bua Hosanna
