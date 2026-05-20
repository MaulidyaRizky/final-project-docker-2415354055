const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json()); // Supaya aplikasi bisa membaca data format JSON

const PORT = process.env.PORT || 3000;

// Menghubungkan ke database MySQL menggunakan variabel lingkungan (environment variable)
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Otomatis membuat tabel 'users' jika belum ada di database saat aplikasi pertama jalan
db.query(`
  CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE
  )
`, (err) => {
  if (err) console.error('Gagal membuat tabel:', err);
  else console.log('Tabel users siap digunakan.');
});

// 1. GET /users - Mengambil semua data user
app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// 2. POST /users - Menambah user baru
app.post('/users', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name dan Email wajib diisi' });

  db.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: results.insertId, name, email });
  });
});

// 3. PUT /users/:id - Mengubah data user berdasarkan ID
app.put('/users/:id', (req, res) => {
  const userId = req.params.id;
  const { name, email } = req.body;

  db.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, userId], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.affectedRows === 0) return res.status(404).json({ message: 'User tidak ditemukan' });
    res.json({ message: 'User berhasil diperbarui', data: { id: userId, name, email } });
  });
});

// 4. DELETE /users/:id - Menghapus data user berdasarkan ID
app.delete('/users/:id', (req, res) => {
  const userId = req.params.id;
  db.query('DELETE FROM users WHERE id = ?', [userId], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.affectedRows === 0) return res.status(404).json({ message: 'User tidak ditemukan' });
    res.json({ message: `User dengan ID ${userId} berhasil dihapus` });
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});