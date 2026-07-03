class ClienteModelo {
    // El constructor recibe los datos para inicializar el objeto
    constructor(dato_nombre, dato_apellido, dato_rol) {
        this.nombre = dato_nombre;
        this.apellido = dato_apellido;
        this.rol = dato_rol; // Corregido: de 'dato.rol' a 'dato_rol'
    }

    // Método Getter para obtener el nombre
    get_nombre() {
        return this.nombre;
    }


    // Método Setter para modificar el nombre
    set_nombre(nuevo_dato) {
        this.nombre = nuevo_dato;
    }
     get_apellido() {
        return this.apellido;
    }
    

    // Método Setter para modificar el nombre
    set_nombre(nuevo_dato) {
        this.apellido = nuevo_dato;
    }
}
