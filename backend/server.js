// server.js - Main Entry Point
const express = require('express');
const cors    = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth',    require('./routes/authRoutes'));
app.use('/api/policies',require('./routes/policyRoutes'));
app.use('/api/cart',    require('./routes/cartRoutes'));
app.use('/api/claims',  require('./routes/claimRoutes'));
app.use('/api/payment', require('./routes/paymentRoutes'));
app.use('/api/admin',   require('./routes/adminRoutes'));

// Root health check
app.get('/', (req, res) => {
  res.json({ message: '✅ Insurance API is running.' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});