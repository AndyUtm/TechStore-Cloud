const express = require("express");
const router = express.Router();
const db = require("../config/database");

// ====================================
// LOGIN DE ADMINISTRADOR
// ====================================

router.post("/", (req, res) => {

    const { usuario, password } = req.body;

    // Validar que lleguen los datos
    if (!usuario || !password) {

        return res.status(400).json({
            mensaje: "Ingrese usuario y contraseña"
        });

    }

    const sql = `
        SELECT id, usuario
        FROM usuarios
        WHERE usuario = ? AND password = ?
    `;

    db.query(
        sql,
        [usuario, password],
        (error, resultados) => {

            if (error) {

                console.error(
                    "Error en login:",
                    error
                );

                return res.status(500).json({
                    mensaje: "Error del servidor"
                });

            }

            // Usuario o contraseña incorrectos
            if (resultados.length === 0) {

                return res.status(401).json({
                    mensaje: "Usuario o contraseña incorrectos"
                });

            }

            // Login correcto
            res.json({

                mensaje: "Login correcto",

                usuario: resultados[0].usuario

            });

        }
    );

});

module.exports = router;