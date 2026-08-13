// ==================================================
//                 ORBYT JAVASCRIPT
// ==================================================



// ==================================================
//              ORGANIZA TU ESPACIO
// ==================================================


// Seleccionar botones de espacios

const botonesEspacio =
    document.querySelectorAll(".espacio-btn");


// Elementos que vamos a modificar

const nombreEspacio =
    document.getElementById("nombre-espacio");

const descripcionEspacio =
    document.getElementById("descripcion-espacio");


// Contenedor de recomendaciones

const recomendaciones =
    document.querySelector(".recomendaciones");


// Información de cada espacio

const espacios = {

    escritorio: {

        nombre: "Escritorio",

        descripcion:
        "Mantén tus herramientas esenciales organizadas y siempre al alcance.",

        productos: [
            "Desk Module",
            "Cable Dock",
            "Drawer Box"
        ]

    },


    homeoffice: {

        nombre: "Home Office",

        descripcion:
        "Crea un entorno de trabajo limpio, funcional y pensado para mantener el enfoque.",

        productos: [
            "Wall Organizer",
            "Desk Module",
            "Storage Box"
        ]

    },


    dormitorio: {

        nombre: "Dormitorio",

        descripcion:
        "Aprovecha cada espacio y crea un ambiente más limpio, equilibrado y tranquilo.",

        productos: [
            "Wall Organizer",
            "Drawer Box",
            "Storage Box"
        ]

    }

};



// ==================================================
//          ACTUALIZAR ESPACIO SELECCIONADO
// ==================================================

function actualizarEspacio(espacioSeleccionado) {

    const espacio =
        espacios[espacioSeleccionado];

    if (!espacio) {
        return;
    }


    // Cambiar nombre

    nombreEspacio.textContent =
        espacio.nombre;


    // Cambiar descripción

    descripcionEspacio.textContent =
        espacio.descripcion;


    // Limpiar recomendaciones anteriores

    recomendaciones.innerHTML = "";


    // Crear nuevas recomendaciones

    espacio.productos.forEach(function(producto) {

        const elemento =
            document.createElement("span");

        elemento.textContent =
            producto;

        recomendaciones.appendChild(elemento);

    });

}



// ==================================================
//          DETECTAR CLIC EN LOS ESPACIOS
// ==================================================

botonesEspacio.forEach(function(boton) {

    boton.addEventListener("click", function() {


        // Quitar estado activo de todos

        botonesEspacio.forEach(function(btn) {

            btn.classList.remove("active");

        });


        // Activar botón seleccionado

        boton.classList.add("active");


        // Obtener espacio seleccionado

        const espacioSeleccionado =
            boton.dataset.espacio;


        // Actualizar información

        actualizarEspacio(
            espacioSeleccionado
        );

    });

});





// ==================================================
//              CONSTRUYE TU ORBYT
// ==================================================


// Seleccionar botones de módulos

const botonesModulo =
    document.querySelectorAll(".modulo-btn");


// Contenedor de la previsualización

const sistemaModulos =
    document.getElementById("sistema-modulos");


// Contador de módulos

const contadorModulos =
    document.getElementById("contador-modulos");


// Botón para reiniciar

const botonReiniciar =
    document.getElementById("reiniciar");


// Lista de módulos seleccionados

let modulosSeleccionados = [];



// ==================================================
//              INFORMACIÓN DE MÓDULOS
// ==================================================


// Cada módulo tiene:
// - imagen
// - descripción
//
// IMPORTANTE:
// Los nombres deben coincidir EXACTAMENTE
// con el atributo data-modulo del HTML.

