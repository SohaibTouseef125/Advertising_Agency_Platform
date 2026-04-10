# AdVision - Advertising Agency Platform

[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-green)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED)](https://www.docker.com/)

A production-ready, full-stack advertising agency platform with AI-powered campaign management, real-time analytics, and intelligent content generation.

---

## 🚀 Features

### Dashboard & Analytics
- **Real-time KPI Tracking**: Impressions, Clicks, CTR, Conversions, Spend, ROAS
- **Interactive Charts**: 30-day performance trends with Recharts
- **Campaign Management**: Sortable, filterable campaign table with status badges
- **Date Range Picker**: Preset ranges (7d, 30d, 90d) + custom date selection

### AI-Powered Tools
- **Creative Brief Builder**: Multi-step form with AI-generated campaign briefs
- **Content Generation**: Copy, social posts, and hashtag generation
- **SSE Streaming**: Real-time copy generation with OpenAI/Claude
- **PDF Export**: Print-ready campaign briefs

### Real-Time System
- **WebSocket Notifications**: Socket.io-powered alert system
- **Smart Alert Rules**: CTR thresholds, budget monitoring
- **Notification Center**: Bell icon with unread badge, dropdown UI

### Security & Performance
- **JWT Authentication**: Secure route protection
- **Rate Limiting**: 100 req/min per IP
- **SQL Injection Prevention**: Parameterized queries
- **Input Validation**: Express-validator middleware
- **React Optimization**: useDebounce, useMemo, code splitting

---

## 📁 Project Structure

```
advertising-agency-platform/
├── frontend/                 # React 18 + Tailwind + Vite
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Dashboard/   # KPI cards, charts, tables
│   │   │   ├── CreativeBrief/ # Multi-step form components
│   │   │   └── Layout/      # Sidebar, Header, Notifications
│   │   ├── context/         # React Context (Theme, Auth, Notifications)
│   │   ├── hooks/           # Custom hooks (useDebounce)
│   │   ├── pages/           # Route pages
│   │   └── App.jsx          # Main app component
│   ├── public/data/         # Mock JSON data
│   └── package.json
│
├── backend/                 # Express.js REST API + AI Integration
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── middleware/      # Auth, validation, logging
│   │   ├── routes/          # API routes (auth, campaigns, alerts)
│   │   ├── services/        # Alert checker + AI service
│   │   └── app.js           # Express app + Socket.io + AI
│   └── package.json
│
├── database/
│   ├── schema.sql           # Complete PostgreSQL schema
│   └── queries.sql          # Useful queries (ROAS, performance, etc.)
│
├── docs/
│   ├── openapi.yaml         # OpenAPI 3.0 specification
│   └── speed-task-*.md      # Speed task solutions
│
└── docker-compose.yml       # Full stack orchestration
```

---

## 🛠️ Tech Stack

### Frontend
- **React 18** with Hooks
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Framer Motion** for animations
- **Socket.io Client** for real-time updates
- **jsPDF** for PDF export
- **date-fns** for date formatting

### Backend
- **Node.js + Express** for REST API
- **PostgreSQL** for database
- **JWT** for authentication
- **Socket.io** for WebSocket server
- **express-rate-limit** for rate limiting
- **express-validator** for input validation
- **helmet** for security headers

### AI Integration (OpenRouter - FREE!)
- **OpenRouter** - Unified AI gateway (NO credit card needed!)
- **Free Models** - Mistral, Llama 3, Gemma, OpenChat
- **Get FREE API Key**: https://openrouter.ai/signup
- **SSE Streaming** - Real-time copy generation
- **Multiple Models** - Easy switching between AI providers

### Infrastructure
- **Docker + Docker Compose** for containerization
- **Nginx** for frontend serving

---

## 🚦 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 15+
- Docker & Docker Compose (optional)
- OpenAI or Anthropic API key (for AI features)

### Option 1: Docker (Recommended)

```bash
# Clone repository
git clone <repository-url>
cd advertising-agency-platform

# Set environment variables
cp backend/.env.example backend/.env
cp microservice/.env.example microservice/.env
# Edit .env files with your configuration

# Start all services
docker-compose up -d

# Services will be available at:
# - Frontend: http://localhost:3000
# - Backend API: http://localhost:5000
# - AI Microservice: http://localhost:5001
# - WebSocket: http://localhost:5002
# - PostgreSQL: localhost:5432
```

### Option 2: Local Development

#### 1. Database Setup

```bash
# Create PostgreSQL database
createdb advertising_agency

# Run schema
psql advertising_agency < database/schema.sql

# (Optional) Run seed queries
psql advertising_agency < database/queries.sql
```

#### 2. Backend + AI Service

```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your database URL, JWT secret, and AI API keys

# Start development server (includes AI routes)
npm run dev

# API will be available at http://localhost:5000
# AI routes at http://localhost:5000/generate/*
```

#### 4. Frontend

```bash
cd frontend

# Install dependencies
npm install

# Configure environment (optional)
cp .env.example .env

# Start development server
npm run dev

# Frontend will be available at http://localhost:3000
```

---

## 🔐 Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/advertising_agency
DB_HOST=localhost
DB_PORT=5432
DB_NAME=advertising_agency
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=100

# OpenRouter AI (FREE - Get key: https://openrouter.ai/signup)
OPENROUTER_API_KEY=sk-or-your-api-key-here
AI_MODEL=mistralai/mistral-7b-instruct:free
```

---


## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - User login (JWT)
- `POST /api/auth/register` - User registration

### Campaigns (Protected)
- `GET /api/campaigns` - List campaigns (filter, sort, pagination)
- `POST /api/campaigns` - Create campaign
- `GET /api/campaigns/:id` - Get campaign details
- `PUT /api/campaigns/:id` - Update campaign
- `DELETE /api/campaigns/:id` - Soft delete campaign

### Alerts (Protected)
- `GET /api/alerts` - Get alerts
- `PUT /api/alerts/:id/read` - Mark alert as read
- `PUT /api/alerts/read-all` - Mark all alerts as read
- `GET /api/alerts/unread-count` - Get unread count

### AI Content Generation (Built into Backend)
- `POST /generate/copy` - Generate copy (SSE streaming)
- `POST /generate/social` - Generate social media post
- `POST /generate/hashtags` - Generate hashtags
- `POST /generate/brief` - Generate creative brief
- `GET /generate/health` - Health check

See `docs/openapi.yaml` for full OpenAPI 3.0 specification.

---

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm run test

# Linting
npm run lint
```

---

## 📊 Database Schema

### Core Tables
- **users** - Authentication and user management
- **clients** - Client profiles and information
- **campaigns** - Campaign data and metrics (with soft delete)
- **performance_metrics** - Time-series performance data
- **alerts** - Real-time notification system
- **creative_briefs** - AI-generated campaign briefs
- **ai_generation_logs** - AI request logging

See `database/schema.sql` for complete schema with indexes and seed data.

---

## 🔒 Security Features

1. **JWT Authentication** - Protected routes with token validation
2. **Rate Limiting** - 100 requests/minute per IP
3. **SQL Injection Prevention** - Parameterized queries
4. **Input Validation** - Express-validator middleware
5. **Helmet.js** - Security headers (XSS, clickjacking, MIME sniffing)
6. **CORS Configuration** - Controlled cross-origin requests
7. **Password Hashing** - bcrypt with salt rounds
8. **Soft Deletes** - Data preservation and audit trail

---

## ⚡ Performance Optimizations

### Frontend
- **Code Splitting** - Route-based lazy loading
- **useMemo/useCallback** - Prevent unnecessary re-renders
- **useDebounce** - Reduce API calls during search (300ms)
- **React.memo** - Memoize pure components
- **Virtual Scrolling** - Ready for large datasets

### Backend
- **Database Indexing** - Optimized query performance
- **Connection Pooling** - Efficient database connections
- **Compression** - Gzip responses
- **Rate Limiting** - Prevent abuse

---

## 🎨 UI/UX Features

- **Dark Mode** - Toggle with localStorage persistence
- **Responsive Design** - 1440px, 1024px, 768px breakpoints
- **Glassmorphism** - Modern card designs with backdrop blur
- **Smooth Animations** - Framer Motion transitions
- **Status Badges** - Color-coded campaign statuses
- **Interactive Charts** - Recharts with custom tooltips
- **Professional Typography** - Inter font family

---

## 📝 Speed Tasks Solutions

All speed tasks completed with documentation:

- **Q1**: Security fixes documented in `docs/speed-task-q1-security.md`
- **Q2**: `useDebounce` hook in `frontend/src/hooks/useDebounce.js`
- **Q3**: SQL query in `database/queries.sql` (Top 5 ROAS per client)
- **Q4**: Optimization guide in `docs/speed-task-q4-optimization.md`
- **Q5**: AI-generated CRUD in `docs/speed-task-q5-ai-crud.md`

---

## 🐳 Docker Compose Services

```yaml
services:
  postgres:      # PostgreSQL database
  backend:       # Express.js API + AI integration
  frontend:      # React application
```

Run with: `docker-compose up -d`

---

## 📄 License

This project is created for assessment purposes. All rights reserved.

---

## 👨‍💻 Developer Notes

### Assessment Completion Checklist

#### Section 1 - Frontend
- ✅ Campaign Dashboard UI with React + Tailwind
- ✅ Sidebar navigation (clients, campaigns, settings)
- ✅ KPI cards (Impressions, Clicks, CTR, Conversions, Spend, ROAS)
- ✅ Line chart with Recharts (30-day trends)
- ✅ Campaign table (sortable, filterable, status badges)
- ✅ Date range picker with presets
- ✅ Dark mode with localStorage persistence
- ✅ Fully responsive (1440px, 1024px, 768px)
- ✅ AI-Assisted Creative Brief Builder (4-step form)
- ✅ PDF export with jsPDF

#### Section 2 - Backend
- ✅ REST API with all required endpoints
- ✅ JWT authentication
- ✅ PostgreSQL with schema.sql
- ✅ Input validation
- ✅ Rate limiting (100 req/min/IP)
- ✅ AI Content Generation Microservice
- ✅ Dockerfile + docker-compose.yml
- ✅ SSE streaming for copy generation
- ✅ Real-Time Notification System (Socket.io)
- ✅ Alert rules (CTR < threshold, Budget > threshold)
- ✅ React notification UI

#### Section 3 - Speed Tasks
- ✅ Q1: Debug Express API (security + SQL injection)
- ✅ Q2: useDebounce Hook (300ms)
- ✅ Q3: SQL Query (Top ROAS per client)
- ✅ Q4: Optimize React Component
- ✅ Q5: AI CRUD Scaffold

---

## 🚀 Quick Start Commands

```bash
# Install all dependencies
cd backend && npm install
cd ../frontend && npm install

# Start services (in separate terminals)
cd backend && npm run dev
cd ../frontend && npm run dev

# Or use Docker
docker-compose up -d
```

---

**Built with ❤️ for the Advertising Agency Platform**
