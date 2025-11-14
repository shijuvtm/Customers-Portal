const db = require("./config/connection");

const createCustomerTable = `
CREATE TABLE IF NOT EXISTS customers1 (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  contact1 VARCHAR(20),
  contact2 VARCHAR(20),
  address TEXT,
  country VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

async function run() {
  try {
    await db.query(createCustomerTable);
    console.log(" customer1  table created successfully!");
    process.exit();
  } catch (err) {
    console.error(" Error creating table:", err);
    process.exit(1);
  }
}

run();
