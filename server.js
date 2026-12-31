require("dotenv").config();
const pool = require("./config/database");
const stockRoutes = require("./routes/ingresoStock.routes.js")
const express = require("express");
const cors = require("cors");
const { deleteRepuestos } = require("./controllers/deleteRepuestos.js");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/ingreso", stockRoutes)
app.get("/", (req, res) => {
    res.send("API comercial funcionando");
});


pool.query("SELECT NOW()")
    .then((resultado) => {
        console.log("Conexión exitosa:", resultado.rows[0]);
    })
    .catch((error) => {
        console.error("Error de conexión:", error);
    });

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en puerto ${PORT}`);
});