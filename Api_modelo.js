class ApiModelo {
  constructor() {
    this.clave = 'clientes';
  }

  obtenerClientes() {
    let rawData = localStorage.getItem(this.clave);
    if (rawData === null) {
      localStorage.setItem(this.clave, JSON.stringify([]));
      return [];
    }

    return JSON.parse(rawData);
  }

  guardarCliente(nuevoCliente) {
    let lista = this.obtenerClientes();
    
    let nombreBuscado = nuevoCliente.nombre.toLowerCase();
    let apellidoBuscado = nuevoCliente.apellido.toLowerCase();
    for (let i = 0; i < lista.length; i++) {
      let reg = lista[i];
      if (reg.nombre.toLowerCase() === nombreBuscado && reg.apellido.toLowerCase() === apellidoBuscado) {
        return false;
      }
    }

    lista.push(nuevoCliente);
    localStorage.setItem(this.clave, JSON.stringify(lista));
    return true;
  }
}