const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

// Create connection without database selection
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err.message);
    process.exit(1);
  }
  
  console.log('Connected to MySQL successfully!\n');
  
  // Show all databases
  connection.query('SHOW DATABASES', (error, results) => {
    if (error) {
      console.error('Error fetching databases:', error.message);
      connection.end();
      process.exit(1);
    }
    
    console.log('All Databases:');
    console.log('==============');
    results.forEach((row, index) => {
      console.log(`${index + 1}. ${row.Database}`);
    });
    
    connection.end();
  });
});
