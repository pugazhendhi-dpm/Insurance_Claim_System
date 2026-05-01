# 🏗️ System Architecture & Data Flow

## Overall Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (Browser)                       │
│  HTML5 │ CSS3 │ Vanilla JavaScript │ Local Storage (JWT)     │
│                                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐     │
│  │ index.   │  │dashboard │  │policies  │  │  cart    │     │
│  │ html     │  │.html     │  │.html     │  │.html     │     │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘     │
│       │             │             │             │            │
│  ┌──────────┐  ┌────────────────┐  ┌──────────┐             │
│  │ claims.  │  │  admin.html    │  │app.js    │             │
│  │ html     │  │ (Admin Panel)  │  │(legacy)  │             │
│  └────┬─────┘  └────┬───────────┘  └──────────┘             │
│       │             │                                         │
│       └──────────┬──┘                                         │
│              ▼▼▼▼                                             │
│        ┌──────────────┐                                       │
│        │  script.js   │ ◄─ API calls + JWT handling         │
│        │ (utilities)  │                                       │
│        └───────┬──────┘                                       │
└────────────────┼─────────────────────────────────────────────┘
                 │
              HTTPS/REST
                 │
┌────────────────▼─────────────────────────────────────────────┐
│                   BACKEND (Express.js)                        │
│            http://localhost:5000                              │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              server.js (Main Entry)                  │   │
│  │  • CORS enabled                                      │   │
│  │  • Express middleware setup                          │   │
│  │  • Route mounting                                    │   │
│  └──────────────┬───────────────────────────────────────┘   │
│                 │                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │            Middleware Layer                           │   │
│  │  ┌─────────────────────────────────────────────┐    │   │
│  │  │ auth.js                                      │    │   │
│  │  │ • protect (verify JWT)                       │    │   │
│  │  │ • adminOnly (role check)                     │    │   │
│  │  └─────────────────────────────────────────────┘    │   │
│  └──────────────┬───────────────────────────────────────┘   │
│                 │                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │          API Routes (6 Main Endpoints)               │   │
│  │                                                       │   │
│  │  /api/auth        ──► authRoutes.js                 │   │
│  │  /api/policies    ──► policyRoutes.js               │   │
│  │  /api/cart        ──► cartRoutes.js                 │   │
│  │  /api/claims      ──► claimRoutes.js                │   │
│  │  /api/payment     ──► paymentRoutes.js              │   │
│  │  /api/admin       ──► adminRoutes.js                │   │
│  └──────────────┬───────────────────────────────────────┘   │
│                 │                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │        Controllers (Business Logic Layer)             │   │
│  │                                                       │   │
│  │  • authController.js       (register, login, getMe)  │   │
│  │  • policyController.js     (CRUD policies)           │   │
│  │  • cartController.js       (manage cart)             │   │
│  │  • claimController.js      (handle claims)           │   │
│  │  • paymentController.js    (process payments)        │   │
│  │  • adminController.js      (admin operations)        │   │
│  └──────────────┬───────────────────────────────────────┘   │
│                 │                                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           Database Configuration                     │   │
│  │  • db.js - MySQL Connection Pool (10 connections)    │   │
│  │  • Using mysql2/promise for async queries            │   │
│  └──────────────┬───────────────────────────────────────┘   │
└────────────────┼────────────────────────────────────────────┘
                 │
              MySQL Protocol
                 │
┌────────────────▼─────────────────────────────────────────────┐
│              DATABASE LAYER (MySQL)                          │
│           http://localhost:3306                              │
│                                                              │
│  ┌─────────────────────────────────────────────────────┐     │
│  │  Database: insurance_db                             │     │
│  └─────────────────────────────────────────────────────┘     │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │  Users   │  │Policies  │  │  Cart    │  │ Claims   │      │
│  │          │  │          │  │          │  │          │      │
│  │ user_id  │  │policy_id │  │ cart_id  │  │claim_id  │      │
│  │ email    │  │ title    │  │ user_id  │  │ user_id  │      │
│  │password  │  │premium   │  │          │  │policy_id │      │
│  │ role     │  │category  │  │          │  │ status   │      │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘      │
│       │             │             │             │            │
│       └─────────────────────────────────────────┘            │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐                          │
│  │ Cart_Items   │  │   Payments   │                          │
│  │              │  │              │                          │
│  │cart_id       │  │payment_id    │                          │
│  │policy_id     │  │user_id       │                          │
│  │quantity      │  │amount        │                          │
│  └──────────────┘  │status        │                          │
│                    │transaction_id│                          │
│                    └──────────────┘                          │
└──────────────────────────────────────────────────────────────┘
```

---

## Data Flow Example: User Purchase Journey

```
1. USER REGISTRATION
   ┌─────────────┐
   │ index.html  │ User fills registration form
   └──────┬──────┘
          │
          ▼
   ┌─────────────────────────┐
   │ POST /api/auth/register │
   │ (email, password, name) │
   └──────┬──────────────────┘
          │
          ▼
   ┌──────────────────────────┐
   │authController.register() │ Hash password with bcryptjs
   └──────┬───────────────────┘
          │
          ▼
   ┌──────────────────┐
   │  MySQL: INSERT   │ Store user in database
   │  INTO Users      │
   └──────┬───────────┘
          │
          ▼
   ┌──────────────────┐
   │ 201 Created      │ Success response
   └──────────────────┘


