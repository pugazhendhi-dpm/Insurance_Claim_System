# 📡 Complete API Reference Guide

## Base URL
```
http://localhost:5000/api
```

---

## 🔐 Authentication Endpoints (`/auth`)

### 1. Register User
```
POST /auth/register
No authentication required

REQUEST:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

RESPONSE (201 Created):
{
  "message": "Registered successfully.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "user_id": 4,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}

ERRORS:
- 400: All fields are required
- 409: Email already registered
- 500: Server error
```

### 2. Login
```
POST /auth/login
No authentication required

REQUEST:
{
  "email": "john@example.com",
  "password": "securePassword123"
}

RESPONSE (200 OK):
{
  "message": "Login successful.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "user_id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}

ERRORS:
- 400: Email and password are required
- 401: Invalid email or password
- 500: Server error
```

### 3. Get Current User
```
GET /auth/me
Authentication: Required (Bearer Token)

REQUEST:
Header: Authorization: Bearer <JWT_TOKEN>

RESPONSE (200 OK):
{
  "user_id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "created_at": "2024-01-15T10:30:00Z"
}

ERRORS:
- 401: No token provided / Invalid or expired token
- 404: User not found
- 500: Server error
```

---

## 📋 Policy Endpoints (`/policies`)

### 1. Get All Policies
```
GET /policies
No authentication required

OPTIONAL QUERY PARAMS:
?category=Health
?category=Vehicle

RESPONSE (200 OK):
[
  {
    "policy_id": 1,
    "title": "HealthGuard Basic",
    "description": "Covers hospitalization, surgeries...",
    "premium": 2500,
    "category": "Health",
    "coverage": 500000,
    "duration": "1 Year",
    "is_active": 1,
    "created_at": "2024-01-10T08:00:00Z"
  },
  ...
]

ERRORS:
- 500: Server error
```

### 2. Get Single Policy
```
GET /policies/:id
No authentication required

RESPONSE (200 OK):
{
  "policy_id": 1,
  "title": "HealthGuard Basic",
  "description": "Covers hospitalization, surgeries...",
  "premium": 2500,
  "category": "Health",
  "coverage": 500000,
  "duration": "1 Year",
  "is_active": 1
}

ERRORS:
- 404: Policy not found
- 500: Server error
```

### 3. Add Policy (Admin)
```
POST /admin/policies
Authentication: Required (Admin only)

REQUEST:
Header: Authorization: Bearer <ADMIN_TOKEN>
{
  "title": "New Policy Name",
  "description": "Policy description",
  "premium": 3500,
  "category": "Health",
  "coverage": 600000,
  "duration": "2 Years"
}

RESPONSE (201 Created):
{
  "message": "Policy added.",
  "policy_id": 7
}

ERRORS:
- 400: Missing required fields (title, premium, category)
- 401: No token / Invalid token
- 403: Admin access required
- 500: Server error
```

### 4. Update Policy (Admin)
```
PUT /admin/policies/:id
Authentication: Required (Admin only)

REQUEST:
Header: Authorization: Bearer <ADMIN_TOKEN>
{
  "title": "Updated Policy Name",
  "description": "Updated description",
  "premium": 4000,
  "category": "Vehicle",
  "coverage": 700000,
  "duration": "1 Year",
  "is_active": 1
}

RESPONSE (200 OK):
{
  "message": "Policy updated."
}

ERRORS:
- 401: Unauthorized
- 403: Admin access required
- 500: Server error
```

### 5. Delete Policy (Admin - Soft Delete)
```
DELETE /admin/policies/:id
Authentication: Required (Admin only)

REQUEST:
Header: Authorization: Bearer <ADMIN_TOKEN>

RESPONSE (200 OK):
{
  "message": "Policy deactivated."
}

ERRORS:
- 401: Unauthorized
- 403: Admin access required
- 500: Server error
```

---

## 🛒 Shopping Cart Endpoints (`/cart`)

### 1. View Cart
```
GET /cart
Authentication: Required (Bearer Token)

REQUEST:
Header: Authorization: Bearer <JWT_TOKEN>

RESPONSE (200 OK):
{
  "cart_id": 5,
  "items": [
    {
      "id": 12,
      "quantity": 1,
      "policy_id": 1,
      "title": "HealthGuard Basic",
      "premium": 2500,
      "category": "Health",
      "subtotal": 2500
    },
    {
      "id": 13,
      "quantity": 2,
      "policy_id": 3,
      "title": "AutoShield Standard",
      "premium": 3000,
      "category": "Vehicle",
      "subtotal": 6000
    }
  ],
  "total": "8500.00"
}

ERRORS:
- 401: No token / Invalid token
- 500: Server error
```

