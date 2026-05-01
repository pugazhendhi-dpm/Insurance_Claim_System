const express = require('express');
const router  = express.Router();
const { checkout, getPaymentHistory } = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

router.post('/checkout', protect, checkout);
router.get('/history',   protect, getPaymentHistory);

module.exports = router;