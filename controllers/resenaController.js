// /controllers/resenaController.js
const Resena = require("../models/Resena"); 

// 1. Listar todas las reseñas
const listarResenas = async (req, res, next) => {
    try {
        const resenas = await Resena.find().populate("juegoId").sort({ createdAt: -1 }); 
        res.json(resenas);
    } catch (err) { next(err); }
};

// 2. Crear una reseña nueva
const crearResena = async (req, res, next) => {
    try {
        const resena = new Resena(req.body); 
        const guardada = await resena.save();
        res.status(201).json(guardada);
    } catch (err) { next(err); }
};

module.exports = { 
    listarResenas, 
    crearResena,
};