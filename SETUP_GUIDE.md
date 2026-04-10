# 🚀 Quick Start Guide - Real Working Application

## Current Status:
✅ **Frontend**: Real API integration complete (with mock data fallback)
✅ **Backend**: All routes ready (needs database + npm install)
✅ **AI Integration**: Built into backend

---

## Step-by-Step Setup:

### **1. Install Backend Dependencies**
```bash
cd backend
npm install
```

### **2. Setup PostgreSQL Database**

**Option A: If you have PostgreSQL installed**
```bash
# Create database
createdb advertising_agency

# Import schema
psql advertising_agency < database/schema.sql
```

**Option B: Using Docker (Easiest)**
```bash
# From project root
docker run -d \
  --name agency-db \
  -e POSTGRES_DB=advertising_agency \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  postgres:15-alpine

# Wait 10 seconds, then import schema
docker exec -i agency-db psql -U postgres -d advertising_agency < database/schema.sql
```

### **3. Configure Backend Environment**

Create `backend/.env` file:
```bash
cd backend
cp .env.example .env
```

Edit `.env`:
```env
NODE_ENV=development
PORT=5000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=advertising_agency
DB_USER=postgres
DB_PASSWORD=postgres

# JWT
JWT_SECRET=my-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# Rate Limiting
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=100

# AI (Optional - will use mock responses if not set)
OPENAI_API_KEY=sk-your-key-here
AI_PROVIDER=openai
```

### **4. Start Backend**
```bash
cd backend
npm run dev
```

You should see:
```
✓ Database connected
✓ Server running on port 5000
✓ Environment: development
✓ API: http://localhost:5000/api
✓ WebSocket: http://localhost:5000
```

### **5. Start Frontend** (New Terminal)
```bash
cd frontend
npm run dev
```

You should see:
```
VITE v5.4.21  ready in 1747 ms
➜  Local:   http://localhost:3000/
```

### **6. Open Browser**
Go to: **http://localhost:3000**

---

## What You'll See:

### **With Backend Running:**
- ✅ Real data from PostgreSQL database
- ✅ Live API calls to Express server
- ✅ Real-time WebSocket notifications
- ✅ Full CRUD operations
- ✅ AI-powered creative brief generation

### **Without Backend (Fallback):**
- ✅ Demo data from mock JSON
- ✅ Full UI functionality
- ⚠️ Yellow warning banner: "Backend server start karne ke liye..."
- ✅ All charts, tables, KPIs work with demo data

---

## Test API Endpoints:

### **Health Check**
```bash
curl http://localhost:5000/health
```

### **Login (Get JWT Token)**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@agency.com","password":"password123"}'
```

### **Get Campaigns (Requires Token)**
```bash
curl http://localhost:5000/api/campaigns \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### **AI Generate Brief**
```bash
curl -X POST http://localhost:5000/generate/brief \
  -H "Content-Type: application/json" \
  -d '{
    "clientName": "Test Client",
    "industry": "Technology",
    "objective": "Brand Awareness",
    "targetAudience": "CTOs and Tech Leaders"
  }'
```

---

## Troubleshooting:

### **Frontend shows but no data?**
1. Check if backend is running: `curl http://localhost:5000/health`
2. Check browser console for errors (F12)
3. Verify database connection in backend logs

### **Database connection error?**
```bash
# Check if PostgreSQL is running
pg_isready -h localhost -p 5432

# If using Docker
docker ps | grep postgres
```

### **Port already in use?**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

---

## Features Working with Real API:

### ✅ **Dashboard**
- Real KPI calculations from database
- Live campaign metrics
- Performance trend charts
- Sortable/filterable campaign table

### ✅ **Campaigns Page**
- Real-time data from PostgreSQL
- Search with debouncing
- Status filtering
- Client information

### ✅ **Creative Brief Builder**
- Multi-step form (4 steps)
- AI integration (OpenAI/Claude or mock)
- PDF export
- Beautiful output display

### ✅ **Notifications**
- WebSocket real-time alerts
- Bell icon with unread count
- Alert dropdown
- Mark as read functionality

### ✅ **Settings**
- User profile
- Dark mode toggle
- API configuration
- Theme preferences

---

## Next Steps After Setup:

1. **Add your own data** through API or database
2. **Configure AI keys** for real content generation
3. **Set up WebSocket alerts** for campaign monitoring
4. **Deploy to production** using Docker Compose

---

**Enjoy your fully working advertising agency platform! 🎉**
