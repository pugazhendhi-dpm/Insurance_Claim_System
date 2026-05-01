// controllers/policyController.js
const db = require('../config/db');

// GET /api/policies
const getPolicies = async (req, res) => {
  try {
    const { category } = req.query;
    let query = 'SELECT * FROM Policies WHERE is_active = 1';
    const params = [];
    if (category) { query += ' AND category = ?'; params.push(category); }
    query += ' ORDER BY category, premium';
    const [rows] = await db.execute(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// GET /api/policies/:id
const getPolicyById = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM Policies WHERE policy_id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Policy not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// POST /api/admin/policies
const addPolicy = async (req, res) => {
  try {
    const { title, description, premium, category, coverage, duration } = req.body;
    if (!title || !premium || !category)
      return res.status(400).json({ message: 'title, premium and category are required.' });
    const [result] = await db.execute(
      'INSERT INTO Policies (title, description, premium, category, coverage, duration) VALUES (?,?,?,?,?,?)',
      [title, description || '', premium, category, coverage || 0, duration || '1 Year']
    );
    res.status(201).json({ message: 'Policy added.', policy_id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// PUT /api/admin/policies/:id
const updatePolicy = async (req, res) => {
  try {
    const { title, description, premium, category, coverage, duration, is_active } = req.body;
    await db.execute(
      'UPDATE Policies SET title=?,description=?,premium=?,category=?,coverage=?,duration=?,is_active=? WHERE policy_id=?',
      [title, description, premium, category, coverage, duration, is_active, req.params.id]
    );
    res.json({ message: 'Policy updated.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// DELETE /api/admin/policies/:id (soft delete)
const deletePolicy = async (req, res) => {
  try {
    await db.execute('UPDATE Policies SET is_active = 0 WHERE policy_id = ?', [req.params.id]);
    res.json({ message: 'Policy deactivated.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

module.exports = { getPolicies, getPolicyById, addPolicy, updatePolicy, deletePolicy };