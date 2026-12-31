const express = require("express")
const router = express.Router();
const { crearRepuesto } = require("../controllers/ingresoStock.js");
const {listarRepuestos} = require("../controllers/listarRepuestos.js")
const {deleteRepuestos} = require("../controllers/deleteRepuestos.js")

router.get("/repuestos", listarRepuestos);
router.post("/repuestos", crearRepuesto);
router.delete("/repuestos/:id", deleteRepuestos);

module.exports = router;