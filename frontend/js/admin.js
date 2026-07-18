// ====================================
// URLS DEL BACKEND EN RAILWAY
// ====================================

const API_URL = "https://techstore-cloud-production-2a54.up.railway.app";

const URL = `${API_URL}/api/productos`;


// Variable para saber si estamos editando
let productoEditando = null;


// ====================================
// CARGAR PRODUCTOS
// ====================================

async function cargarProductos() {

    try {

        const respuesta = await fetch(URL);

        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar los productos");
        }

        const productos = await respuesta.json();

        let html = "";

        productos.forEach(producto => {

            html += `
            <tr>

                <td>${producto.id}</td>

                <td>

                    <img
                        src="${API_URL}/uploads/${producto.imagen}"
                        width="70"
                        height="70"
                        style="object-fit:cover;border-radius:8px;"
                        onerror="this.src='images/no-image.png';">

                </td>

                <td>${producto.nombre}</td>

                <td>$${Number(producto.precio).toFixed(2)}</td>

                <td>

                    <span class="badge bg-primary">

                        ${producto.categoria}

                    </span>

                </td>

                <td>

                    <button
                        class="btn btn-warning btn-sm"
                        onclick="editarProducto(${producto.id})">

                        ✏️

                    </button>

                    <button
                        class="btn btn-danger btn-sm ms-2"
                        onclick="eliminarProducto(${producto.id})">

                        🗑️

                    </button>

                </td>

            </tr>
            `;

        });

        document.getElementById(
            "tablaProductos"
        ).innerHTML = html;

    } catch (error) {

        console.error(
            "Error al cargar productos:",
            error
        );

        alert(
            "Error al cargar los productos."
        );

    }

}


// ====================================
// GUARDAR O ACTUALIZAR PRODUCTO
// ====================================

async function guardarProducto() {

    // Validar campos
    if (
        document.getElementById("nombre").value.trim() === "" ||
        document.getElementById("descripcion").value.trim() === "" ||
        document.getElementById("precio").value.trim() === "" ||
        document.getElementById("categoria").value.trim() === ""
    ) {

        alert(
            "Complete todos los campos."
        );

        return;

    }


    try {

        // ====================================
        // SUBIR IMAGEN
        // ====================================

        const archivo =
            document.getElementById(
                "archivoImagen"
            ).files[0];

        let nombreImagen =
            document.getElementById(
                "imagen"
            ).value;


        if (archivo) {

            const formData =
                new FormData();

            formData.append(
                "imagen",
                archivo
            );


            const respuestaUpload =
                await fetch(
                    `${API_URL}/api/upload`,
                    {

                        method: "POST",

                        body: formData

                    }
                );


            if (!respuestaUpload.ok) {

                throw new Error(
                    "Error al subir la imagen"
                );

            }


            const datos =
                await respuestaUpload.json();


            nombreImagen =
                datos.nombre;

        }


        // ====================================
        // CREAR PRODUCTO
        // ====================================

        const producto = {

            nombre:
                document.getElementById(
                    "nombre"
                ).value,

            descripcion:
                document.getElementById(
                    "descripcion"
                ).value,

            precio:
                document.getElementById(
                    "precio"
                ).value,

            categoria:
                document.getElementById(
                    "categoria"
                ).value,

            imagen:
                nombreImagen

        };


        // ====================================
        // DETERMINAR POST O PUT
        // ====================================

        let metodo = "POST";

        let url = URL;


        if (
            productoEditando !== null
        ) {

            metodo = "PUT";

            url =
                URL +
                "/" +
                productoEditando;

        }


        // ====================================
        // GUARDAR EN LA BASE DE DATOS
        // ====================================

        const respuesta =
            await fetch(
                url,
                {

                    method: metodo,

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body:
                        JSON.stringify(
                            producto
                        )

                }
            );


        if (!respuesta.ok) {

            throw new Error(
                "Error al guardar el producto"
            );

        }


        alert(

            productoEditando === null

                ? "Producto agregado correctamente."

                : "Producto actualizado correctamente."

        );


        // Limpiar formulario
        limpiarFormulario();


        // Salir del modo edición
        productoEditando = null;


        // Actualizar tabla
        cargarProductos();


    } catch (error) {

        console.error(
            "Error:",
            error
        );

        alert(
            "Ocurrió un error al guardar el producto."
        );

    }

}


// ====================================
// EDITAR PRODUCTO
// ====================================

async function editarProducto(id) {

    try {

        const respuesta =
            await fetch(URL);

        const productos =
            await respuesta.json();


        const producto =
            productos.find(
                p => p.id == id
            );


        if (!producto) {

            alert(
                "Producto no encontrado."
            );

            return;

        }


        // Guardar ID
        productoEditando = id;


        // Cargar datos
        document.getElementById(
            "nombre"
        ).value =
            producto.nombre;


        document.getElementById(
            "descripcion"
        ).value =
            producto.descripcion;


        document.getElementById(
            "precio"
        ).value =
            producto.precio;


        document.getElementById(
            "categoria"
        ).value =
            producto.categoria;


        document.getElementById(
            "imagen"
        ).value =
            producto.imagen;


        // Mostrar imagen actual
        document.getElementById(
            "vistaPrevia"
        ).src =
            `${API_URL}/uploads/${producto.imagen}`;


        // Subir hasta el formulario
        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });


    } catch (error) {

        console.error(
            "Error al editar:",
            error
        );

        alert(
            "No se pudo cargar el producto."
        );

    }

}


// ====================================
// ELIMINAR PRODUCTO
// ====================================

async function eliminarProducto(id) {

    if (
        !confirm(
            "¿Desea eliminar este producto?"
        )
    ) {

        return;

    }


    try {

        const respuesta =
            await fetch(
                URL + "/" + id,
                {

                    method: "DELETE"

                }
            );


        if (!respuesta.ok) {

            throw new Error(
                "Error al eliminar"
            );

        }


        alert(
            "Producto eliminado correctamente."
        );


        cargarProductos();


    } catch (error) {

        console.error(
            "Error:",
            error
        );

        alert(
            "No se pudo eliminar el producto."
        );

    }

}


// ====================================
// LIMPIAR FORMULARIO
// ====================================

function limpiarFormulario() {

    document.getElementById(
        "nombre"
    ).value = "";


    document.getElementById(
        "descripcion"
    ).value = "";


    document.getElementById(
        "precio"
    ).value = "";


    document.getElementById(
        "categoria"
    ).value = "";


    document.getElementById(
        "imagen"
    ).value = "";


    document.getElementById(
        "archivoImagen"
    ).value = "";


    document.getElementById(
        "vistaPrevia"
    ).src =
        "images/no-image.png";

}


// ====================================
// VISTA PREVIA DE LA IMAGEN
// ====================================

const archivoImagen =
    document.getElementById(
        "archivoImagen"
    );


if (archivoImagen) {

    archivoImagen.addEventListener(
        "change",
        function () {

            const archivo =
                this.files[0];


            if (!archivo) {

                return;

            }


            // Mostrar vista previa
            const lector =
                new FileReader();


            lector.onload =
                function (e) {

                    document.getElementById(
                        "vistaPrevia"
                    ).src =
                        e.target.result;

                };


            lector.readAsDataURL(
                archivo
            );


            // Guardar nombre temporal
            document.getElementById(
                "imagen"
            ).value =
                archivo.name;

        }
    );

}


// ====================================
// INICIAR
// ====================================

cargarProductos();