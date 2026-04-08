const db = require('../config/db');


exports.getAllProducts = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.*, c.name AS customer_name, c.email
      FROM products p
      JOIN customers c ON p.customer_id = c.id
    `);

    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getProductsByCategory = async (req, res) => {
  const { category } = req.params;

  try {
    const [rows] = await db.query(`
      SELECT p.*, c.name AS customer_name
      FROM products p
      JOIN customers c ON p.customer_id = c.id
      WHERE p.category = ?
    `, [category]);

    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createProduct = async (req, res) => {
  const { customer_id, product_name, price, quantity, category } = req.body;

  if (!customer_id || !product_name || !price) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
  
    const [customer] = await db.query(
      `SELECT * FROM customers WHERE id=?`,
      [customer_id]
    );

    if (customer.length === 0) {
      return res.status(404).json({ message: "Customer does not exist" });
    }

    const [result] = await db.query(`
      INSERT INTO products (customer_id, product_name, price, quantity, category)
      VALUES (?, ?, ?, ?, ?)
    `, [customer_id, product_name, price, quantity, category]);

    res.status(201).json({
      message: "Product created",
      id: result.insertId
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  const { id } = req.params;
  const { product_name, price, quantity, category } = req.body;

  try {
    const [result] = await db.query(`
      UPDATE products
      SET product_name=?, price=?, quantity=?, category=?
      WHERE id=?
    `, [product_name, price, quantity, category, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product updated" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query(
      `DELETE FROM products WHERE id=?`,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};