2. USER LOGIN
   ┌─────────────┐
   │ index.html  │ User enters email/password
   └──────┬──────┘
          │
          ▼
   ┌──────────────────────────┐
   │ POST /api/auth/login     │
   │ (email, password)        │
   └──────┬───────────────────┘
          │
          ▼
   ┌────────────────────────┐
   │ authController.login() │ Verify credentials
   └──────┬─────────────────┘
          │
          ▼
   ┌─────────────────────────────┐
   │Generate JWT Token (7 days)  │
   │Payload: {user_id, email,    │
   │          role, name}        │
   └──────┬──────────────────────┘
          │
          ▼
   ┌────────────────────────┐
   │ localStorage.setItem   │ Store token & user
   │ ('/token', '/user')    │
   └──────┬─────────────────┘
          │
          ▼
   ┌────────────────────┐
   │ Redirect to        │
   │ dashboard.html     │
   └────────────────────┘


3. BROWSE POLICIES
   ┌──────────────────┐
   │ policies.html    │ User views policy catalog
   └────────┬─────────┘
            │
            ▼
   ┌─────────────────────────┐
   │ GET /api/policies       │ Fetch all active policies
   │ (No auth required)      │
   └────────┬────────────────┘
            │
            ▼
   ┌──────────────────────────┐
   │ policyController        │ Query all active policies
   │ .getPolicies()          │
   └────────┬─────────────────┘
            │
            ▼
   ┌──────────────────┐
   │ MySQL: SELECT    │
   │ FROM Policies    │ Get 6 policies
   │ WHERE is_active=1│
   └────────┬─────────┘
            │
            ▼
   ┌──────────────────┐
   │ Return JSON      │ Display on page
   │ [policies]       │
   └──────────────────┘


4. ADD TO CART & CHECKOUT
   ┌──────────────────┐
   │ policies.html    │ User clicks "Add to Cart"
   └────────┬─────────┘
            │
            ▼
   ┌─────────────────────────────────┐
   │ POST /api/cart/add              │
   │ (policy_id, quantity)           │
   │ + JWT Token in header           │
   └────────┬────────────────────────┘
            │
            ▼
   ┌─────────────────────────┐
   │ Middleware: protect()   │ Verify JWT token
   └────────┬────────────────┘
            │
            ▼
   ┌──────────────────────────┐
   │ cartController.addToCart()│ Add item to cart
   └────────┬─────────────────┘
            │
            ▼
   ┌────────────────────────────────┐
   │ MySQL: INSERT INTO Cart_Items  │
   │ (user_id, policy_id, qty)      │
   └────────┬───────────────────────┘
            │
            ▼
   ┌──────────────────────┐
   │ cart.html            │ Show cart with total
   └────────┬─────────────┘
            │
            ▼
   ┌──────────────────────────────┐
   │ POST /api/payment/checkout   │
   │ (amount)                     │
   │ + JWT Token                  │
   └────────┬─────────────────────┘
            │
            ▼
   ┌──────────────────────────┐
   │ Middleware: protect()    │
   └────────┬─────────────────┘
            │
            ▼
   ┌─────────────────────────────┐
   │ paymentController.checkout()│ Process payment
   └────────┬────────────────────┘
            │
            ▼
   ┌──────────────────────────────────┐
   │ MySQL: INSERT INTO Payments      │
   │ (user_id, amount, transaction_id)│
   │ DELETE FROM Cart_Items (cleanup) │
   └────────┬───────────────────────┘
            │
            ▼
   ┌──────────────────────────┐
   │ Return success +          │
   │ transaction_id            │
   │ Alert: "Payment Success!" │
   └──────────────────────────┘


