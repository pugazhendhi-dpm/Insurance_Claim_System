// controllers/claimController.js
const db = require('../config/db');

// GET /api/claims
const getClaims = async (req, res) => {
  try {
    let query, params;
    if (req.user.role === 'admin') {
      query = `SELECT c.claim_id, u.name AS user_name, u.email,
                      p.title AS policy_title, p.category,
                      c.status, c.description, c.claim_date, c.updated_at
               FROM Claims c
               JOIN Users u    ON c.user_id   = u.user_id
               JOIN Policies p ON c.policy_id = p.policy_id
               ORDER BY c.claim_date DESC`;
      params = [];
    } else {
      query = `SELECT c.claim_id, p.title AS policy_title, p.category,
                      c.status, c.description, c.claim_date
               FROM Claims c
               JOIN Policies p ON c.policy_id = p.policy_id
               WHERE c.user_id = ?
               ORDER BY c.claim_date DESC`;
      params = [req.user.user_id];
    }
    const [rows] = await db.execute(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// POST /api/claims
const submitClaim = async (req, res) => {
  try {
    const { policy_id, description } = req.body;
    if (!policy_id) return res.status(400).json({ message: 'policy_id is required.' });
    const [result] = await db.execute(
      'INSERT INTO Claims (user_id, policy_id, description, status) VALUES (?, ?, ?, ?)',
      [req.user.user_id, policy_id, description || '', 'Pending']
    );
    res.status(201).json({ message: 'Claim submitted.', claim_id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// PUT /api/admin/claim/:id
const updateClaimStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Pending', 'Approved', 'Rejected'].includes(status))
      return res.status(400).json({ message: 'Invalid status.' });
    const [result] = await db.execute(
      'UPDATE Claims SET status = ? WHERE claim_id = ?',
      [status, req.params.id]
    );
    if (result.affectedRows === 0)
      return res.status(404).json({ message: 'Claim not found.' });
    res.json({ message: `Claim ${status.toLowerCase()}.` });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

module.exports = { getClaims, submitClaim, updateClaimStatus };