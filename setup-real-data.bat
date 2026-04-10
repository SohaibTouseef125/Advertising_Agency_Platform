@echo off
REM ========================================
REM REAL DATA SETUP - WINDOWS
REM ========================================

echo.
echo ========================================
echo   REAL DATA SETUP
echo ========================================
echo.

REM Step 1: Backend Dependencies
echo [1/3] Installing backend dependencies...
cd backend
call npm install
cd ..

REM Step 2: Environment Setup
echo.
echo [2/3] Setting up environment...
if not exist "backend\.env" (
    copy "backend\.env.example" "backend\.env"
    echo .env file created - Please edit with your database details
) else (
    echo .env already exists
)

REM Step 3: Instructions
echo.
echo ========================================
echo   MANUAL STEPS REQUIRED
echo ========================================
echo.
echo Database Setup (Choose ONE option):
echo.
echo OPTION A - Using Docker (Easiest):
echo   docker run -d --name agency-db -e POSTGRES_DB=advertising_agency -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -p 5432:5432 postgres:15-alpine
echo   Wait 10 seconds, then:
echo   docker exec -i agency-db psql -U postgres -d advertising_agency ^< database\schema.sql
echo.
echo OPTION B - Using PostgreSQL (if installed):
echo   createdb advertising_agency
echo   psql advertising_agency ^< database\schema.sql
echo.
echo Then Start Servers:
echo   Terminal 1: cd backend ^&^& npm run dev
echo   Terminal 2: cd frontend ^&^& npm run dev
echo.
echo Test Login:
echo   Email: demo@agency.com
echo   Password: password123
echo.
echo ========================================
pause
