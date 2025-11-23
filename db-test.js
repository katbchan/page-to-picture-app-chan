const mysql = require('mysql2');

console.log('Testing MySQL connection with NO password...');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // EMPTY password
  database: 'mysql_project_db'
});

connection.connect((err) => {
  if (err) {
    console.log('❌ Connection failed:', err.message);
  } else {
    console.log('✅ Connected to MySQL successfully!');
    connection.end();
  }
});
