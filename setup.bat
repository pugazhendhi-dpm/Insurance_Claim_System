@echo off
REM Setup script for Insurance Claim System

echo.
echo ========================================
echo Insurance Claim System - Setup
echo ========================================
echo.

REM Get MySQL password from user
set /p MYSQL_PASS="Enter MySQL root password: "

echo.
echo [1/3] Creating database and tables...
mysql -u root -p%MYSQL_PASS% < database\schema.sql

if %errorlevel% neq 0 (
    echo ERROR: Failed to setup database
    pause
    exit /b 1
)

echo [2/3] Verifying sample data...
mysql -u root -p%MYSQL_PASS% insurance_db -e "SELECT COUNT(*) as user_count FROM Users;"

echo [3/3] Setup complete!
echo.
echo Next steps:
echo 1. Start backend: cd backend ^&^& npm start
echo 2. Start frontend: cd frontend ^&^ python -m http.server 8000
echo 3. Open http://localhost:8000
echo.
echo Test credentials:
echo   Email: admin@insurance.com
echo   Password: admin123
echo.
pause
