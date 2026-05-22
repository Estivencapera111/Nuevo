// Array de objetos JSON
let tareas = [
  { id: 1, texto: "Revisar documentación", completada: false },
  { id: 2, texto: "Hacer el sprint review", completada: true },
  { id: 3, texto: "Actualizar Jira", completada: false }
];

let filtroActual = "todas";
let nextId = 4;

// Arrow function para agregar tarea
const agregarTarea = () => {
  const input = document.getElementById("inputTarea");
  const texto = input.value.trim();
  if (!texto) return;

  tareas.push({ id: nextId++, texto, completada: false });
  input.value = "";
  renderizar();
};

// Arrow function para cambiar filtro
const cambiarFiltro = (filtro) => {
  filtroActual = filtro;
  document.querySelectorAll("#filtros button").forEach(b => b.classList.remove("activo"));
  document.getElementById(`btn-${filtro}`).classList.add("activo");
  renderizar();
};

// Arrow function para togglear completada
const toggleTarea = (id) => {
  tareas = tareas.map(t => t.id === id ? { ...t, completada: !t.completada } : t);
  renderizar();
};

// Arrow function para eliminar tarea
const eliminarTarea = (id) => {
  tareas = tareas.filter(t => t.id !== id);
  renderizar();
};

const renderizar = () => {
  // filter() para el filtro activo
  const tareasFiltradas = tareas.filter(t => {
    if (filtroActual === "pendientes") return !t.completada;
    if (filtroActual === "completadas") return t.completada;
    return true;
  });

  // reduce() para estadísticas
  const totalCompletadas = tareas.reduce((acc, t) => acc + (t.completada ? 1 : 0), 0);
  const totalPendientes = tareas.reduce((acc, t) => acc + (!t.completada ? 1 : 0), 0);

  // Template literal para estadísticas
  document.getElementById("estadisticas").textContent =
    `Total: ${tareas.length} | Completadas: ${totalCompletadas} | Pendientes: ${totalPendientes}`;

  // map() + template literals para construir el HTML
  const html = tareasFiltradas.map(t =>
    `<li class="${t.completada ? 'completada' : ''}">
      <input type="checkbox" ${t.completada ? 'checked' : ''} onchange="toggleTarea(${t.id})">
      <span>${t.texto}</span>
      <button class="btn-eliminar" onclick="eliminarTarea(${t.id})">X</button>
    </li>`
  ).join("");

  document.getElementById("listaTareas").innerHTML = html;
};

// Async/await simulando carga de datos desde JSON remoto
const cargarDatos = async () => {
  const json = JSON.stringify(tareas);
  const datos = await new Promise(resolve => {
    setTimeout(() => resolve(JSON.parse(json)), 100);
  });
  tareas = datos;
  renderizar();
};

// Enter para agregar tarea
document.getElementById("inputTarea").addEventListener("keydown", e => {
  if (e.key === "Enter") agregarTarea();
});

cargarDatos();