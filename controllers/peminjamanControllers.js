const express = require('express');
const router = express.Router();
const db = require('../root/db');

router.get('/', (req, res) => {
  db.query('SELECT * FROM peminjaman', (error, results) => {
    if (error) {
      console.error('Error fetching peminjaman:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else {
      res.json(results);
    }
  });
});

router.get('/:id', (req, res) => {
  const peminjamanId = req.params.id;
  db.query('SELECT * FROM peminjaman WHERE id_peminjaman = ?', [peminjamanId], (error, results) => {
    if (error) {
      console.error('Error fetching peminjaman:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else if (results.length === 0) {
      res.status(404).json({ message: 'Peminjaman not found' });
    } else {
      res.json(results[0]);
    }
  });
});

router.post('/', (req, res) => {
  const { id_anggota, id_petugas, id_buku } = req.query;
  db.query(
    'INSERT INTO peminjaman (id_anggota, id_petugas, id_buku) VALUES (?, ?, ?)',
    [id_anggota, id_petugas, id_buku],
    (error, results) => {
      if (error) {
        console.error('Error adding peminjaman:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else {
        res.json({ message: 'Adding peminjaman Successfully' });
      }
    }
  );
});

router.put('/:id', (req, res) => {
  const peminjamanId = req.params.id;
  const { id_anggota, id_petugas, id_buku } = req.query;
  db.query(
    'UPDATE peminjaman SET id_anggota = ?, id_petugas = ?, id_buku = ? WHERE id_peminjaman = ?',
    [id_anggota, id_petugas, id_buku, peminjamanId],
    (error, results) => {
      if (error) {
        console.error('Error updating peminjaman:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else {
        res.json({ message: 'Updating peminjaman Successfully' });
      }
    }
  );
});

router.delete('/:id', (req, res) => {
  const peminjamanId = req.params.id;
  db.query('DELETE FROM peminjaman WHERE id_peminjaman = ?', [peminjamanId], (error, results) => {
    if (error) {
      console.error('Error deleting peminjaman:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else if (results.affectedRows === 0) {
      res.status(404).json({ message: 'Peminjaman not found' });
    } else {
      res.json({ message: 'Deleting peminjaman Successfully' });
    }
  });
});

module.exports = router;