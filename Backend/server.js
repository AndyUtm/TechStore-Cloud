const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Hacer pública la carpeta uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

require("./config/database");

const productosRoutes = require("./routes/productos");
const uploadRoutes = require("./routes/upload");

app.use("/api/productos", productosRoutes);
app.use("/api/upload", uploadRoutes);

app.get("/", (req, res) => {
    res.json({
        mensaje: "API TechStore funcionando"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});