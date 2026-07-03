function hacer_bucle() {

    for (let i = 0; i < 100000; i++) {

    }
}

function hacer_saludo() {
    hacer_bucle();
    console.log("hola mundo..");
}

const info_cliente = {
    "nombre": "joel",
    "apellido": "arias",
    "rol": "vendedor"
};

const boton_enviar = document.getElementById("Registrar"); 
console.log(boton_enviar);

boton_enviar.addEventListener("click", () => {
    // Al hacer clic, primero ejecutamos el saludo (que llama al bucle)
    hacer_saludo();

    let info_storage = localStorage.getItem("cliente");
    console.log(info_storage);
    
    // Guardamos los datos en el localStorage
    localStorage.setItem("info_cliente", JSON.stringify(info_cliente));
    localStorage.setItem("info_token", JSON.stringify([]));
    localStorage.setItem("info_api", JSON.stringify([]));
    localStorage.setItem("info_producto", JSON.stringify([]));
});