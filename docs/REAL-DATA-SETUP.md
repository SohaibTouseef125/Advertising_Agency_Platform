# 🚀 REAL DATA Setup - Step by Step

## Current Status:
- ❌ **Backend**: Not running (needs database + npm install)
- ❌ **Database**: Not setup
- ✅ **Frontend**: Running with DUMMY data
- ✅ **Frontend Code**: Ready for REAL API

---

## 📋 What You'll Get with Real Data:

| Feature | Dummy Data | Real Data |
|---------|-----------|-----------|
| Campaigns | Static JSON | ✅ Database (editable) |
| Users | Mock login | ✅ Real JWT auth |
| KPIs | Calculated | ✅ Live from DB |
| Charts | Demo data | ✅ Real metrics |
| CRUD | ❌ No | ✅ Create/Update/Delete |
| Alerts | Demo alerts | ✅ Real-time WebSocket |
| AI | Mock responses | ✅ OpenRouter AI |

---

## 🎯 3 Simple Steps:

### **Step 1: Install Backend Dependencies** (2 min)

Open terminal in project folder:

```bash
cd /mnt/d/assigements/backend
npm install
```

Wait for it to complete (~1-2 minutes).

---

### **Step 2: Setup Database** (Choose ONE)

#### **Option A: Using Docker** (Recommended - Easiest!)

```bash
# 1. Start PostgreSQL container
docker run -d \
  --name agency-db \
  -e POSTGRES_DB=advertising_agency \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  postgres:15-alpine

# 2. Wait 10 seconds
sleep 10

# 3. Import schema with real seed data
docker exec -i agency-db psql -U postgres -d advertising_agency < /mnt/d/assigements/database/schema.sql
```

**That's it!** Database ready hai.

---

#### **Option B: Using PostgreSQL** (If already installed)

```bash
# 1. Create database
createdb advertising_agency

# 2. Import schema (includes seed data)
psql advertising_agency < /mnt/d/assigements/database/schema.sql
```

---

#### **Option C: No Database?** (Still works with demo mode)

Agar database setup nahi karna, toh bhi frontend chalega dummy data ke saath.

---

### **Step 3: Configure & Start Backend** (1 min)

```bash
# Go to backend
cd /mnt/d/assigements/backend

# Create .env file
cat > .env << EOF
NODE_ENV=development
PORT=5000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=advertising_agency
DB_USER=postgres
DB_PASSWORD=postgres

# JWT
JWT_SECRET=my-super-secret-jwt-key-for-development
JWT_EXPIRES_IN=7d

# Rate Limiting
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=100

# OpenRouter AI (Optional)
OPENROUTER_API_KEY=
AI_MODEL=mistralai/mistral-7b-instruct:free
EOF

# Start backend
npm run dev
```

**You should see:**
```
✓ Database connected
✓ Server running on port 5000
✓ Environment: development
✓ API: http://localhost:5000/api
```

---

## ✅ Test Real Data:

### **1. Test Health:**
```bash
curl http://localhost:5000/health
```

### **2. Login (Get Real JWT Token):**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@agency.com","password":"password123"}'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "uuid-here",
      "email": "demo@agency.com",
      "fullName": "Demo User",
      "role": "admin"
    }
  }
}
```

### **3. Get REAL Campaigns:**
```bash
# Replace YOUR_TOKEN with the token from step 2
curl http://localhost:5000/api/campaigns \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**You'll see REAL campaigns from database:**
- Lumiere Summer Launch
- Q3 SaaS Growth Campaign
- Healthy Eating Initiative
- etc.

### **4. Create NEW Campaign:**
```bash
curl -X POST http://localhost:5000/api/campaigns \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Real Campaign",
    "client_id": "CLIENT_UUID_FROM_DB",
    "budget": 10000,
    "objective": "Brand Awareness"
  }'
```

---

## 🎯 Now Frontend Will Show Real Data:

1. **Refresh browser** (http://localhost:3000)
2. Frontend will call REAL API
3. **All data from PostgreSQL database**
4. Login, create, update, delete - sab kaam karega!

---

## 📊 Real Data in Database:

### **Users:**
- demo@agency.com / password123

### **Clients (3):**
1. Lumiere Skincare (Beauty & Skincare)
2. TechFlow Analytics (Technology)
3. GreenPlate Meals (Food & Beverage)

### **Campaigns (5+):**
1. Lumiere Summer Launch - Active, $50k budget
2. Q3 SaaS Growth Campaign - Active, $75k budget
3. Healthy Eating Initiative - Active, $35k budget
4. Holiday Gift Sets Promo - Paused, $25k budget
5. Product Launch - AI Features - Draft, $100k budget

### **Performance Metrics:**
- 30 days of real data for Campaign c001
- Impressions, clicks, conversions, spend, revenue

### **Alerts:**
- CTR low alerts
- Budget exceeded alerts
- Milestone alerts

---

## 🔧 Verify Data in Database:

```bash
# Check users
psql advertising_agency -c "SELECT email, full_name, role FROM users;"

# Check clients
psql advertising_agency -c "SELECT name, industry FROM clients;"

# Check campaigns
psql advertising_agency -c "SELECT name, status, budget FROM campaigns;"

# Or with Docker
docker exec -it agency-db psql -U postgres -d advertising_agency -c "SELECT name, status, budget FROM campaigns;"
```

---

## 🚨 Troubleshooting:

### "Cannot connect to database"
```bash
# Check if PostgreSQL is running
pg_isready -h localhost -p 5432

# Or check Docker
docker ps | grep agency-db
```

### "npm install failed"
```bash
# Clear cache and retry
cd backend
rm -rf node_modules package-lock.json
npm install
```

### "Port 5000 already in use"
```bash
# Kill existing process
lsof -ti:5000 | xargs kill -9
# Windows: netstat -ano | findstr :5000
```

### "Frontend still showing dummy data"
1. Check browser console (F12) for errors
2. Verify backend is running: `curl http://localhost:5000/health`
3. Check network tab - API calls should go to `localhost:5000`
4. Hard refresh: `Ctrl + Shift + R`

---

## ✅ Checklist - Real Data Working:

- [ ] Backend dependencies installed (`npm install`)
- [ ] Database running (PostgreSQL or Docker)
- [ ] Schema imported (`schema.sql`)
- [ ] `.env` file created
- [ ] Backend started (`npm run dev`)
- [ ] Health endpoint responds (`/health`)
- [ ] Login works (get JWT token)
- [ ] Campaigns API returns data
- [ ] Frontend refreshed
- [ ] Dashboard shows REAL data

---

## 🎉 Success Indicators:

### Backend Terminal:
```
✓ PostgreSQL connected successfully
✓ Server running on port 5000
✓ API: http://localhost:5000/api
```

### Browser Console (F12):
```
No errors
API calls to localhost:5000 successful (200 OK)
```

### Dashboard Shows:
- ✅ Real campaign names
- ✅ Actual budget numbers
- ✅ Live KPI calculations
- ✅ Working charts with real data
- ✅ Sortable/filterable table
- ✅ Login functionality

---

**Once backend is running, frontend AUTOMATICALLY switches from dummy to real data!** 🚀
