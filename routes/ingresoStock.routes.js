const express = require("express")
const router = express.Router();
const { crearRepuesto } = require("../controllers/ingresoStock.js");
const {listarRepuestos} = require("../controllers/listarRepuestos.js")
const {deleteRepuestos} = require("../controllers/deleteRepuestos.js");
const { descontarRepuesto } = require("../controllers/descontarRepuesto.js");
const { sumarRepuesto } = require("../controllers/sumarRepuesto.js");

router.get("/repuestos", listarRepuestos);
router.post("/repuestos", crearRepuesto);
router.delete("/repuestos/:id", deleteRepuestos);
router.patch("/repuestos/:id", descontarRepuesto);
router.patch("/repuestos/sumar/:id", sumarRepuesto);
module.exports = router;