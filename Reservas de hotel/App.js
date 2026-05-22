// Array de objetos (se llena desde JSON con async/await)
let habitaciones = [];
let filtroActual = "todas";

// Async/await para consumir JSON remoto
const cargarHabitaciones = async () => {
  const respuesta = await fetch("habitaciones.json");
  const datos = await respuesta.json();
  habitaciones = datos;
  renderizar();
};

// Arrow function para cambiar filtro
const cambiarFiltro = (filtro) => {
  filtroActual = filtro;
  document.querySelectorAll("#controles button").forEach(b => b.classList.remove("activo"));
  document.getElementById(`btn-${filtro}`).classList.add("activo");
  renderizar();
};

// Arrow function para reservar habitación
const reservar = (id) => {
  // map() para actualizar el estado de la habitación reservada
  habitaciones = habitaciones.map(h =>
    h.id === id ? { ...h, disponible: false } : h
  );

  // Template literal para mensaje de confirmación
  document.getElementById("mensaje").textContent =
    `Habitación ${id} reservada correctamente.`;

  renderizar();
};

const renderizar = () => {
  // filter() para disponibilidad según filtro activo
  const filtradas = habitaciones.filter(h => {
    if (filtroActual === "disponibles") return h.disponible;
    if (filtroActual === "ocupadas") return !h.disponible;
    return true;
  });

  // reduce() para calcular ingresos potenciales (habitaciones disponibles)
  const ingresosPotenciales = habitaciones
    .filter(h => h.disponible)
    .reduce((acc, h) => acc + h.precio, 0);

  const totalDisponibles = habitaciones.filter(h => h.disponible).length;

  // Template literal para estadísticas
  document.getElementById("estadisticas").textContent =
    `Disponibles: ${totalDisponibles} / ${habitaciones.length} | Ingresos potenciales: $${ingresosPotenciales.toLocaleString("es-CO")} COP`;

  // map() + template literals para construir las filas de la tabla
  const filas = filtradas.map(h =>
    `<tr>
      <td>${h.id}</td>
      <td>${h.tipo}</td>
      <td>$${h.precio.toLocaleString("es-CO")}</td>
      <td class="${h.disponible ? 'disponible' : 'ocupada'}">${h.disponible ? "Disponible" : "Ocupada"}</td>
      <td>
        <button class="btn-reservar" onclick="reservar(${h.id})" ${!h.disponible ? 'disabled' : ''}>
          ${h.disponible ? "Reservar" : "—"}
        </button>
      </td>
    </tr>`
  ).join("");

  document.getElementById("cuerpoTabla").innerHTML = filas;
};

cargarHabitaciones();