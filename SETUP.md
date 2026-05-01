# 🚀 Quick Start Guide

## Prerequisites
- Node.js (v14+)
- MySQL (v5.7+)
- npm (comes with Node.js)

---

## ⚡ 5-Minute Setup

### Step 1: Database Setup
```bash
# Open MySQL CLI
mysql -u root -p

# Run the SQL file
mysql> source path/to/database/schema.sql;
```

### Step 2: Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MySQL credentials
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=insurance_db
# JWT_SECRET=any_random_secret_string

# Start the server
npm start
# OR for development with auto-reload
npm run dev
```

The backend will start on `http://localhost:5000`

### Step 3: Frontend Setup
```bash
# Navigate to frontend
cd ../frontend

# Option A: Using Python 3
python -m http.server 8000

# Option B: Using Node (if installed globally)
npx http-server

# Option C: Using VS Code Live Server extension
# Right-click any HTML file → Open with Live Server
```

Open `http://localhost:8000` in your browser

---

## 🧪 Test the Application

### 1. Register a New User
- Go to `http://localhost:8000/index.html`
- Click "Register"
- Fill in name, email, password
- Click "Create Account"

### 2. Login
- Click "Login"
- Use credentials from step 1
- Should redirect to dashboard

### 3. Browse Policies
- Click "Policies" in navigation
- View available insurance policies
- Add a policy to cart

### 4. Checkout
- Click "Cart" in navigation
- Review items and total
- Click "Pay Now"
- Payment should complete

### 5. File a Claim
- Click "Claims" in navigation
- Click "Submit a New Claim"
- Select a policy
- Enter description
- Submit

### 6. Admin Functions (if logged in as admin)
- Use credentials: `admin@insurance.com` / `admin123`
- Click "Admin" in navigation
- View all claims, users, payments
- Approve or reject claims
- Add new policies

---

## 📌 Sample Test Data

**Admin:**
- Email: `admin@insurance.com`
- Password: `admin123`

**Users:**
- Email: `ravi@example.com`
- Email: `priya@example.com`
- Password: `admin123` (for both)

**Policies (Pre-loaded):**
- HealthGuard Basic - ₹2,500/year
- HealthGuard Premium - ₹5,000/year
- AutoShield Standard - ₹3,000/year
- AutoShield Comprehensive - ₹6,000/year
- LifeSecure Term - ₹1,200/year
- LifeSecure Endowment - ₹8,000/year

---

## 🔧 Troubleshooting

### "Cannot connect to database"
```bash
# Check MySQL is running
mysql -u root -p -e "SELECT 1;"

# Verify .env credentials
cat backend/.env
```

### "Port 5000 already in use"
```bash
# Use a different port
# Edit backend/.env
PORT=5001

# Then restart the server
npm start
```

### "CORS error" in frontend
- Make sure backend is running on port 5000
- Check the `API` variable in frontend/script.js points to `http://localhost:5000/api`

### "Token expired"
- Clear localStorage: `localStorage.clear()` in browser console
- Login again

### "Policy not found"
- Verify policies are in database:
```sql
SELECT * FROM Policies WHERE is_active = 1;
```

---

## 📊 API Testing with cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"pass123"}'

# Get policies
curl http://localhost:5000/api/policies

# Get user info (needs token)
curl -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  http://localhost:5000/api/auth/me
```

---

## 📁 File Locations

| File | Purpose |
|------|---------|
| `backend/server.js` | Main Express server |
| `backend/config/db.js` | Database connection |
| `backend/.env.example` | Environment template |
| `database/schema.sql` | Database structure |
| `frontend/index.html` | Login page |
| `frontend/script.js` | Shared utilities |

---

## ✅ Verification Checklist

- [ ] MySQL is running
- [ ] Database created with schema.sql
- [ ] Backend .env file created with correct credentials
- [ ] Backend `npm install` completed
- [ ] Backend server started (`npm start`)
- [ ] Frontend server started (Python/Node/Live Server)
- [ ] Can access `http://localhost:8000`
- [ ] Can login with sample credentials
- [ ] Can view policies
- [ ] Can add to cart
- [ ] Can checkout
- [ ] Can submit claims

---

## 🎓 Key Features to Test

1. **Authentication**
   - Register new user
   - Login with credentials
   - JWT token in localStorage
   - Session persists on page reload

2. **Shopping**
   - Browse policies by category
   - Add/remove from cart
   - See total price calculation

3. **Claims**
   - File new claim
   - View claim history
   - See status updates (as admin)

4. **Admin Panel**
   - View all claims
   - Approve/reject claims
   - Manage policies
   - View all users and payments

---

## 📞 Need Help?

1. Check the main `README.md` for detailed documentation
2. Review backend logs in terminal
3. Check browser console (F12) for frontend errors
4. Verify database connection: `mysql -u root -p insurance_db -e "SELECT COUNT(*) FROM Users;"`

**Happy coding! 🎉**
