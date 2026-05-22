const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");
const tablaProductos = document.getElementById("tablaProductos");

formulario.addEventListener("submit", function(evento) {

  evento.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const precio = document.getElementById("precio").value;
  const cantidad = document.getElementById("cantidad").value;

  if(nombre === "" || precio === "" || cantidad === "") {

    mensaje.innerHTML = "Todos los campos son obligatorios";
    mensaje.style.color = "#ff4d4d";

    return;
  }

  // CREAR FILA
  const fila = document.createElement("tr");

  fila.innerHTML = `
    <td>${nombre}</td>
    <td>$ ${precio}</td>
    <td>${cantidad}</td>
  `;

  tablaProductos.appendChild(fila);

  // MENSAJE
  mensaje.innerHTML = "Producto registrado correctamente";
  mensaje.style.color = "#c8ff00";

  // LIMPIAR
  formulario.reset();

});