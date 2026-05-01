// controllers/paymentController.js
const db = require('../config/db');

// POST /api/payment/checkout (simulated)
const checkout = async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || amount <= 0)
      return res.status(400).json({ message: 'Valid amount is required.' });

    const txnId = 'TXN' + Date.now() + Math.floor(Math.random() * 1000);

    await db.execute(
      'INSERT INTO Payments (user_id, amount, payment_status, method, transaction_id) VALUES (?,?,?,?,?)',
      [req.user.user_id, amount, 'Success', 'Online', txnId]
    );

    // Clear cart after payment
    const [cart] = await db.execute('SELECT cart_id FROM Cart WHERE user_id = ?', [req.user.user_id]);
    if (cart.length > 0) {
      await db.execute('DELETE FROM Cart_Items WHERE cart_id = ?', [cart[0].cart_id]);
    }

    res.status(201).json({
      message: 'Payment successful!',
      transaction_id: txnId,
      amount,
      status: 'Success'
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// GET /api/payment/history
const getPaymentHistory = async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT * FROM Payments WHERE user_id = ? ORDER BY date DESC',
      [req.user.user_id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// GET /api/admin/payments
const getAllPayments = async (req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT pm.*, u.name, u.email FROM Payments pm
       JOIN Users u ON pm.user_id = u.user_id
       ORDER BY pm.date DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

module.exports = { checkout, getPaymentHistory, getAllPayments };