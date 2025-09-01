// server.js
const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(".")); // sirve tus archivos HTML

// Ruta para guardar datos
app.post("/guardar", (req, res) => {
  const data = req.body;
  fs.writeFileSync("datos.json", JSON.stringify(data, null, 2));
  res.json({ ok: true });
});

// Ruta para leer datos
app.get("/cargar", (req, res) => {
  if (fs.existsSync("datos.json")) {
    const data = fs.readFileSync("datos.json");
    res.json(JSON.parse(data));
  } else {
    res.json({});
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en http://0.0.0.0:${PORT}`);
});
