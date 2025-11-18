// /models/Juego.js
const mongoose = require("mongoose");
const juegoSchema = new mongoose.Schema({
    titulo: { type: String, required: true, trim: true },
    genero: { type: String },
    plataforma: { type: String },
    urlPortada: { type: String }, 
    horasJugadas: { type: Number, default: 0 }, 
    completado: { type: Boolean, default: false },
    puntuacion: { type: Number, min: 1, max: 5 } 
}, { 
    timestamps: true 
});
module.exports = mongoose.model("Juego", juegoSchema);