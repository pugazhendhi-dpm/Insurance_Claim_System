# 🛡️ Insurance Claim Processing System

A full-stack web application for managing insurance policies, claims, and payments. Built with **Node.js/Express** backend, **vanilla HTML/CSS/JavaScript** frontend, and **MySQL** database.

## 📋 Features

### For Users
- ✅ User registration and login with JWT authentication
- ✅ Browse insurance policies by category
- ✅ Add/remove policies from shopping cart
- ✅ Process payments and track transactions
- ✅ File insurance claims
- ✅ View claim status (Pending/Approved/Rejected)
- ✅ View payment history

### For Admins
- ✅ View and manage all user claims
- ✅ Approve/Reject claims
- ✅ Add and manage insurance policies
- ✅ View all users and payments
- ✅ Dashboard with system statistics

## 🏗️ Project Structure

```
mp_fsd/
├── backend/
│   ├── config/
│   │   └── db.js                 # MySQL connection pool
│   ├── middleware/
│   │   └── auth.js               # JWT authentication & admin guard
│   ├── controllers/
│   │   ├── authController.js     # User auth (register, login, getMe)
│   │   ├── policyController.js   # Policy CRUD operations
│   │   ├── cartController.js     # Shopping cart management
│   │   ├── claimController.js    # Claim submission & management
│   │   ├── paymentController.js  # Payment processing
│   │   └── adminController.js    # Admin user management
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   ├── policyRoutes.js       # Policy endpoints
│   │   ├── cartRoutes.js         # Cart endpoints
│   │   ├── claimRoutes.js        # Claim endpoints
│   │   ├── paymentRoutes.js      # Payment endpoints
│   │   └── adminRoutes.js        # Admin endpoints
│   ├── server.js                 # Express server setup
│   ├── package.json              # Backend dependencies
│   └── .env.example              # Environment variables template
├── database/
│   └── schema.sql                # MySQL database schema
└── frontend/
    ├── index.html                # Login/Register page
    ├── dashboard.html            # User dashboard
    ├── policies.html             # Browse policies page
    ├── cart.html                 # Shopping cart page
    ├── claims.html               # Claims management page
    ├── admin.html                # Admin panel
    ├── script.js                 # Shared frontend utilities
    ├── app.js                    # Old auth script (kept for reference)
    └── style.css                 # Global styling

```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v14+)
- **MySQL** (v5.7+)
- **npm** (comes with Node.js)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` with your database credentials:**
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=yourpassword
   DB_NAME=insurance_db
   JWT_SECRET=your_super_secret_jwt_key_change_this
   JWT_EXPIRES_IN=7d
   PORT=5000
   NODE_ENV=development
   ```

5. **Set up database:**
   ```bash
   mysql -u root -p < ../database/schema.sql
   ```
   Or use MySQL GUI and run the SQL file.

6. **Start the backend server:**
   ```bash
   npm start
   ```
   Server will run on `http://localhost:5000`

   *For development with auto-reload:*
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Start a local server:**
   - Using Python 3:
     ```bash
     python -m http.server 8000
     ```
   - Using Node (http-server):
     ```bash
     npm install -g http-server
     http-server
     ```
   - Or use VS Code's Live Server extension

3. **Access the application:**
   - Open `http://localhost:8000` (or `http://localhost:3000` with Live Server)

## 📊 Database Schema

### Users
- `user_id` - Primary Key
- `name` - User full name
- `email` - Email (unique)
- `password` - Bcrypt hashed
- `role` - 'user' or 'admin'
- `created_at` - Timestamp

### Policies
- `policy_id` - Primary Key
- `title` - Policy name
- `description` - Details
- `premium` - Annual premium amount
- `category` - Health/Vehicle/Life/Home/Travel
- `coverage` - Coverage amount
- `duration` - Coverage period
- `is_active` - Soft delete flag

### Cart & Cart_Items
- Relationship: User → Cart → Cart_Items → Policies
- Tracks user shopping carts and selected policies

### Claims
- `claim_id` - Primary Key
- `user_id` - Foreign Key (Users)
- `policy_id` - Foreign Key (Policies)
- `status` - Pending/Approved/Rejected
- `description` - Claim reason
- `doc_url` - Document URL
- `claim_date` - Submission timestamp

