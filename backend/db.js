const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'db',
  user: 'root',
  password: 'password',   // change this
  database: 'simpleapp'
});

db.connect(err => {
  if (err) {
    console.error('DB connection failed:', err);
    return;
  }
  console.log('Connected to MySQL');
});

module.exports = db;

