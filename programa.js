// Proyecto Grupo 6 - Gimnasio
// Diccionario de socios y arreglo de asistencia

const socios = {};
let asistencia = [];

function principal() {
    let opcion = "";
    while (opcion != "0") {
        opcion = prompt(
            "MENÚ PRINCIPAL\n" +
            "1. Gestionar diccionario\n" +
            "2. Gestionar arreglo\n" +
            "0. Salir"
        );

        switch (opcion) {
            case "1":
                gestionarDiccionario();
                break;
            case "2":
                gestionarArreglo();
                break;
            case "0":
                alert("Programa finalizado");
                break;
            default:
                alert("Opción incorrecta");
                break;
        }
    }
}

// --- PARTE 1: CRUD DEL DICCIONARIO (SOCIOS) ---

function gestionarDiccionario() {
    let opcion = "";
    while (opcion != "0") {
        opcion = prompt(
            "GESTIÓN DEL DICCIONARIO\n" +
            "1. Registrar\n" +
            "2. Consultar\n" +
            "3. Listar\n" +
            "4. Editar\n" +
            "5. Eliminar\n" +
            "0. Regresar"
        );

        switch (opcion) {
            case "1":
                registrarSocio();
                break;
            case "2":
                consultarSocio();
                break;
            case "3":
                listarSocios();
                break;
            case "4":
                editarSocio();
                break;
            case "5":
                eliminarSocio();
                break;
            case "0":
                break;
            default:
                alert("Opción incorrecta");
                break;
        }
    }
}

function registrarSocio() {
    let codigo = prompt("Ingrese el código del socio:");
    if (codigo == null || codigo == "") {
        alert("Debe ingresar un código");
        return;
    }

    if (socios[codigo]) {
        alert("La clave ya se encuentra registrada.");
        return;
    }

    let nombres = prompt("Ingrese los nombres:");
    let apellidos = prompt("Ingrese los apellidos:");
    let edad = Number(prompt("Ingrese la edad:"));
    let tipoMembresia = prompt("Ingrese el tipo de membresía (Mensual, Trimestral, Anual):");
    let estadoTexto = prompt("¿Estado activo? (si / no):");

    if (nombres == null || nombres == "" || apellidos == null || apellidos == "" || tipoMembresia == null || tipoMembresia == "" || estadoTexto == null || estadoTexto == "") {
        alert("Todos los campos son obligatorios");
        return;
    }

    if (isNaN(edad) || edad <= 0) {
        alert("La edad debe ser un número válido");
        return;
    }

    let estado = false;
    if (estadoTexto == "si" || estadoTexto == "SI" || estadoTexto == "true") {
        estado = true;
    } else if (estadoTexto == "no" || estadoTexto == "NO" || estadoTexto == "false") {
        estado = false;
    } else {
        alert("En estado activo escriba 'si' o 'no'");
        return;
    }

    socios[codigo] = {
        nombres: nombres,
        apellidos: apellidos,
        edad: edad,
        tipoMembresia: tipoMembresia,
        estado: estado
    };

    alert("Socio registrado correctamente");
}

function consultarSocio() {
    let codigo = prompt("Ingrese el código del socio a consultar:");
    if (codigo == null || codigo == "") {
        alert("Debe ingresar un código");
        return;
    }

    if (socios[codigo]) {
        let estadoTexto = socios[codigo].estado ? "Activo" : "Inactivo";
        alert(
            "Código: " + codigo + "\n" +
            "Nombres: " + socios[codigo].nombres + "\n" +
            "Apellidos: " + socios[codigo].apellidos + "\n" +
            "Edad: " + socios[codigo].edad + "\n" +
            "Tipo de membresía: " + socios[codigo].tipoMembresia + "\n" +
            "Estado: " + estadoTexto
        );
    } else {
        alert("Registro no encontrado.");
    }
}

function listarSocios() {
    let claves = Object.keys(socios);

    if (claves.length == 0) {
        alert("No hay socios registrados");
        return;
    }

    let lista = "";
    for (let i = 0; i < claves.length; i++) {
        let clave = claves[i];
        let socio = socios[clave];
        let estadoTexto = socio.estado ? "Activo" : "Inactivo";
        lista += clave + " - " + socio.nombres + " " + socio.apellidos + " - " + socio.tipoMembresia + " (" + estadoTexto + ")\n";
    }

    alert(lista);
}

