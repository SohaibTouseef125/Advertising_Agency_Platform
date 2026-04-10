# ADVERTISING AGENCY

## **FULL STACK DEVELOPER**

## **CANDIDATE SKILLS ASSESSMENT**

**Duration:** 4 Hours
**Total Score:** 100 pts
**Pass Mark:** 70 pts

| Candidate Name: __________________________ | Date: __________________________ |
| ------------------------------------------ | -------------------------------- |
| GitHub / Portfolio URL: ________________   | Assessor: ______________________ |

---

## Overview

This assessment evaluates your ability to design and build modern full-stack web applications relevant to an advertising agency's digital product needs. You will be tested on frontend, backend, database, API integration, and AI tool usage.

---

# SECTION 1 — Frontend Development

Build responsive, performant, and visually impressive interfaces that meet advertising industry standards.

---

## Task 1.1 — Campaign Dashboard UI (React + Tailwind)

### BRIEF

Build a Campaign Performance Dashboard for an advertising agency. The dashboard displays live campaign metrics for multiple clients. It must be built in React with clean, professional UI design.

### Required Components:

* Sidebar navigation: clients list, campaign list, settings
* KPI cards: Impressions, Clicks, CTR, Conversions, Spend, ROAS
* Line chart: 30-day performance trend (use Recharts or Chart.js)
* Campaign table: sortable, filterable, with status badges
* Date range picker with preset ranges (Last 7d, 30d, 90d, Custom)

### Technical Requirements:

* React 18+ with hooks only (no class components)
* Fully responsive (1440px, 1024px, 768px)
* Dark mode toggle (persist in localStorage)
* Mock data must come from local JSON (no hardcoded JSX)

### Example Mock Data:

```json
{
  "campaigns": [
    {
      "id": "c001",
      "name": "Lumiere Summer Launch",
      "client": "Lumiere Skincare",
      "status": "active",
      "budget": 50000,
      "spend": 32450,
      "impressions": 2400000,
      "clicks": 48000,
      "conversions": 1200
    }
  ]
}
```

---

## Task 1.2 — AI-Assisted Creative Brief Builder

### BRIEF

Build a multi-step form for campaign brief creation and integrate with AI API.

### Form Steps:

1. Client details (name, industry, website, competitors)
2. Campaign objective, audience, budget
3. Creative preferences (tone, imagery, colors, do’s & don’ts)
4. Review & submit

### AI Output Must Include:

* Campaign title suggestion
* 3 headline options
* Tone of voice guide
* Recommended channels + budget split
* Visual direction description

### Extra Feature:

* Export output as PDF (jsPDF / html2canvas)

---

# SECTION 2 — Backend Development

Build secure and scalable APIs.

---

## Task 2.1 — Campaign Management REST API

### Required Endpoints:

* GET /campaigns
* POST /campaigns
* GET /campaigns/:id
* PUT /campaigns/:id
* DELETE /campaigns/:id (soft delete)
* POST /auth/login (JWT)

### Technical Requirements:

* Node.js (Express) or Python (FastAPI)
* PostgreSQL (include schema.sql)
* JWT authentication
* Input validation
* Rate limiting (100 req/min/IP)
* Provide Postman or OpenAPI spec

---

## Task 2.2 — AI Content Generation Microservice

### Endpoints:

* POST /generate/copy
* POST /generate/social
* POST /generate/hashtags
* GET /health

### Requirements:

* Dockerfile + docker-compose.yml
* Env variables for API keys
* Logging with request IDs
* SSE streaming for copy generation

---

## Task 2.3 — Real-Time Notification System

### Requirements:

* WebSocket server (Socket.io / WS)
* Alert rule engine
* React notification UI
* Store alerts in PostgreSQL

---

# SECTION 3 — Speed & Practical Tasks

| #  | Task                     | Stack      | Time   | Score   |
| -- | ------------------------ | ---------- | ------ | ------- |
| Q1 | Debug Express API        | Node.js    | 20 min | ___ /10 |
| Q2 | useDebounce Hook         | React      | 10 min | ___ /10 |
| Q3 | SQL Query (Top ROAS)     | PostgreSQL | 15 min | ___ /10 |
| Q4 | Optimize React Component | React      | 15 min | ___ /10 |
| Q5 | AI CRUD Scaffold         | AI Tool    | 10 min | ___ /10 |

---

# EVALUATOR SCORING SHEET

| Criteria             | Max Points | Score |
| -------------------- | ---------- | ----- |
| Dashboard UI Quality | 15         | ___   |
| Visualization & UX   | 5          | ___   |
| AI Form UX           | 10         | ___   |
| AI Integration       | 5          | ___   |
| API Design           | 10         | ___   |
| Database Design      | 5          | ___   |
| Microservice Quality | 10         | ___   |
| WebSocket System     | 10         | ___   |
| Speed Tasks          | 30         | ___   |

---

## TOTAL SCORE: ___ / 100

## RECOMMENDATION: HIRE / HOLD / REJECT

---

## Evaluator Notes:

---

---

---

---

**CONFIDENTIAL — FOR INTERNAL USE ONLY**
