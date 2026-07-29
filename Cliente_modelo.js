export default class ClienteModelo {

    constructor(dato_nombre, dato_apellido, dato_rol) {
        this.nombre = dato_nombre;
        this.apellido = dato_apellido;
        this.rol = dato_rol;
    }

   
    // El nombre debe tener más de 3 caracteres
    validar_nombre() {

        if (this.nombre.trim().length > 3) {
            return true;
        } else {
            return false;
        }

    }

    // El apellido no puede estar vacío
    validar_apellido() {

        if (this.apellido.trim() != "") {
            return true;
        } else {
            return false;
        }

    }

    // El rol no puede estar vacío
    validar_rol() {

        if (this.rol.trim() != "") {
            return true;
        } else {
            return false;
        }

    }

    // Valida todo el objeto
    validar_cliente() {

        if (
            this.validar_nombre() &&
            this.validar_apellido() &&
            this.validar_rol()
        ) {
            return true;
        } else {
            return false;
        }

    }

    // ==========================
    // GETTERS
    // ==========================

    get_nombre() {
        return this.nombre;
    }

    get_apellido() {
        return this.apellido;
    }

    get_rol() {
        return this.rol;
    }

    // ==========================
    // SETTERS
    // ==========================

    set_nombre(nuevo_nombre) {
        this.nombre = nuevo_nombre;
    }

    set_apellido(nuevo_apellido) {
        this.apellido = nuevo_apellido;
    }

    set_rol(nuevo_rol) {
        this.rol = nuevo_rol;
    }

}