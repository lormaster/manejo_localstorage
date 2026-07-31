let miApi = new ApiModelo();

let form = document.getElementById('formCliente');
let saludoDiv = document.getElementById('saludo');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  let nombre = form.nombre.value.trim();
  let apellido = form.apellido.value.trim();
  let rol = form.rol.value.trim();

  if (!nombre || !apellido || !rol) {
    saludoDiv.textContent = 'Por favor completa todos los campos.';
    return;
  }

  let cliente = new Cliente(nombre, apellido, rol);

  if (!cliente.esNombreValido()) {
    saludoDiv.textContent = 'El nombre debe tener más de 3 letras.';
    return;
  }

  let fueGuardado = miApi.guardarCliente(cliente);

  if (fueGuardado) {
    saludoDiv.textContent = '¡Hola, ' + cliente.nombre + '! Registro guardado exitosamente.';
    form.reset();
  } else {
    saludoDiv.textContent = 'El usuario ' + cliente.nombre + ' ' + cliente.apellido + ' ya existe.';
  }
});