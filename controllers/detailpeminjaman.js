const express = require('express');
const router = express.Router();
const db = require('../root/db');

router.get('/', (req, res) => {
  db.query('SELECT * FROM detail_peminjaman', (error, results) => {
    if (error) {
      console.error('Error fetching detail_peminjaman:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else {
      res.json(results);
    }
  });
});

router.get('/:id', (req, res) => {
  const detailId = req.params.id;
  db.query('SELECT * FROM detail_peminjaman WHERE id_detail = ?', [detailId], (error, results) => {
    if (error) {
      console.error('Error fetching detail_peminjaman:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else if (results.length === 0) {
      res.status(404).json({ message: 'Detail peminjaman not found' });
    } else {
      res.json(results[0]);
    }
  });
});

router.post('/', (req, res) => {
  const { id_peminjaman, tanggal_pinjam, tanggal_jatuh_tempo, tanggal_kembali, denda = 0 } = req.query;
  db.query(
    'INSERT INTO detail_peminjaman (id_peminjaman, tanggal_pinjam, tanggal_jatuh_tempo, tanggal_kembali, denda) VALUES (?, ?, ?, ?, ?)',
    [id_peminjaman, tanggal_pinjam, tanggal_jatuh_tempo, tanggal_kembali, denda],
    (error, results) => {
      if (error) {
        console.error('Error adding detail_peminjaman:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else {
        res.json({ message: 'Adding detail peminjaman Successfully' });
      }
    }
  );
});

router.put('/:id', (req, res) => {
  const detailId = req.params.id;
  const { id_peminjaman, tanggal_pinjam, tanggal_jatuh_tempo, tanggal_kembali, denda = 0 } = req.query;
  db.query(
    'UPDATE detail_peminjaman SET id_peminjaman = ?, tanggal_pinjam = ?, tanggal_jatuh_tempo = ?, tanggal_kembali = ?, denda = ? WHERE id_detail = ?',
    [id_peminjaman, tanggal_pinjam, tanggal_jatuh_tempo, tanggal_kembali, denda, detailId],
    (error, results) => {
      if (error) {
        console.error('Error updating detail_peminjaman:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else {
        res.json({ message: 'Updating detail peminjaman Successfully' });
      }
    }
  );
});

router.delete('/:id', (req, res) => {
  const detailId = req.params.id;
  db.query('DELETE FROM detail_peminjaman WHERE id_detail = ?', [detailId], (error, results) => {
    if (error) {
      console.error('Error deleting detail_peminjaman:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else if (results.affectedRows === 0) {
      res.status(404).json({ message: 'Detail peminjaman not found' });
    } else {
      res.json({ message: 'Deleting detail peminjaman Successfully' });
    }
  });
});

module.exports = router;