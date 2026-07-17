const express = require("express");
const router = express.Router();
const db = require("../config/database");

// Obtener productos
router.get("/", (req, res) => {

    db.query("SELECT * FROM productos", (error, resultados) => {

        if (error) {
            return res.status(500).json(error);
        }

        res.json(resultados);

    });

});

// Agregar producto
router.post("/", (req, res) => {

    const { nombre, descripcion, precio, categoria, imagen } = req.body;

    const sql = `
        INSERT INTO productos
        (nombre, descripcion, precio, categoria, imagen)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [nombre, descripcion, precio, categoria, imagen],
        (error) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Producto agregado correctamente"
            });

        }
    );

});

// Editar producto
router.put("/:id", (req, res) => {

    const { nombre, descripcion, precio, categoria, imagen } = req.body;

    const sql = `
        UPDATE productos
        SET nombre=?,
            descripcion=?,
            precio=?,
            categoria=?,
            imagen=?
        WHERE id=?
    `;

    db.query(
        sql,
        [nombre, descripcion, precio, categoria, imagen, req.params.id],
        (error) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Producto actualizado"
            });

        }
    );

});

// Eliminar producto
router.delete("/:id", (req, res) => {

    db.query(
        "DELETE FROM productos WHERE id=?",
        [req.params.id],
        (error) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Producto eliminado"
            });

        }
    );

});

module.exports = router;