### Payments
- `payment_id` - Primary Key
- `user_id` - Foreign Key (Users)
- `amount` - Payment amount
- `payment_status` - Success/Pending/Failed
- `transaction_id` - Unique transaction ID
- `method` - Payment method (Online/etc)
- `date` - Payment timestamp

## 🔑 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user (returns JWT token)
- `GET /me` - Get logged-in user info (protected)

### Policies (`/api/policies`)
- `GET /` - List all active policies
- `GET /:id` - Get policy details
- `POST /` - Add policy (admin only)
- `PUT /:id` - Update policy (admin only)
- `DELETE /:id` - Deactivate policy (admin only)

### Cart (`/api/cart`)
- `GET /` - Get user's cart (protected)
- `POST /add` - Add policy to cart (protected)
- `DELETE /remove` - Remove from cart (protected)
- `PUT /update` - Update cart quantity (protected)

### Claims (`/api/claims`)
- `GET /` - Get user's claims (protected)
- `POST /` - Submit new claim (protected)
- `PUT /:id` - Update claim status (admin only)

### Payments (`/api/payment`)
- `POST /checkout` - Process payment (protected)
- `GET /history` - Get payment history (protected)

### Admin (`/api/admin`)
- `GET /users` - List all users (admin only)
- `GET /policies` - List all policies (admin only)
- `POST /policies` - Add policy (admin only)
- `PUT /claim/:id` - Update claim status (admin only)
- `GET /payments` - List all payments (admin only)

## 🧑‍💻 Sample Credentials

The database comes pre-populated with sample data:

**Admin User:**
- Email: `admin@insurance.com`
- Password: `admin123`

**Regular Users:**
- Email: `ravi@example.com` | Password: `admin123`
- Email: `priya@example.com` | Password: `admin123`

## 🔒 Security Features

- ✅ **JWT Authentication** - Token-based auth with 7-day expiry
- ✅ **Password Hashing** - Bcryptjs for secure password storage
- ✅ **Role-Based Access Control** - Admin vs User permissions
- ✅ **Protected Routes** - Middleware validates tokens
- ✅ **CORS Enabled** - Safe cross-origin requests

## 🎨 Frontend Features

- **Responsive Design** - Works on desktop, tablet, mobile
- **Modern UI** - Clean, professional styling with Satoshi font
- **Real-time Updates** - Dynamic data loading via API calls
- **Status Badges** - Visual indicators for claim status
- **Filter & Search** - Browse policies by category and price
- **Error Handling** - User-friendly error messages

## 📝 Common Tasks

### Reset Database
```bash
mysql -u root -p insurance_db < ../database/schema.sql
```

### View Backend Logs
Check the terminal where `npm start` is running

### Change API Port
Edit `backend/.env` and set different `PORT`

### Add New Policy Category
1. Edit `database/schema.sql` - Update the ENUM in Policies table
2. Recreate the database
3. Update frontend options in `admin.html`

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **"Cannot connect to database"** | Check DB credentials in `.env`, ensure MySQL is running |
| **"401 Invalid token"** | Clear localStorage, login again |
| **CORS errors** | Ensure backend is running on port 5000 |
| **"Policy not found"** | Verify policies exist in database with `SELECT * FROM Policies;` |
| **Payments not showing** | Check payment table schema includes `date` column |

## 🎓 For Viva/Demonstration

Key features to highlight:
1. **User Authentication Flow** - Registration → Login → JWT Token
2. **Shopping Cart** - Add policies → Calculate total → Checkout
3. **Claims Management** - File claim → Admin review → Status update
4. **Role-Based Access** - Admin panel only accessible to admins
5. **Payment Processing** - Simulate payment with transaction ID
6. **Database Relationships** - Complex joins for reports

## 📚 Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MySQL with mysql2/promise
- **Authentication**: JWT (jsonwebtoken), Bcryptjs
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Middleware**: CORS, Body Parser
- **Tools**: dotenv for environment variables

## 📄 License

This project is for educational purposes.

## 👨‍💼 Author

Created as a Full-Stack Development project demonstrating:
- RESTful API design
- Database schema design
- Authentication & Authorization
- Frontend-Backend integration
- CRUD operations
- Role-based access control

---

**Happy coding! 🚀**
