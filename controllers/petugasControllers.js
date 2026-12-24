const express = require('express');
const router = express.Router();
const db = require('../root/db');

router.get('/', (req, res) => {
  db.query('SELECT * FROM petugas', (error, results) => {
    if (error) {
      console.error('Error fetching petugas:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else {
      res.json(results);
    }
  });
});

router.get('/:id', (req, res) => {
  const petugasId = req.params.id;
  db.query('SELECT * FROM petugas WHERE id_petugas = ?', [petugasId], (error, results) => {
    if (error) {
      console.error('Error fetching petugas:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else if (results.length === 0) {
      res.status(404).json({ message: 'Petugas not found' });
    } else {
      res.json(results[0]);
    }
  });
});

router.post('/', (req, res) => {
  const { nama, no_telp } = req.query;
  db.query(
    'INSERT INTO petugas (nama, no_telp) VALUES (?, ?)',
    [nama, no_telp],
    (error, results) => {
      if (error) {
        console.error('Error adding petugas:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else {
        res.json({ message: 'Adding petugas Successfully' });
      }
    }
  );
});

router.put('/:id', (req, res) => {
  const petugasId = req.params.id;
  const { nama, no_telp } = req.query;
  db.query(
    'UPDATE petugas SET nama = ?, no_telp = ? WHERE id_petugas = ?',
    [nama, no_telp, petugasId],
    (error, results) => {
      if (error) {
        console.error('Error updating petugas:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else {
        res.json({ message: 'Updating petugas Successfully' });
      }
    }
  );
});

router.delete('/:id', (req, res) => {
  const petugasId = req.params.id;
  db.query('DELETE FROM petugas WHERE id_petugas = ?', [petugasId], (error, results) => {
    if (error) {
      console.error('Error deleting petugas:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else if (results.affectedRows === 0) {
      res.status(404).json({ message: 'Petugas not found' });
    } else {
      res.json({ message: 'Deleting petugas Successfully' });
    }
  });
});

module.exports = router;