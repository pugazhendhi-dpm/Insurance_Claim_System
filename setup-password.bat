@echo off
REM MySQL Password Recovery Helper

echo.
echo ========================================
echo MySQL Password Entry
echo ========================================
echo.
echo The database setup requires the MySQL root password.
echo.
echo If you don't know the password, you can:
echo 1. Reset it using: mysql_secure_installation
echo 2. Check your MySQL installation notes
echo.

set /p MYSQL_PASS="Enter MySQL root password: "

REM Write to .env file
(
echo # Database Configuration
echo DB_HOST=localhost
echo DB_USER=root
echo DB_PASSWORD=%MYSQL_PASS%
echo DB_NAME=insurance_db
echo.
echo # JWT Configuration
echo JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
echo JWT_EXPIRES_IN=7d
echo.
echo # Server Configuration
echo PORT=5000
echo NODE_ENV=development
) > backend\.env

echo.
echo Credentials saved to backend\.env
echo.
echo Running database setup...
cd backend
node setup-db.js
pause
