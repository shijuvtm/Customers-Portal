require("dotenv").config();
const pool = require("./config/connection");

const createProcedure = async () => {
  try {
    // Stored procedure without BEGIN/END block (Railway safe version)
    const sql = `
      DROP PROCEDURE IF EXISTS searchCustomers;
      CREATE PROCEDURE searchCustomers(IN keyword VARCHAR(255))
      SELECT *
      FROM customers1
      WHERE 
        company_name LIKE CONCAT('%', keyword, '%')
        OR email LIKE CONCAT('%', keyword, '%')
        OR contact1 LIKE CONCAT('%', keyword, '%')
        OR contact2 LIKE CONCAT('%', keyword, '%')
        OR country LIKE CONCAT('%', keyword, '%')
        OR address LIKE CONCAT('%', keyword, '%')
      ORDER BY id DESC;
    `;

    await pool.query(sql);

    console.log("✅ Stored procedure created successfully");
    process.exit(0);

  } catch (err) {
    console.error("❌ Error creating stored procedure:", err);
    process.exit(1);
  }
};

createProcedure();
