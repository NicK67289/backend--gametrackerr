// /middleware/errorHandler.js
const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode; 
    res.status(statusCode).json({ 
        message: "Error interno del servidor", 
        error: err.message 
    });
};
module.exports = { errorHandler };