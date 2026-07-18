// ====================================
// LOGIN.JS
// ====================================

console.log("✅ login.js cargado correctamente");


// ====================================
// ESPERAR A QUE CARGUE EL HTML
// ====================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("✅ Página de login cargada");


    // ====================================
    // URL DEL BACKEND EN RAILWAY
    // ====================================

    const API_URL =
        "https://techstore-cloud-production-2a54.up.railway.app";


    // ====================================
    // ELEMENTOS DEL HTML
    // ====================================

    const usuarioInput =
        document.getElementById("usuario");

    const passwordInput =
        document.getElementById("password");

    const btnLogin =
        document.getElementById("btnLogin");

    const mensaje =
        document.getElementById("mensaje");


    // ====================================
    // VERIFICAR ELEMENTOS
    // ====================================

    if (
        !usuarioInput ||
        !passwordInput ||
        !btnLogin ||
        !mensaje
    ) {

        console.error(
            "❌ Error: No se encontraron los elementos del login."
        );

        return;

    }


    console.log(
        "✅ Todos los elementos del login fueron encontrados."
    );


    // ====================================
    // MOSTRAR MENSAJE
    // ====================================

    function mostrarMensaje(texto) {

        mensaje.textContent = texto;

        mensaje.classList.remove("d-none");

    }


    // ====================================
    // OCULTAR MENSAJE
    // ====================================

    function ocultarMensaje() {

        mensaje.textContent = "";

        mensaje.classList.add("d-none");

    }


    // ====================================
    // INICIAR SESIÓN
    // ====================================

    async function iniciarSesion() {

        console.log(
            "🔐 Botón de iniciar sesión presionado."
        );


        ocultarMensaje();


        // ====================================
        // OBTENER DATOS
        // ====================================

        const usuario =
            usuarioInput.value.trim();

        const password =
            passwordInput.value.trim();


        console.log(
            "Usuario:",
            usuario
        );


        // ====================================
        // VALIDAR CAMPOS
        // ====================================

        if (!usuario || !password) {

            mostrarMensaje(
                "Ingrese usuario y contraseña."
            );

            return;

        }


        // ====================================
        // DESACTIVAR BOTÓN
        // ====================================

        btnLogin.disabled = true;

        btnLogin.textContent =
            "Iniciando sesión...";


        try {

            console.log(
                "📡 Enviando datos a:",
                API_URL + "/api/login"
            );


            // ====================================
            // PETICIÓN AL BACKEND
            // ====================================

            const respuesta =
                await fetch(
                    API_URL + "/api/login",
                    {

                        method: "POST",

                        headers: {

                            "Content-Type":
                                "application/json"

                        },

                        body:
                            JSON.stringify({

                                usuario:
                                    usuario,

                                password:
                                    password

                            })

                    }
                );


            console.log(
                "📡 Código de respuesta:",
                respuesta.status
            );


            // ====================================
            // OBTENER RESPUESTA
            // ====================================

            const datos =
                await respuesta.json();


            console.log(
                "📦 Respuesta del servidor:",
                datos
            );


            // ====================================
            // LOGIN INCORRECTO
            // ====================================

            if (!respuesta.ok) {

                mostrarMensaje(
                    datos.mensaje ||
                    "Usuario o contraseña incorrectos."
                );

                return;

            }


            // ====================================
            // LOGIN CORRECTO
            // ====================================

            console.log(
                "✅ Login realizado correctamente."
            );


            // ====================================
            // GUARDAR SESIÓN
            // ====================================

            localStorage.setItem(
                "adminLogueado",
                "true"
            );


            localStorage.setItem(
                "adminUsuario",
                datos.usuario
            );


            // ====================================
            // REDIRECCIONAR AL ADMIN
            // ====================================

            window.location.href =
                "admin.html";

        }


        // ====================================
        // ERROR DE CONEXIÓN
        // ====================================

        catch (error) {

            console.error(
                "❌ Error al conectar con el backend:",
                error
            );


            mostrarMensaje(
                "No se pudo conectar con el servidor."
            );

        }


        // ====================================
        // FINALIZAR
        // ====================================

        finally {

            btnLogin.disabled = false;

            btnLogin.textContent =
                "🔐 Iniciar sesión";

        }

    }


    // ====================================
    // BOTÓN INICIAR SESIÓN
    // ====================================

    btnLogin.addEventListener(
        "click",
        iniciarSesion
    );


    // ====================================
    // ENTER PARA INICIAR SESIÓN
    // ====================================

    passwordInput.addEventListener(
        "keypress",
        function (event) {

            if (event.key === "Enter") {

                iniciarSesion();

            }

        }
    );


});