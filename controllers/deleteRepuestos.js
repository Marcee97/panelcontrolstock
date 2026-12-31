const pool = require("../config/database");

const deleteRepuestos = async (req, res) => {
    try{
console.log(req.params.id,"messi")
        const itemSeleccionado = req.params.id
        const id = Number(itemSeleccionado)
        console.log(id)
        const result = await pool.query(`DELETE FROM repuestos WHERE id = $1`, [id])
        console.log("prueba de delete")
          res.status(201).json("Elemento eliminado");
    }catch(error){
         res.status(500).json({ error: "No se pudo Eliminar" });
    }
    
}

module.exports = {deleteRepuestos}