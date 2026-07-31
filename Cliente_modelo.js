class Cliente {
    constructor(nombre, apellido, rol) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.rol = rol;

    }
    esNombreValido() {
        return this.nombre.trim().length > 3;}  

}