module.exports = (req, res, next) => {
    const { judul, pengarang } = req.body;
    if (!judul || !pengarang) {
        return res.status(400).json({
            message: "Judul dan pengarang buku wajib diisi"
        });
    }
    
    next();
};