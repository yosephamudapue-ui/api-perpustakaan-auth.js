const express = require('express');
const router = express.Router();
const db = require('../root/db');

router.get('/', (req, res) => {
  db.query('SELECT * FROM anggota', (error, results) => {
    if (error) {
      console.error('Error fetching anggota:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else {
      res.json(results);
    }
  });
});

router.get('/:id', (req, res) => {
  const anggotaId = req.params.id;
  db.query('SELECT * FROM anggota WHERE id_anggota = ?', [anggotaId], (error, results) => {
    if (error) {
      console.error('Error fetching anggota:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else if (results.length === 0) {
      res.status(404).json({ message: 'Anggota not found' });
    } else {
      res.json(results[0]);
    }
  });
});

router.put('/:id', (req, res) => {
  const anggotaId = req.params.id;
  const { nama, alamat, nomor_telepon, tanggal_daftar } = req.query;
  db.query(
    'UPDATE anggota SET nama = ?, alamat = ?, nomor_telepon = ?, tanggal_daftar = ? WHERE id_anggota = ?',
    [nama, alamat, nomor_telepon, tanggal_daftar, anggotaId],
    (error) => {
      if (error) {
        console.error('Error updating anggota:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else {
        res.json({ message: 'Updating anggota Successfully' });
      }
    }
  );
});
router.post('/', (req, res) => {
  const { nama, alamat, nomor_telepon, tanggal_daftar } = req.query;
  db.query(
    'INSERT INTO anggota (nama, alamat, nomor_telepon, tanggal_daftar) VALUES (?, ?, ?, ?)',
    [nama, alamat, nomor_telepon, tanggal_daftar],
    (error, results) => {
      if (error) {
        console.error('Error adding anggota:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else {
        res.json({ message: 'Adding anggota Successfully' });
      }
    }
  );
});
router.delete('/:id', (req, res) => {
  const anggotaId = req.params.id;
  db.query(
    'DELETE FROM anggota WHERE id_anggota = ?',
    [anggotaId],
    (error, results) => {
      if (error) {
        console.error('Error deleting anggota:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else if (results.affectedRows === 0) {
        res.status(404).json({ message: 'Anggota not found' });
      } else {
        res.json({ message: 'Deleting anggota Successfully' });
      }
    }
  );
});
module.exports = router;