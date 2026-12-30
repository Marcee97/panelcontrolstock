const express = require("express")
const router = express.Router();
const { listarRepuestos, crearRepuesto } = require("../controllers/ingresoStock.js");



router.get("/repuestos", listarRepuestos);
router.post("/repuestos", crearRepuesto);
module.exports = router;