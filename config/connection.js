const mysql = require('mysql2');
require('dotenv').config(); // Load env variables

// Parse DATABASE_URL from .env
const { URL } = require('url');

if (!process.env.DATABASE_URL) {
  console.error('❌ DATABASE_URL not set in .env');
  process.exit(1);
}

const dbURL = new URL(process.env.DATABASE_URL);

const db = mysql.createPool({
  host: dbURL.hostname,
  user: dbURL.username,
  password: dbURL.password,
  database: dbURL.pathname.slice(1), // remove leading '/'
  port: dbURL.port,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  multipleStatements: true
});

// Test connection
db.getConnection((err, connection) => {
  if (err) console.error('❌ Database connection failed:', err);
  else {
    console.log('✅ Database connected successfully');
    connection.release();
  }
});

module.exports = db.promise();
