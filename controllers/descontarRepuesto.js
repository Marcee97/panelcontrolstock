const pool = require("../config/database");

const descontarRepuesto = (req, res) => {
  try {
    const id = req.params.id;

    const data = pool.query(
      `UPDATE repuestos
            SET cantidad = cantidad - 1
            WHERE id = $1;`,
      [id],
    );
    res.status(201).json("Descontado");
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error al descontar Respuesto" });
  }
};

module.exports = { descontarRepuesto };
