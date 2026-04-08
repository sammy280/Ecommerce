const db = require('../config/db'); // your pool connection

// 1. Get all customers with product count
exports.getAllCustomers = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT c.*, COUNT(p.id) AS product_count
      FROM customers c
      LEFT JOIN products p ON c.id = p.customer_id
      GROUP BY c.id
    `);

    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getCustomerWithProducts = async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await db.query(`
      SELECT c.id, c.name, c.email, c.phone,
             p.id AS product_id, p.product_name, p.price, p.quantity, p.category
      FROM customers c
      LEFT JOIN products p ON c.id = p.customer_id
      WHERE c.id = ?
    `, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Customer not found" });
    }

    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createCustomer = async (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and Email required" });
  }

  try {
    const [result] = await db.query(
      `INSERT INTO customers (name, email, phone) VALUES (?, ?, ?)`,
      [name, email, phone]
    );

    res.status(201).json({
      message: "Customer created",
      id: result.insertId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateCustomer = async (req, res) => {
  const { id } = req.params;
  const { name, email, phone } = req.body;

  try {
    const [result] = await db.query(
      `UPDATE customers SET name=?, email=?, phone=? WHERE id=?`,
      [name, email, phone, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Customer not found" });
    }

    res.status(200).json({ message: "Customer updated" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteCustomer = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query(
      `DELETE FROM customers WHERE id=?`,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Customer not found" });
    }

    res.status(200).json({ message: "Customer deleted (and products removed)" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};