5. FILE CLAIM
   ┌──────────────────┐
   │ claims.html      │ User submits claim form
   └────────┬─────────┘
            │
            ▼
   ┌─────────────────────────────────┐
   │ POST /api/claims                │
   │ (policy_id, description)        │
   │ + JWT Token                     │
   └────────┬────────────────────────┘
            │
            ▼
   ┌──────────────────────────┐
   │ claimController.submit() │ Create claim
   └────────┬─────────────────┘
            │
            ▼
   ┌──────────────────────────────┐
   │ MySQL: INSERT INTO Claims    │
   │ (user_id, policy_id, status) │
   │ Default status: 'Pending'    │
   └────────┬─────────────────────┘
            │
            ▼
   ┌──────────────────────┐
   │ Return: claim_id     │
   │ Show claim in list   │
   └──────────────────────┘


6. ADMIN APPROVES CLAIM
   ┌──────────────────┐
   │ admin.html       │ Admin sees pending claim
   └────────┬─────────┘
            │
            ▼
   ┌────────────────────────────────┐
   │ Admin clicks "Approve" button   │
   └────────┬───────────────────────┘
            │
            ▼
   ┌──────────────────────────────┐
   │ PUT /api/admin/claim/:id     │
   │ (status: 'Approved')         │
   │ + JWT Token (admin only)     │
   └────────┬─────────────────────┘
            │
            ▼
   ┌──────────────────────────┐
   │ Middleware: adminOnly()  │ Verify admin role
   └────────┬─────────────────┘
            │
            ▼
   ┌────────────────────────────┐
   │ claimController            │
   │ .updateClaimStatus()       │
   └────────┬───────────────────┘
            │
            ▼
   ┌────────────────────────────────┐
   │ MySQL: UPDATE Claims           │
   │ SET status='Approved'          │
   │ WHERE claim_id=?              │
   └────────┬───────────────────────┘
            │
            ▼
   ┌──────────────────────┐
   │ Alert: "Approved!"   │
   │ User sees in claims  │
   └──────────────────────┘
```

---

## Request/Response Cycle

```
CLIENT REQUEST:
┌──────────────────────────────┐
│ POST /api/auth/login         │
│ Headers:                     │
│   Content-Type: application/json
│ Body:                        │
│   {"email":"...", "pwd":"..."} 
└──────────────┬───────────────┘
               │
               ▼ HTTP
         
SERVER PROCESSING:
┌──────────────────────────────┐
│ 1. Express receives request  │
│ 2. Middleware processes      │
│ 3. Router matches route      │
│ 4. Controller handles logic  │
│ 5. Query database           │
│ 6. Generate response        │
└──────────────┬───────────────┘
               │
               ▼ HTTP
               
CLIENT RESPONSE:
┌──────────────────────────────┐
│ 200 OK                       │
│ {                            │
│   "token": "eyJhbGc...",     │
│   "user": {                  │
│     "user_id": 1,            │
│     "name": "John",          │
│     "email": "john@...",     │
│     "role": "user"           │
│   }                          │
│ }                            │
└──────────────────────────────┘
```

---

## Security Flow

```
REQUEST WITH JWT:
┌─────────────────────────────────┐
│ GET /api/auth/me                │
│ Header: Authorization: Bearer   │
│         eyJhbGciOiJIUzI1NiIs... │
└────────────────┬────────────────┘
                 │
                 ▼
         ┌───────────────────┐
         │ MIDDLEWARE:       │
         │ verify JWT        │
         │ signature using   │
         │ JWT_SECRET        │
         └───────┬───────────┘
                 │
         ┌───────▼──────────────┐
         │ Token valid?          │
         └───────┬───────────────┘
           ┌─────┴─────┐
           │           │
           ▼           ▼
        YES            NO
        │              │
        ▼              ▼
    ┌─────────┐   ┌──────────┐
    │ Decode  │   │ Return   │
    │ payload │   │ 401      │
    │ Extract │   │ Unauth   │
    │ user_id │   └──────────┘
    └────┬────┘
         │
         ▼
    ┌──────────────────┐
    │ req.user =       │
    │ { user_id: 1,... }
    └────┬─────────────┘
         │
         ▼
    ┌──────────────┐
    │ Continue to  │
    │ controller   │
    └──────────────┘
```

---

This architecture ensures:
✅ **Security** - JWT tokens, bcrypt hashing, role-based access  
✅ **Scalability** - Modular design, database indexing  
✅ **Maintainability** - Clear separation of concerns  
✅ **Performance** - Connection pooling, efficient queries
