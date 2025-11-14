const db = require('../config/connection');
const bcrypt = require('bcryptjs');

module.exports = {
  doSignup: async ({ name, email, password }) => {
    const [exists] = await db.query("SELECT id FROM users WHERE email = ?", [email]);
    if (exists.length > 0) return { status: false, message: "Email already registered" };

    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword]
    );

    return { status: true, id: result.insertId };
  },

  douserLogin: async ({ email, password }) => {
    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length === 0) return { status: false, emailExists: false };

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) return { status: false, emailExists: true };

    return { status: true, user };
  },

  registerCustomer: async (data) => {
    try {
      const { company_name, email, contact1, contact2, address, country } = data;

      const sql = `
        INSERT INTO customers1
        (company_name, email, contact1, contact2, address, country)
        VALUES (?, ?, ?, ?, ?, ?)
      `;

      const [result] = await db.execute(sql, [
        company_name,
        email,
        contact1,
        contact2,
        address,
        country
      ]);

      return { success: true, insertId: result.insertId };

    } catch (err) {
      console.log("Helper register error:", err);
      throw err;
    }
  },

  // ✅ FIXED – Changed pool → db
  getCustomers: async () => {
    try {
      const [rows] = await db.query("SELECT * FROM customers1 ORDER BY id DESC");
      return rows;
    } catch (err) {
      throw err;
    }
  },

  // ✅ FIXED – Changed pool → db
  searchCustomers: async (keyword) => {
    try {
      const [result] = await db.query(`CALL searchCustomers(?)`, [keyword]);
      return result[0];
    } catch (err) {
      throw err;
    }
  }
};

