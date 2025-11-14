const db = require('./config/connection');

async function setupDatabase() {
  try {
    // 1️⃣ Create users table
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    await db.query(createTableQuery);
    console.log('✅ Users table created successfully!');

    // 2️⃣ Insert a sample user (optional)
    const insertUserQuery = `
      INSERT INTO users (name, email, password)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE email=email
    `;
    await db.query(insertUserQuery, ['Test User', 'test@example.com', '123456']);
    console.log('✅ Sample user inserted or already exists.');

  } catch (err) {
    console.error('❌ Database setup error:', err);
  }
}

// Run the setup
setupDatabase();