### 2. Add to Cart
```
POST /cart/add
Authentication: Required (Bearer Token)

REQUEST:
Header: Authorization: Bearer <JWT_TOKEN>
{
  "policy_id": 2,
  "quantity": 1
}

RESPONSE (201 Created):
{
  "message": "Policy added to cart."
}

ERRORS:
- 400: policy_id is required
- 401: Unauthorized
- 404: Policy not found
- 500: Server error
```

### 3. Remove from Cart
```
DELETE /cart/remove
Authentication: Required (Bearer Token)

REQUEST:
Header: Authorization: Bearer <JWT_TOKEN>
{
  "policy_id": 2
}

RESPONSE (200 OK):
{
  "message": "Removed from cart."
}

ERRORS:
- 401: Unauthorized
- 500: Server error
```

### 4. Update Cart Quantity
```
PUT /cart/update
Authentication: Required (Bearer Token)

REQUEST:
Header: Authorization: Bearer <JWT_TOKEN>
{
  "policy_id": 1,
  "quantity": 3
}

RESPONSE (200 OK):
{
  "message": "Cart updated."
}

ERRORS:
- 401: Unauthorized
- 500: Server error
```

---

## 📝 Claims Endpoints (`/claims`)

### 1. Get User Claims
```
GET /claims
Authentication: Required (Bearer Token)

REQUEST:
Header: Authorization: Bearer <JWT_TOKEN>

RESPONSE (200 OK):
[
  {
    "claim_id": 1,
    "policy_title": "HealthGuard Basic",
    "category": "Health",
    "status": "Pending",
    "description": "Hospitalization claim",
    "claim_date": "2024-01-20T14:30:00Z"
  },
  {
    "claim_id": 2,
    "policy_title": "AutoShield Standard",
    "category": "Vehicle",
    "status": "Approved",
    "description": "Car accident damage",
    "claim_date": "2024-01-18T10:15:00Z"
  }
]

ERRORS:
- 401: Unauthorized
- 500: Server error
```

### 2. Submit New Claim
```
POST /claims
Authentication: Required (Bearer Token)

REQUEST:
Header: Authorization: Bearer <JWT_TOKEN>
{
  "policy_id": 1,
  "description": "Hospitalization for appendix surgery"
}

RESPONSE (201 Created):
{
  "message": "Claim submitted.",
  "claim_id": 5
}

ERRORS:
- 400: policy_id is required
- 401: Unauthorized
- 500: Server error
```

### 3. Update Claim Status (Admin)
```
PUT /admin/claim/:id
Authentication: Required (Admin only)

REQUEST:
Header: Authorization: Bearer <ADMIN_TOKEN>
{
  "status": "Approved"
}

Valid statuses: "Pending", "Approved", "Rejected"

RESPONSE (200 OK):
{
  "message": "Claim approved."
}

ERRORS:
- 400: Invalid status
- 401: Unauthorized
- 403: Admin access required
- 404: Claim not found
- 500: Server error
```

---

## 💳 Payment Endpoints (`/payment`)

### 1. Process Checkout
```
POST /payment/checkout
Authentication: Required (Bearer Token)

REQUEST:
Header: Authorization: Bearer <JWT_TOKEN>
{
  "amount": 8500.00
}

RESPONSE (201 Created):
{
  "message": "Payment successful!",
  "transaction_id": "TXN1705753200123456",
  "amount": 8500,
  "status": "Success"
}

NOTES:
- This is a simulated payment
- Cart is automatically cleared after successful payment
- Transaction ID is unique for each payment

ERRORS:
- 400: Valid amount is required
- 401: Unauthorized
- 500: Server error
```

### 2. Get Payment History
```
GET /payment/history
Authentication: Required (Bearer Token)

REQUEST:
Header: Authorization: Bearer <JWT_TOKEN>

RESPONSE (200 OK):
[
  {
    "payment_id": 1,
    "user_id": 1,
    "amount": 2500,
    "payment_status": "Success",
    "method": "Online",
    "transaction_id": "TXN1705753200111111",
    "date": "2024-01-20T15:00:00Z"
  },
  {
    "payment_id": 2,
    "user_id": 1,
    "amount": 6000,
    "payment_status": "Success",
    "method": "Online",
    "transaction_id": "TXN1705753200222222",
    "date": "2024-01-19T12:30:00Z"
  }
]

ERRORS:
- 401: Unauthorized
- 500: Server error
```

