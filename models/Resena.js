// /models/Resena.js
const mongoose = require("mongoose");
const { Schema } = mongoose;

const resenaSchema =  new mongoose.Schema({
    // Clave foránea: ID del juego al que pertenece esta reseña (obligatorio)
    juegoId: { 
        type: Schema.Types.ObjectId, 
        ref: 'Juego', // Debe coincidir con el nombre que exportamos en models/Juego.js
        required: true 
    },
    // Contenido del texto de la reseña
    texto: { 
        type: String, 
        required: true 
    },
    // Autor de la reseña
    autor: { 
        type: String, 
        default: 'Anónimo' 
    }
}, { 
    timestamps: true 
});

module.exports = mongoose.model("Resena", resenaSchema);