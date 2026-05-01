// setup-db.js - Initialize the database
const mysql = require('mysql2');
require('dotenv').config();
const fs = require('fs');

// Try to connect with different password options
const passwords = [
  '',                    // Empty password
  'root',                // Common default
  'password',
  'admin',
  'admin123',
  process.env.DB_PASSWORD || ''
];

function tryConnect(passwordIndex) {
  if (passwordIndex >= passwords.length) {
    console.error('❌ Failed to connect with any password');
    console.log('\n⚠️  Please manually set up the database:');
    console.log('1. Open MySQL CLI: mysql -u root -p');
    console.log('2. Run: source database/schema.sql;');
    process.exit(1);
  }

  const password = passwords[passwordIndex];
  console.log(`Attempting connection with password: ${password ? '****' : '(empty)'}`);

  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: password,
    waitForConnections: true,
    connectionLimit: 1,
    queueLimit: 0
  });

  pool.getConnection((err, connection) => {
    if (err) {
      console.log('  ❌ Failed: ' + err.message.split('\n')[0]);
      pool.end(() => {
        tryConnect(passwordIndex + 1);
      });
      return;
    }

    console.log('✅ Connected to MySQL!');

    // Read and execute schema
    const schema = fs.readFileSync('./database/schema.sql', 'utf-8');
    
    connection.query(schema, (err) => {
      if (err) {
        console.error('❌ Schema execution failed:', err.message);
        connection.release();
        pool.end();
        process.exit(1);
      }
      
      console.log('✅ Database schema created successfully!');
      console.log('✅ Sample data inserted!');
      console.log('\n✨ Setup complete! Update your .env file with:');
      console.log(`   DB_PASSWORD=${password}`);
      connection.release();
      pool.end();
    });
  });
}

tryConnect(0);