---

## 👥 Admin Endpoints (`/admin`)

### 1. Get All Users
```
GET /admin/users
Authentication: Required (Admin only)

REQUEST:
Header: Authorization: Bearer <ADMIN_TOKEN>

RESPONSE (200 OK):
[
  {
    "user_id": 1,
    "name": "Admin User",
    "email": "admin@insurance.com",
    "role": "admin",
    "created_at": "2024-01-01T00:00:00Z"
  },
  {
    "user_id": 2,
    "name": "Ravi Kumar",
    "email": "ravi@example.com",
    "role": "user",
    "created_at": "2024-01-15T08:00:00Z"
  }
]

ERRORS:
- 401: Unauthorized
- 403: Admin access required
- 500: Server error
```

### 2. Get All Payments (Admin)
```
GET /admin/payments
Authentication: Required (Admin only)

REQUEST:
Header: Authorization: Bearer <ADMIN_TOKEN>

RESPONSE (200 OK):
[
  {
    "payment_id": 1,
    "user_id": 2,
    "name": "Ravi Kumar",
    "email": "ravi@example.com",
    "amount": 2500,
    "payment_status": "Success",
    "transaction_id": "TXN1705753200111111",
    "date": "2024-01-20T15:00:00Z"
  }
]

ERRORS:
- 401: Unauthorized
- 403: Admin access required
- 500: Server error
```

---

## 📊 HTTP Status Codes

| Code | Meaning | When Used |
|------|---------|-----------|
| 200 | OK | Successful GET, PUT request |
| 201 | Created | Successful POST request |
| 400 | Bad Request | Invalid data/missing fields |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | Valid token but insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Email already exists during registration |
| 500 | Server Error | Database/server issues |

---

## 🔑 Authentication Header Format

For all protected endpoints, include:

```
Authorization: Bearer <YOUR_JWT_TOKEN>
```

Example:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxLCJlbWFpbCI6ImpvaG5AZXhhbXBsZS5jb20iLCJyb2xlIjoidXNlciIsImlhdCI6MTcwNTc1MzIwMCwiZXhwIjoxNzA2MzU4MDAwfQ.xB2kH8vF3nP9qR2sL1mN4oP5tU6vW7xY8zZ9a0b1c2
```

---

## 🧪 Example API Calls with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "pass123456"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "pass123456"
  }'
```

### Get Policies
```bash
curl http://localhost:5000/api/policies

# Filter by category
curl "http://localhost:5000/api/policies?category=Health"
```

### Add to Cart (requires token)
```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "policy_id": 1,
    "quantity": 1
  }'
```

### Checkout (requires token)
```bash
curl -X POST http://localhost:5000/api/payment/checkout \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 2500
  }'
```

### Submit Claim (requires token)
```bash
curl -X POST http://localhost:5000/api/claims \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "policy_id": 1,
    "description": "Hospitalization claim"
  }'
```

### Approve Claim (admin only)
```bash
curl -X PUT http://localhost:5000/api/admin/claim/1 \
  -H "Authorization: Bearer ADMIN_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Approved"
  }'
```

### Add Policy (admin only)
```bash
curl -X POST http://localhost:5000/api/admin/policies \
  -H "Authorization: Bearer ADMIN_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Insurance Plan",
    "description": "Comprehensive coverage",
    "premium": 4500,
    "category": "Health",
    "coverage": 1000000,
    "duration": "1 Year"
  }'
```

---

## ✅ Best Practices

1. **Always include Content-Type header**
   ```
   Content-Type: application/json
   ```

2. **Store token after login**
   ```javascript
   localStorage.setItem('token', response.token);
   ```

3. **Include token in requests**
   ```javascript
   headers: {
     'Authorization': `Bearer ${token}`
   }
   ```

4. **Handle errors gracefully**
   ```javascript
   if (!response.ok) {
     const error = await response.json();
     console.error(error.message);
   }
   ```

5. **Clear data on logout**
   ```javascript
   localStorage.clear();
   ```

---

## 🔒 Security Notes

- Tokens expire after 7 days
- Passwords are hashed with bcryptjs
- Admin routes require admin role in token
- All sensitive endpoints require authentication
- Never expose JWT_SECRET in frontend
- Use HTTPS in production

---

**For more information, see:** [README.md](README.md) | [SETUP.md](SETUP.md) | [ARCHITECTURE.md](ARCHITECTURE.md)
