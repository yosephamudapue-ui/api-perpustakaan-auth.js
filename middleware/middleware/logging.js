module.exports = (req, res, next) => {
    console.log(`[LOG] ${res.method} ${req.url} - ${new Date().toLocaleString()}`);
    next();
};