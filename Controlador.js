import ClienteModelo from "./cliente_modelo.js";
import { api_modelo } from "./api_modelo.js";

function hacer_bucle() {

    for (let i = 0; i < 100000; i++) {

    }

}

function hacer_saludo(nombre) {

    hacer_bucle();

    console.log("Hola " + nombre);

    document.getElementById("saludo").innerHTML = "Hola " + nombre;

}

const boton_enviar = document.getElementById("Registrar");

boton_enviar.addEventListener("click", function () {

    // Obtener datos del formulario
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let rol = document.getElementById("rol").value;

    // Crear el objeto cliente
    let cliente = new ClienteModelo(nombre, apellido, rol);

    // Validar nombre
    if (cliente.validar_nombre() == true) {

        hacer_saludo(cliente.get_nombre());

        // Crear el modelo de almacenamiento
        let api = new api_modelo();

        // Guardar cliente
        api.guardar_cliente("clientes", cliente);

    } else {

        alert("El nombre debe tener más de 3 caracteres.");

    }

});

const boton_imprimir = document.getElementById("imprimir");

boton_imprimir.addEventListener("click", function () {

    let api = new api_modelo();

    api.imprimir_clientes();

});