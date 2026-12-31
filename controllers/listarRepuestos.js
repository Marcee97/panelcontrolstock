const pool = require("../config/database");

const listarRepuestos = async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM repuestos WHERE activo ORDER BY nombre",
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo listar" });
  }
};
module.exports = { listarRepuestos };
