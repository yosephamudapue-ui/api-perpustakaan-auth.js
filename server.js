const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const db = require('./root/db');
const anggotaController = require('./controllers/anggotaControllers');
const petugasController = require('./controllers/petugasControllers');
const kategoriController = require('./controllers/kategoriControllers');
const bukuController = require('./controllers/bukuControllers');
const peminjamanController = require('./controllers/peminjamanControllers');
const detailPeminjamanController = require('./controllers/detailpeminjaman');
const logging = require('./middleware/middleware/logging');
const auth = require('./middleware/middleware/auth');

const app = express();
const PORT = 3000;
app.use(bodyParser.json());
app.use(logging);
app.use(session({ secret: 'rahasia-kelompok', resave: false, saveUninitialized: false }));

app.post('/login', (req, res) => {
  const { id_petugas } = req.body || {};
  if (!id_petugas) return res.status(400).json({ message: "ID petugas wajib diisi" });

  db.query('SELECT * FROM petugas WHERE id_petugas = ?', [id_petugas], (err, hasil) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Database error" });
    }
    if (hasil.length === 0) return res.status(401).json({ message: "ID petugas tidak ditemukan" });

    req.session.user = id_petugas;
    res.json({ message: "Login berhasil" });
  });
});

app.post('/logout', auth, (req, res) => {
  req.session.destroy(() => res.json({ message: "Logout berhasil" }));
});

app.use('/anggota', auth, anggotaController);
app.use('/petugas', auth, petugasController);
app.use('/kategori', auth, kategoriController);
app.use('/buku', auth, bukuController);
app.use('/peminjaman', auth, peminjamanController);
app.use('/detail_peminjaman', auth, detailPeminjamanController);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});