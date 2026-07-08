require("dotenv").config();

const express = require("express");
const os = require("os");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

app.get("/", (req, res) => {
  res.json({
    mensaje: "Backend AWS funcionando",
    proveedor: "AWS",
    servidor: os.hostname(),
    ip_privada: "172.31.9.157",
    fecha: new Date().toISOString()
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", servicio: "backend-aws-2" });
});

app.get("/db", async (req, res) => {
  try {
    await pool.query(
      "insert into visitas (proveedor, servidor) values ($1, $2)",
      ["AWS", os.hostname()]
    );

    const resultado = await pool.query(
      "select id, proveedor, servidor, fecha from visitas order by id desc limit 10"
    );

    res.json({
      status: "ok",
      proveedor: "AWS",
      base_datos: "Supabase PostgreSQL",
      registros: resultado.rows
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      mensaje: "Error conectando a Supabase",
      detalle: error.message
    });
  }
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Backend AWS escuchando en puerto 3000");
});
