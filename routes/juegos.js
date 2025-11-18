// /routes/juegos.js
const router = require("express").Router();
const ctrl = require("../controllers/juegoController"); 

router.get("/", ctrl.listarJuegos);       
router.post("/", ctrl.crearJuego);        
router.get("/:id", ctrl.obtenerJuego);    
router.put("/:id", ctrl.actualizarJuego);  
router.delete("/:id", ctrl.eliminarJuego); 

module.exports = router;