function editarSocio() {
    let codigo = prompt("Ingrese el código del socio que desea editar:");
    if (codigo == null || codigo == "") {
        alert("Debe ingresar un código");
        return;
    }

    if (!socios[codigo]) {
        alert("Registro no encontrado.");
        return;
    }

    let nombres = prompt("Nuevos nombres (actual: " + socios[codigo].nombres + "):");
    let apellidos = prompt("Nuevos apellidos (actual: " + socios[codigo].apellidos + "):");
    let edad = Number(prompt("Nueva edad (actual: " + socios[codigo].edad + "):"));
    let tipoMembresia = prompt("Nuevo tipo de membresía (actual: " + socios[codigo].tipoMembresia + "):");
    let estadoTexto = prompt("¿Estado activo? (si / no):");

    if (nombres == null || nombres == "" || apellidos == null || apellidos == "" || tipoMembresia == null || tipoMembresia == "" || estadoTexto == null || estadoTexto == "") {
        alert("Todos los campos son obligatorios");
        return;
    }

    if (isNaN(edad) || edad <= 0) {
        alert("La edad debe ser un número válido");
        return;
    }

    let estado = false;
    if (estadoTexto == "si" || estadoTexto == "SI" || estadoTexto == "true") {
        estado = true;
    } else if (estadoTexto == "no" || estadoTexto == "NO" || estadoTexto == "false") {
        estado = false;
    } else {
        alert("En estado activo escriba 'si' o 'no'");
        return;
    }

    socios[codigo].nombres = nombres;
    socios[codigo].apellidos = apellidos;
    socios[codigo].edad = edad;
    socios[codigo].tipoMembresia = tipoMembresia;
    socios[codigo].estado = estado;

    alert("Socio actualizado correctamente");
}

function eliminarSocio() {
    let codigo = prompt("Ingrese el código del socio que desea eliminar:");
    if (codigo == null || codigo == "") {
        alert("Debe ingresar un código");
        return;
    }

    if (socios[codigo]) {
        delete socios[codigo];
        alert("Socio eliminado correctamente");
    } else {
        alert("Registro no encontrado.");
    }
}

// --- PARTE 2: CRUD DEL ARREGLO (ASISTENCIA) ---

function gestionarArreglo() {
    let opcion = "";
    while (opcion != "0") {
        opcion = prompt(
            "GESTIÓN DEL ARREGLO\n" +
            "1. Agregar\n" +
            "2. Listar\n" +
            "3. Editar\n" +
            "4. Eliminar\n" +
            "0. Regresar"
        );

        switch (opcion) {
            case "1":
                agregarAsistencia();
                break;
            case "2":
                listarAsistencia();
                break;
            case "3":
                editarAsistencia();
                break;
            case "4":
                eliminarAsistencia();
                break;
            case "0":
                break;
            default:
                alert("Opción incorrecta");
                break;
        }
    }
}

function agregarAsistencia() {
    let codigo = prompt("Ingrese el código del socio:");
    if (codigo == null || codigo == "") {
        alert("Debe ingresar un código");
        return;
    }

    if (socios[codigo]) {
        asistencia.push(codigo);
        alert(socios[codigo].nombres + " " + socios[codigo].apellidos + " fue agregado correctamente.");
    } else {
        alert("Primero debe registrar esa clave en el diccionario.");
    }
}

function listarAsistencia() {
    if (asistencia.length == 0) {
        alert("El arreglo de asistencia está vacío");
        return;
    }

    let lista = "";
    for (let i = 0; i < asistencia.length; i++) {
        let clave = asistencia[i];
        lista += (i + 1) + ". " + clave + " - " + socios[clave].nombres + " " + socios[clave].apellidos + "\n";
    }

    alert(lista);
}

function editarAsistencia() {
    if (asistencia.length == 0) {
        alert("El arreglo de asistencia está vacío");
        return;
    }

    let lista = "";
    for (let i = 0; i < asistencia.length; i++) {
        let clave = asistencia[i];
        lista += (i + 1) + ". " + clave + " - " + socios[clave].nombres + " " + socios[clave].apellidos + "\n";
    }

    let posicion = Number(prompt(lista + "\nIngrese la posición que desea modificar:"));
    let indice = posicion - 1;

    if (isNaN(posicion) || indice < 0 || indice >= asistencia.length) {
        alert("La posición seleccionada no existe");
        return;
    }

    let nuevaClave = prompt("Ingrese el nuevo código del socio:");
    if (nuevaClave == null || nuevaClave == "") {
        alert("Debe ingresar un código");
        return;
    }

    if (socios[nuevaClave]) {
        asistencia[indice] = nuevaClave;
        alert("Asistencia actualizada correctamente");
    } else {
        alert("Primero debe registrar esa clave en el diccionario.");
    }
}

function eliminarAsistencia() {
    if (asistencia.length == 0) {
        alert("El arreglo de asistencia está vacío");
        return;
    }

    let lista = "";
    for (let i = 0; i < asistencia.length; i++) {
        let clave = asistencia[i];
        lista += (i + 1) + ". " + clave + " - " + socios[clave].nombres + " " + socios[clave].apellidos + "\n";
    }

    let posicion = Number(prompt(lista + "\nIngrese la posición que desea eliminar:"));
    let indice = posicion - 1;

    if (isNaN(posicion) || indice < 0 || indice >= asistencia.length) {
        alert("La posición seleccionada no existe");
        return;
    }

    asistencia.splice(indice, 1);
    alert("Elemento eliminado correctamente");
}

principal();