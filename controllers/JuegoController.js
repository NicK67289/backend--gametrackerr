// /controllers/juegoController.js
const Juego = require("../models/Juego"); 

const listarJuegos = async (req, res, next) => {
    try {
        const juegos = await Juego.find().sort({ createdAt: -1 });
        res.json(juegos);
    } catch (err) { next(err); }
};
const crearJuego = async (req, res, next) => {
    try {
        const juego = new Juego(req.body); 
        const guardado = await juego.save(); 
        res.status(201).json(guardado); 
    } catch (err) { next(err); }
};
const obtenerJuego = async (req, res, next) => {
    try {
        const juego = await Juego.findById(req.params.id);
        if (!juego) return res.status(404).json({ message: "Juego no encontrado" });
        res.json(juego);
    } catch (err) { next(err); }
};
const actualizarJuego = async (req, res, next) => {
    try {
        const actualizado = await Juego.findByIdAndUpdate(req.params.id, req.body, { new: true }); 
        if (!actualizado) return res.status(404).json({ message: "Juego no encontrado" });
        res.json(actualizado);
    } catch (err) { next(err); }
};
const eliminarJuego = async (req, res, next) => {
    try {
        await Juego.findByIdAndDelete(req.params.id);
        res.json({ message: "Juego eliminado correctamente" }); 
    } catch (err) { next(err); }
};
module.exports = { listarJuegos, crearJuego, obtenerJuego, actualizarJuego, eliminarJuego };