export class api_modelo {

    guardar_cliente(lista_clientes, obj_cliente) {

        // Buscar la información en localStorage
        let informacion = localStorage.getItem(lista_clientes);

        // Si no existe, crear un arreglo vacío
        if (informacion == null) {

            let lista = [];
            lista.push(obj_cliente);

            localStorage.setItem(lista_clientes, JSON.stringify(lista));

            alert("Cliente guardado correctamente.");

        } else {

            // Convertir la información a arreglo
            let lista = JSON.parse(informacion);

            // Variable para saber si existe
            let existe = false;

            // Recorrer el arreglo
            for (let i = 0; i < lista.length; i++) {

                if (lista[i].nombre == obj_cliente.nombre) {

                    if (lista[i].apellido == obj_cliente.apellido) {

                        existe = true;

                    }

                }

            }

            // Guardar solamente si no existe
            if (existe == false) {

                lista.push(obj_cliente);

                localStorage.setItem(lista_clientes, JSON.stringify(lista));

                alert("Cliente guardado correctamente.");

            } else {

                alert("El cliente ya existe.");

            }

        }

    }

    imprimir_clientes() {

        let informacion = localStorage.getItem("clientes");

        if (informacion == null) {

            console.log("No hay clientes registrados.");

        } else {

            let clientes = JSON.parse(informacion);

            console.log(clientes);

        }

    }

}