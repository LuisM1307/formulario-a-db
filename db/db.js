const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const port = 3000; 

app.use(cors());
app.use(express.json());

// Conexión a la base de datos Aiven
const db = mysql.createConnection({
  host: "mysql-14c80669-lhidalgopolanco-5765.j.aivencloud.com",
  port: 12177,
  user: "avnadmin",
  password: "AVNS_-USbKlnl83cqoWcHWOP",
  database: "defaultdb",
});

db.connect((error) => {
  if (error) {
    console.error("❌ Error al conectarse:", error.message);
  } else {
    console.info("✅ Conexión a la base de datos exitosa");
  }
});

// Endpoint para guardar citas
app.post("/api/citas", (req, res) => {
  const { nombre, apellido, cedula, horario, sucursal, tipoPaciente } = req.body;

  const sql = `
    INSERT INTO Cita(nombre, apellido, cedula, horario, sucursal, tipoPaciente)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  const valores = [nombre, apellido, cedula, horario, sucursal, tipoPaciente];

  db.query(sql, valores, (err, result) => {
    if (err) {
      console.error("❌ Error al insertar cita:", err.message);
      return res.status(500).json({ mensaje: "Error al insertar cita" });
    }

    return res.status(201).json({ mensaje: "✅ Cita creada con éxito", result });
  });
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`🚀 Servidor Express escuchando en el puerto ${port}`);
});
