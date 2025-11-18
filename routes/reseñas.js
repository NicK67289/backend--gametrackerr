// /routes/reseñas.js
const router = require("express").Router();
const ctrl = require("../controllers/resenaController"); // Aún no existe, pero lo crearemos

// Rutas REST para la entidad Reseñas
router.get("/", ctrl.listarResenas); 
router.post("/", ctrl.crearResena); 
// router.put("/:id", ctrl.actualizarResena); 
// router.delete("/:id", ctrl.eliminarResena); 

module.exports = router;