const informacionModulos = {


    // ==================================================
    // DESK MODULE
    // ==================================================

    "Desk Module": {

        imagen: "images/deskmodule1.png",

        descripcion:
        "Organización para escritorio"

    },


    // ==================================================
    // DESK MODULE LIGHT COLORED
    // ==================================================

    "Desk Module Light Colored": {

        imagen: "images/deskmodule2.png",

        descripcion:
        "Organización para escritorio"

    },


    // ==================================================
    // DRAWER BOX
    // ==================================================

    "Drawer Box": {

        imagen: "images/drawer1.png",

        descripcion:
        "Almacenamiento modular"

    },


    // ==================================================
    // DRAWER BOX LIGHT COLORED
    // ==================================================

    "Drawer Box Light Colored": {

        imagen: "images/drawer3.png",

        descripcion:
        "Almacenamiento modular"

    },


    // ==================================================
    // WALL ORGANIZER
    // ==================================================

    "Wall Organizer": {

        imagen: "images/Wall organizer1.png",

        descripcion:
        "Organización vertical"

    },


    // ==================================================
    // WALL ORGANIZER LIGHT COLORED
    // ==================================================

    "Wall Organizer Light Colored": {

        imagen: "images/Wall organizer3.png",

        descripcion:
        "Organización vertical"

    }

};



// ==================================================
//              AÑADIR MÓDULOS
// ==================================================

botonesModulo.forEach(function(boton) {

    boton.addEventListener("click", function() {


        // Obtener nombre del módulo

        const modulo =
            boton.dataset.modulo;


        // Verificar que el módulo existe

        if (!informacionModulos[modulo]) {

            console.error(
                "No existe información para el módulo:",
                modulo
            );

            return;

        }


        // Añadir módulo a la lista

        modulosSeleccionados.push(modulo);


        // Actualizar previsualización

        mostrarModulos();

    });

});



// ==================================================
//          MOSTRAR PREVISUALIZACIÓN
// ==================================================

function mostrarModulos() {


    // Limpiar previsualización anterior

    sistemaModulos.innerHTML = "";



    // Si no hay módulos seleccionados

    if (modulosSeleccionados.length === 0) {

        const mensaje =
            document.createElement("p");


        mensaje.classList.add(
            "sistema-vacio"
        );


        mensaje.textContent =
            "Selecciona un módulo para comenzar.";


        sistemaModulos.appendChild(
            mensaje
        );

    }



    // Crear cada módulo seleccionado

    modulosSeleccionados.forEach(function(modulo) {


        // Obtener información del módulo

        const informacion =
            informacionModulos[modulo];


        // Crear tarjeta

        const elemento =
            document.createElement("div");


        elemento.classList.add(
            "modulo-seleccionado"
        );



        // ==================================================
        // CONTENEDOR DE IMAGEN
        // ==================================================

        const contenedorImagen =
            document.createElement("div");


        contenedorImagen.classList.add(
            "modulo-imagen"
        );



        // Crear imagen

        const imagen =
            document.createElement("img");


        imagen.src =
            informacion.imagen;


        imagen.alt =
            modulo;


        // Evitar problemas si la imagen no existe

        imagen.onerror = function() {

            console.error(
                "No se encontró la imagen:",
                informacion.imagen
            );

        };



        // ==================================================
        // NOMBRE
        // ==================================================

        const nombre =
            document.createElement("p");


        nombre.classList.add(
            "modulo-nombre"
        );


        nombre.textContent =
            modulo;



        // ==================================================
        // DESCRIPCIÓN
        // ==================================================

        const descripcion =
            document.createElement("span");


        descripcion.classList.add(
            "modulo-descripcion"
        );


        descripcion.textContent =
            informacion.descripcion;



        // ==================================================
        // CONSTRUIR TARJETA
        // ==================================================

        contenedorImagen.appendChild(
            imagen
        );


        elemento.appendChild(
            contenedorImagen
        );


        elemento.appendChild(
            nombre
        );


        elemento.appendChild(
            descripcion
        );



        // ==================================================
        // AÑADIR TARJETA AL SISTEMA
        // ==================================================

        sistemaModulos.appendChild(
            elemento
        );

    });



    // ==================================================
    // ACTUALIZAR CONTADOR
    // ==================================================

    contadorModulos.textContent =
        modulosSeleccionados.length;

}



// ==================================================
//                  REINICIAR SISTEMA
// ==================================================

botonReiniciar.addEventListener(
    "click",
    function() {


        // Vaciar lista

        modulosSeleccionados = [];


        // Actualizar pantalla

        mostrarModulos();

    }
);



// ==================================================
//              ESTADO INICIAL
// ==================================================


// Mostrar mensaje inicial

mostrarModulos();