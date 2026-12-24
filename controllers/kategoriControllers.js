const express = require('express');
const router = express.Router();
const db = require('../root/db');

router.get('/', (req, res) => {
  db.query('SELECT * FROM kategori', (error, results) => {
    if (error) {
      console.error('Error fetching kategori:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else {
      res.json(results);
    }
  });
});

router.get('/:id', (req, res) => {
  const kategoriId = req.params.id;
  db.query('SELECT * FROM kategori WHERE id_kategori = ?', [kategoriId], (error, results) => {
    if (error) {
      console.error('Error fetching kategori:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else if (results.length === 0) {
      res.status(404).json({ message: 'Kategori not found' });
    } else {
      res.json(results[0]);
    }
  });
});

router.post('/', (req, res) => {
  const { nama_kategori } = req.query;
  db.query(
    'INSERT INTO kategori (nama_kategori) VALUES (?)',
    [nama_kategori],
    (error, results) => {
      if (error) {
        console.error('Error adding kategori:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else {
        res.json({ message: 'Adding kategori Successfully' });
      }
    }
  );
});

router.put('/:id', (req, res) => {
  const kategoriId = req.params.id;
  const { nama_kategori } = req.query;
  db.query(
    'UPDATE kategori SET nama_kategori = ? WHERE id_kategori = ?',
    [nama_kategori, kategoriId],
    (error, results) => {
      if (error) {
        console.error('Error updating kategori:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else {
        res.json({ message: 'Updating kategori Successfully' });
      }
    }
  );
});

router.delete('/:id', (req, res) => {
  const kategoriId = req.params.id;
  db.query('DELETE FROM kategori WHERE id_kategori = ?', [kategoriId], (error, results) => {
    if (error) {
      console.error('Error deleting kategori:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else if (results.affectedRows === 0) {
      res.status(404).json({ message: 'Kategori not found' });
    } else {
      res.json({ message: 'Deleting kategori Successfully' });
    }
  });
});

module.exports = router;