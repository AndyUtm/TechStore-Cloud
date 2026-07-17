const URL = "http://localhost:3000/api/productos";

// Variable para saber si estamos editando
let productoEditando = null;

// ====================================
// CARGAR PRODUCTOS
// ====================================
async function cargarProductos() {

    try {

        const respuesta = await fetch(URL);
        const productos = await respuesta.json();

        let html = "";

        productos.forEach(producto => {

            html += `
            <tr>

                <td>${producto.id}</td>

                <td>
                    <img
                        src="http://localhost:3000/uploads/${producto.imagen}"
                        width="70"
                        height="70"
                        style="object-fit:cover;border-radius:8px;">
                </td>

                <td>${producto.nombre}</td>

                <td>$${producto.precio}</td>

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

        document.getElementById("tablaProductos").innerHTML = html;

    } catch (error) {

        console.error(error);
        alert("Error al cargar productos");

    }

}

// ====================================
// GUARDAR O ACTUALIZAR
// ====================================
async function guardarProducto() {

    if (
        document.getElementById("nombre").value.trim() === "" ||
        document.getElementById("descripcion").value.trim() === "" ||
        document.getElementById("precio").value.trim() === "" ||
        document.getElementById("categoria").value.trim() === ""
    ) {
        alert("Complete todos los campos.");
        return;
    }

    // ==========================
    // SUBIR LA IMAGEN
    // ==========================
    const archivo = document.getElementById("archivoImagen").files[0];

    let nombreImagen = document.getElementById("imagen").value;

    if (archivo) {

        const formData = new FormData();

        formData.append("imagen", archivo);

        const respuestaUpload = await fetch("http://localhost:3000/api/upload", {

            method: "POST",

            body: formData

        });

        const datos = await respuestaUpload.json();

        nombreImagen = datos.nombre;

    }

    // ==========================
    // GUARDAR PRODUCTO
    // ==========================

    const producto = {

        nombre: document.getElementById("nombre").value,

        descripcion: document.getElementById("descripcion").value,

        precio: document.getElementById("precio").value,

        categoria: document.getElementById("categoria").value,

        imagen: nombreImagen

    };

    let metodo = "POST";
    let url = URL;

    if (productoEditando !== null) {

        metodo = "PUT";
        url = URL + "/" + productoEditando;

    }

    await fetch(url, {

        method: metodo,

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(producto)

    });

    alert(
        productoEditando === null
            ? "Producto agregado correctamente."
            : "Producto actualizado correctamente."
    );

    limpiarFormulario();

    productoEditando = null;

    cargarProductos();

}

// ====================================
// EDITAR
// ====================================
async function editarProducto(id) {

    const respuesta = await fetch(URL);

    const productos = await respuesta.json();

    const producto = productos.find(p => p.id == id);

    productoEditando = id;

    document.getElementById("nombre").value = producto.nombre;

    document.getElementById("descripcion").value = producto.descripcion;

    document.getElementById("precio").value = producto.precio;

    document.getElementById("categoria").value = producto.categoria;

    document.getElementById("imagen").value = producto.imagen;

    document.getElementById("vistaPrevia").src =
    "http://localhost:3000/uploads/" + producto.imagen;

}

// ====================================
// ELIMINAR
// ====================================
async function eliminarProducto(id) {

    if (!confirm("¿Desea eliminar este producto?")) return;

    try {

        await fetch(URL + "/" + id, {

            method: "DELETE"

        });

        cargarProductos();

    } catch (error) {

        console.error(error);

    }

}

// ====================================
// LIMPIAR FORMULARIO
// ====================================
function limpiarFormulario() {

    document.getElementById("nombre").value = "";

    document.getElementById("descripcion").value = "";

    document.getElementById("precio").value = "";

    document.getElementById("categoria").value = "";

    document.getElementById("imagen").value = "";

    document.getElementById("archivoImagen").value = "";

    document.getElementById("vistaPrevia").src =
        "images/no-image.png";

}

// ====================================
// VISTA PREVIA
// ====================================
document.getElementById("archivoImagen").addEventListener("change", function () {

    const archivo = this.files[0];

    if (!archivo) return;

    const lector = new FileReader();

    lector.onload = function (e) {

        document.getElementById("vistaPrevia").src = e.target.result;

    };

    lector.readAsDataURL(archivo);

    document.getElementById("imagen").value = archivo.name;

});

// ====================================
// INICIAR
// ====================================
cargarProductos();