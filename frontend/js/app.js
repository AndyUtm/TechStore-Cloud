// ==========================
// URL DEL BACKEND EN RAILWAY
// ==========================
const URL = "https://techstore-cloud-production-2a54.up.railway.app/api/productos";

const API_URL = "https://techstore-cloud-production-2a54.up.railway.app";

// Variables globales
let productos = [];
let carrito = [];

// ==========================
// CARGAR CARRITO GUARDADO
// ==========================
const carritoGuardado = localStorage.getItem("carrito");

if (carritoGuardado) {
    carrito = JSON.parse(carritoGuardado);
}

// ==========================
// CARGAR PRODUCTOS
// ==========================
async function cargarProductos() {

    try {

        const respuesta = await fetch(URL);

        if (!respuesta.ok) {
            throw new Error("Error al obtener los productos");
        }

        productos = await respuesta.json();

        mostrarProductos(productos);

    } catch (error) {

        console.error("Error al cargar productos:", error);

        document.getElementById("productos").innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger">
                    No se pudieron cargar los productos.
                </div>
            </div>
        `;

    }

}

// ==========================
// MOSTRAR PRODUCTOS
// ==========================
function mostrarProductos(listaProductos) {

    let html = "";

    if (listaProductos.length === 0) {

        html = `
            <div class="col-12 text-center">
                <p class="text-muted">
                    No se encontraron productos.
                </p>
            </div>
        `;

    } else {

        listaProductos.forEach(producto => {

            html += `
            <div class="col-12 col-sm-6 col-lg-4 mb-4">

                <div class="card h-100 shadow">

                    <img
                        src="${API_URL}/uploads/${producto.imagen}"
                        class="card-img-top"
                        alt="${producto.nombre}"
                        onerror="this.src='images/no-image.png';">

                    <div class="card-body d-flex flex-column">

                        <h5>${producto.nombre}</h5>

                        <p>${producto.descripcion}</p>

                        <h4 class="text-primary">
                            $${Number(producto.precio).toFixed(2)}
                        </h4>

                        <button
                            class="btn btn-primary w-100 mt-auto"
                            onclick="agregarCarrito(${producto.id})">

                            🛒 Agregar al carrito

                        </button>

                        <button
                            class="btn btn-outline-secondary w-100 mt-2"
                            onclick="verDetalle(${producto.id})">

                            👁️ Ver detalles

                        </button>

                    </div>

                </div>

            </div>
            `;

        });

    }

    document.getElementById("productos").innerHTML = html;

}

// ==========================
// AGREGAR AL CARRITO
// ==========================
function agregarCarrito(id) {

    const producto = productos.find(p => p.id == id);

    if (!producto) {
        return;
    }

    carrito.push(producto);

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    actualizarCarrito();

}

// ==========================
// ACTUALIZAR CARRITO
// ==========================
function actualizarCarrito() {

    document.getElementById(
        "contador-carrito"
    ).textContent = carrito.length;

    let html = "";
    let total = 0;

    carrito.forEach((producto, index) => {

        total += Number(producto.precio);

        html += `
        <div class="card mb-2">

            <div class="card-body">

                <h6>${producto.nombre}</h6>

                <p>
                    $${Number(producto.precio).toFixed(2)}
                </p>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="eliminarProducto(${index})">

                    🗑️ Eliminar

                </button>

            </div>

        </div>
        `;

    });

    if (carrito.length === 0) {

        html = `
            <p class="text-muted">
                Tu carrito está vacío.
            </p>
        `;

    }

    document.getElementById(
        "lista-carrito"
    ).innerHTML = html;

    document.getElementById(
        "total"
    ).textContent =
        "Total: $" + total.toFixed(2);

}

// ==========================
// ELIMINAR DEL CARRITO
// ==========================
function eliminarProducto(index) {

    carrito.splice(index, 1);

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    actualizarCarrito();

}

// ==========================
// BUSCADOR
// ==========================
const buscador = document.getElementById("buscar");

if (buscador) {

    buscador.addEventListener(
        "keyup",
        function () {

            const texto =
                this.value.toLowerCase();

            const filtrados =
                productos.filter(producto =>
                    producto.nombre
                        .toLowerCase()
                        .includes(texto)
                );

            mostrarProductos(filtrados);

        }
    );

}

// ==========================
// FILTRO POR CATEGORÍAS
// ==========================
const botonesCategoria =
    document.querySelectorAll(".categoria");

botonesCategoria.forEach(boton => {

    boton.addEventListener(
        "click",
        () => {

            const categoria =
                boton.dataset.categoria;

            if (categoria === "Todos") {

                mostrarProductos(productos);

                return;

            }

            const filtrados =
                productos.filter(producto =>
                    producto.categoria === categoria
                );

            mostrarProductos(filtrados);

        }
    );

});

// ==========================
// VER DETALLE
// ==========================
function verDetalle(id) {

    const producto =
        productos.find(p => p.id == id);

    if (!producto) {
        return;
    }

    document.getElementById(
        "tituloModal"
    ).textContent = producto.nombre;

    document.getElementById(
        "imagenModal"
    ).src =
        `${API_URL}/uploads/${producto.imagen}`;

    document.getElementById(
        "precioModal"
    ).textContent =
        "$" + Number(producto.precio).toFixed(2);

    document.getElementById(
        "descripcionModal"
    ).textContent =
        producto.descripcion;

    document.getElementById(
        "categoriaModal"
    ).textContent =
        producto.categoria;

    const modal =
        new bootstrap.Modal(
            document.getElementById(
                "modalProducto"
            )
        );

    modal.show();

}

// ==========================
// INICIAR APLICACIÓN
// ==========================
cargarProductos();

actualizarCarrito();