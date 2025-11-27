/* eslint-env node */

const mysql = require("mysql2");
require("dotenv").config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

// Test connection and monitor pool
const testConnection = () => {
  db.getConnection((err, connection) => {
    if (err) {
      console.error("Database Connection Failed:", err.message);
      console.log("Retrying connection in 5 seconds...");
      setTimeout(testConnection, 5000);
    } else {
      console.log("Database Connected Successfully");
      connection.release();
    }
  });
};

testConnection();

// Handle pool errors
db.on('error', (err) => {
  console.error('Database pool error:', err);
  if (err.code === 'PROTOCOL_CONNECTION_LOST') {
    console.log('Attempting to reconnect...');
    testConnection();
  }
});

module.exports = db;

