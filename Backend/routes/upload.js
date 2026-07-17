const express = require("express");
const router = express.Router();
const multer = require("multer");

// Configuración de Multer
const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "uploads/");

    },

    filename: (req, file, cb) => {

        const nombre = Date.now() + "-" + file.originalname;

        cb(null, nombre);

    }

});

const upload = multer({ storage });

// Ruta para subir una imagen
router.post("/", upload.single("imagen"), (req, res) => {

    res.json({

        nombre: req.file.filename

    });

});

module.exports = router;