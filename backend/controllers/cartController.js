// controllers/cartController.js
const db = require('../config/db');

const getOrCreateCart = async (user_id) => {
  const [rows] = await db.execute('SELECT cart_id FROM Cart WHERE user_id = ?', [user_id]);
  if (rows.length > 0) return rows[0].cart_id;
  const [result] = await db.execute('INSERT INTO Cart (user_id) VALUES (?)', [user_id]);
  return result.insertId;
};

// GET /api/cart
const getCart = async (req, res) => {
  try {
    const cart_id = await getOrCreateCart(req.user.user_id);
    const [items] = await db.execute(
      `SELECT ci.id, ci.quantity, p.policy_id, p.title, p.premium, p.category,
              (ci.quantity * p.premium) AS subtotal
       FROM Cart_Items ci
       JOIN Policies p ON ci.policy_id = p.policy_id
       WHERE ci.cart_id = ?`,
      [cart_id]
    );
    const total = items.reduce((sum, i) => sum + parseFloat(i.subtotal), 0);
    res.json({ cart_id, items, total: total.toFixed(2) });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// POST /api/cart/add
const addToCart = async (req, res) => {
  try {
    const { policy_id, quantity = 1 } = req.body;
    if (!policy_id) return res.status(400).json({ message: 'policy_id is required.' });
    const [pol] = await db.execute(
      'SELECT policy_id FROM Policies WHERE policy_id = ? AND is_active = 1', [policy_id]
    );
    if (pol.length === 0) return res.status(404).json({ message: 'Policy not found.' });

    const cart_id = await getOrCreateCart(req.user.user_id);
    await db.execute(
      `INSERT INTO Cart_Items (cart_id, policy_id, quantity) VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`,
      [cart_id, policy_id, quantity]
    );
    res.status(201).json({ message: 'Policy added to cart.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// DELETE /api/cart/remove
const removeFromCart = async (req, res) => {
  try {
    const { policy_id } = req.body;
    const cart_id = await getOrCreateCart(req.user.user_id);
    await db.execute(
      'DELETE FROM Cart_Items WHERE cart_id = ? AND policy_id = ?', [cart_id, policy_id]
    );
    res.json({ message: 'Removed from cart.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// PUT /api/cart/update
const updateCartItem = async (req, res) => {
  try {
    const { policy_id, quantity } = req.body;
    if (quantity < 1) return removeFromCart(req, res);
    const cart_id = await getOrCreateCart(req.user.user_id);
    await db.execute(
      'UPDATE Cart_Items SET quantity = ? WHERE cart_id = ? AND policy_id = ?',
      [quantity, cart_id, policy_id]
    );
    res.json({ message: 'Cart updated.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

module.exports = { getCart, addToCart, removeFromCart, updateCartItem };