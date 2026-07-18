const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

// ====================================
// MIDDLEWARES
// ====================================

app.use(cors());

app.use(express.json());


// ====================================
// CARPETA PÚBLICA PARA IMÁGENES
// ====================================

app.use(
    "/uploads",
    express.static(
        path.join(__dirname, "uploads")
    )
);


// ====================================
// CONEXIÓN A LA BASE DE DATOS
// ====================================

require("./config/database");


// ====================================
// RUTAS
// ====================================

const productosRoutes =
    require("./routes/productos");

const uploadRoutes =
    require("./routes/upload");

const loginRoutes =
    require("./routes/login");


// ====================================
// ENDPOINTS DE LA API
// ====================================

app.use(
    "/api/productos",
    productosRoutes
);

app.use(
    "/api/upload",
    uploadRoutes
);

app.use(
    "/api/login",
    loginRoutes
);


// ====================================
// RUTA PRINCIPAL
// ====================================

app.get("/", (req, res) => {

    res.json({

        mensaje:
            "API TechStore funcionando"

    });

});


// ====================================
// INICIAR SERVIDOR
// ====================================

const PORT =
    process.env.PORT || 3000;

app.listen(
    PORT,
    () => {

        console.log(
            `Servidor ejecutándose en http://localhost:${PORT}`
        );

    }
);