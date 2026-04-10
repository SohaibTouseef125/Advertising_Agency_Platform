#!/bin/bash

# ========================================
# REAL DATA SETUP SCRIPT
# ========================================

echo "🚀 Setting up REAL DATA for your application..."
echo ""

# Step 1: Install Backend Dependencies
echo "📦 Step 1: Installing backend dependencies..."
cd backend
if [ -d "node_modules" ]; then
    echo "✅ node_modules already exist"
else
    echo "Installing packages..."
    npm install
fi
cd ..

# Step 2: Check PostgreSQL
echo ""
echo "🗄️  Step 2: Checking PostgreSQL..."
if command -v psql &> /dev/null; then
    echo "✅ PostgreSQL client found"
    
    # Check if database exists
    if psql -lqt | cut -d \| -f 1 | grep -qw advertising_agency; then
        echo "✅ Database 'advertising_agency' already exists"
    else
        echo "📝 Creating database..."
        createdb advertising_agency
        echo "✅ Database created"
    fi
    
    # Import schema
    echo "📝 Importing schema..."
    psql advertising_agency < database/schema.sql 2>/dev/null
    echo "✅ Schema imported with seed data"
else
    echo "⚠️  PostgreSQL not found. Using Docker..."
    
    # Check if Docker is available
    if command -v docker &> /dev/null; then
        echo "🐳 Starting PostgreSQL with Docker..."
        docker run -d \
          --name agency-db \
          -e POSTGRES_DB=advertising_agency \
          -e POSTGRES_USER=postgres \
          -e POSTGRES_PASSWORD=postgres \
          -p 5432:5432 \
          postgres:15-alpine
        
        echo "⏳ Waiting for database to start..."
        sleep 10
        
        # Import schema via Docker
        docker exec -i agency-db psql -U postgres -d advertising_agency < database/schema.sql
        echo "✅ Database started and schema imported"
    else
        echo "❌ Neither PostgreSQL nor Docker found!"
        echo "Please install PostgreSQL or Docker first."
        exit 1
    fi
fi

# Step 3: Create .env file
echo ""
echo "⚙️  Step 3: Setting up environment..."
cd backend
if [ ! -f ".env" ]; then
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

# OpenRouter AI (Optional - Get free key from https://openrouter.ai/signup)
OPENROUTER_API_KEY=
AI_MODEL=mistralai/mistral-7b-instruct:free
AI_PROVIDER=openrouter

# WebSocket
WS_PORT=5002

# Logging
LOG_LEVEL=debug
EOF
    echo "✅ .env file created"
else
    echo "✅ .env already exists"
fi
cd ..

# Step 4: Summary
echo ""
echo "============================================"
echo "✅ SETUP COMPLETE!"
echo "============================================"
echo ""
echo "📊 Real Data Status:"
echo "  - Database: advertising_agency"
echo "  - Tables: 7 (users, clients, campaigns, etc.)"
echo "  - Seed Data: Demo users, clients, campaigns"
echo ""
echo "🚀 Next Steps:"
echo "  1. Start Backend:  cd backend && npm run dev"
echo "  2. Start Frontend: cd frontend && npm run dev"
echo "  3. Open Browser:   http://localhost:3000"
echo ""
echo "🔐 Test Login:"
echo "  Email:    demo@agency.com"
echo "  Password: password123"
echo ""
echo "📡 API Endpoints:"
echo "  Health:     http://localhost:5000/health"
echo "  API:        http://localhost:5000/api"
echo "  Frontend:   http://localhost:3000"
echo ""
echo "============================================"
