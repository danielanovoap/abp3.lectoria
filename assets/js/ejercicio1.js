// LECTORIA
// Seguimiento del Desarrollo Lector Infantil

// Arreglo principal
let ninos = JSON.parse(localStorage.getItem("ninos")) || [];

// Formularios
const formNino = document.getElementById("formNino");
const formSesion = document.getElementById("formSesion");

// Tabla
const tablaHistorial = document.getElementById("tablaHistorial");

// Selección
const listaNinos = document.getElementById("listaNinos");

// Estadísticas
const totalNinos = document.getElementById("totalNinos");
const totalSesiones = document.getElementById("totalSesiones");
const promedioPalabras = document.getElementById("promedioPalabras");
const promedioErrores = document.getElementById("promedioErrores");

// Guardar información
function guardarDatos() {

    localStorage.setItem("ninos", JSON.stringify(ninos));

}

// Cargar información

function iniciarAplicacion() {

    actualizarSelect();

    mostrarHistorial();

    actualizarEstadisticas();

}

iniciarAplicacion();


// Registrar Niño

formNino.addEventListener("submit", function (e) {

    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const edad = Number(document.getElementById("edad").value);
    const curso = document.getElementById("curso").value.trim();
    const diagnostico = document.getElementById("diagnostico").value.trim();
    const apoderado = document.getElementById("apoderado").value.trim();

    if (nombre === "" || edad <= ""|| curso === "") {

        alert("Complete todos los campos obligatorios.");

        return;

    }

    const nuevoNino = {

        id: Date.now(),

        nombre,

        edad,

        curso,

        diagnostico,

        apoderado,

        sesiones: []

    };

    ninos.push(nuevoNino);

    guardarDatos();

    actualizarSelect();

    actualizarEstadisticas();

    alert("Niño registrado correctamente.");

    formNino.reset();

});

// Registrar Sesión

formSesion.addEventListener("submit", function (e) {

    e.preventDefault();

    const idNino = Number(listaNinos.value);

    if (idNino === 0 || listaNinos.value === "") {

        alert("Seleccione al usuario.");

        return;

    }

    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;
    const actividad = document.getElementById("actividad").value.trim();
    const palabras = Number(document.getElementById("palabras").value);
    const errores = Number(document.getElementById("errores").value);
    const observacion = document.getElementById("observacion").value.trim();

    if (fecha === "" || actividad === "") {

        alert("Complete la información de la sesión.");

        return;

    }

    const sesion = {

        id: Date.now(),

        fecha,
        hora,
        actividad,
        palabras,
        errores,
        observacion

    };

    const nino = ninos.find(n => n.id === idNino);

    if (nino) {

        nino.sesiones.push(sesion);

        guardarDatos();

        mostrarHistorial();

        actualizarEstadisticas();

        alert("Sesión registrada correctamente.");

        formSesion.reset();

    }

});


// Actualizar 

function actualizarSelect() {

    listaNinos.innerHTML = `
        <option value="">Seleccione al usuario</option>
    `;

    for (let nino of ninos) {

        listaNinos.innerHTML += `
            <option value="${nino.id}">
                ${nino.nombre}
            </option>
        `;

    }

}


// Mostrar Historial

function mostrarHistorial() {

    tablaHistorial.innerHTML = "";

    for (let nino of ninos) {

        for (let sesion of nino.sesiones) {

            tablaHistorial.innerHTML += `

            <tr>

                <td>${nino.nombre}</td>

                <td>${sesion.fecha}</td>

                <td>${sesion.actividad}</td>

                <td>${sesion.palabras}</td>

                <td>${sesion.errores}</td>

                <td>

                    <button onclick="eliminarSesion(${nino.id}, ${sesion.id})">Eliminar</button>

                </td>

            </tr>

            `;

        }

    }

}


// Eliminar Sesión

function eliminarSesion(idNino, idSesion) {

    if (!confirm("¿Desea eliminar esta sesión?")) {

        return;

    }

    const nino = ninos.find(n => n.id === idNino);

    if (nino) {

        nino.sesiones = nino.sesiones.filter(s => s.id !== idSesion);

        guardarDatos();

        mostrarHistorial();

        actualizarEstadisticas();

    }

}


// ACTUALIZAR ESTADÍSTICAS

function actualizarEstadisticas() {

    totalNinos.textContent = ninos.length;

    let cantidadSesiones = 0;
    let totalPalabras = 0;
    let totalErrores = 0;

    for (let nino of ninos) {

        cantidadSesiones += nino.sesiones.length;

        for (let sesion of nino.sesiones) {

            totalPalabras += sesion.palabras;
            totalErrores += sesion.errores;

        }

    }

    totalSesiones.textContent = cantidadSesiones;

    if (cantidadSesiones > 0) {

        promedioPalabras.textContent = (totalPalabras / cantidadSesiones).toFixed(1);
        promedioErrores.textContent = (totalErrores / cantidadSesiones).toFixed(1);

    } else {

        promedioPalabras.textContent = 0;
        promedioErrores.textContent = 0;

    }

}


// ELIMINAR USUARIO

function eliminarNino(id) {

    if (!confirm("¿Está seguro de eliminar este usuario?")) {
        return;
    }

    ninos = ninos.filter(nino => nino.id !== id);

    guardarDatos();

    actualizarSelect();

    mostrarHistorial();

    actualizarEstadisticas();

}