const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Insert data
app.post('/submit', (req, res) => {
  const { username, mobile } = req.body;

  const query = 'INSERT INTO users (username, mobile) VALUES (?, ?)';
  db.query(query, [username, mobile], (err) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json({ message: 'Data inserted successfully' });
  });
});

// Fetch all entries
app.get('/entries', (req, res) => {
  const query = 'SELECT * FROM users';
  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json(results);
  });
});

app.listen(3000, '0.0.0.0', () => {
  console.log('Backend running on port 3000');
});

