// controllers/adminController.js
const db = require('../config/db');

// GET /api/admin/users
const getAllUsers = async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT user_id, name, email, role, created_at FROM Users ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

module.exports = { getAllUsers };