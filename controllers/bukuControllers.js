const express = require('express');
const router = express.Router();
const db = require('../root/db');
const validasiProduk = require('../middleware/middleware/validasiProduk');
const auth = require('../middleware/middleware/auth');

router.get('/', (req, res) => {
  db.query('SELECT * FROM buku', (error, results) => {
    if (error) {
      console.error('Error fetching buku:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else {
      res.json(results);
    }
  });
});

router.get('/:id', (req, res) => {
  const bukuId = req.params.id;
  db.query('SELECT * FROM buku WHERE id_buku = ?', [bukuId], (error, results) => {
    if (error) {
      console.error('Error fetching buku:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else if (results.length === 0) {
      res.status(404).json({ message: 'Buku not found' });
    } else {
      res.json(results[0]);
    }
  });
});

router.post('/',  validasiProduk ,(req, res) => {
  const { id_kategori, judul, pengarang, penerbit, tahun_terbit, stok } = req.body;
  db.query(
    'INSERT INTO buku (id_kategori, judul, pengarang, penerbit, tahun_terbit, stok) VALUES (?, ?, ?, ?, ?, ?)',
    [id_kategori, judul, pengarang, penerbit, tahun_terbit, stok],
    (error, results) => {
      if (error) {
        console.error('Error adding buku:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else {
        res.json({ message: 'Adding buku Successfully' });
      }
    }
  );
});

router.put('/:id', (req, res) => {
  const bukuId = req.params.id;
  const { id_kategori, judul, pengarang, penerbit, tahun_terbit, stok } = req.query;
  db.query(
    'UPDATE buku SET id_kategori = ?, judul = ?, pengarang = ?, penerbit = ?, tahun_terbit = ?, stok = ? WHERE id_buku = ?',
    [id_kategori, judul, pengarang, penerbit, tahun_terbit, stok, bukuId],
    (error, results) => {
      if (error) {
        console.error('Error updating buku:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else {
        res.json({ message: 'Updating buku Successfully' });
      }
    }
  );
});

router.delete('/:id', auth, (req, res) => {
  const bukuId = req.params.id;
  db.query('DELETE FROM buku WHERE id_buku = ?', [bukuId], (error, results) => {
    if (error) {
      console.error('Error deleting buku:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else if (results.affectedRows === 0) {
      res.status(404).json({ message: 'Buku not found' });
    } else {
      res.json({ message: 'Deleting buku Successfully' });
    }
  });
});

module.exports = router;