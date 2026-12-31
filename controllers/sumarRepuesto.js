const pool = require("../config/database");

const sumarRepuesto = (req, res) => {
try{

    const id = req.params.id
    const respuesta = pool.query(
        `UPDATE repuestos SET cantidad = cantidad + 1 WHERE id = $1;`,[id]
    );
    res.status(200).json("Se sumo Correctamente")
}catch(error) {
    console.log(error)
    res.status(500).json({error: "No se pudo sumar"})
}
};

module.exports = {sumarRepuesto}
