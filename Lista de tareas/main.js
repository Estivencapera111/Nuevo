const formulario = document.getElementById("usuario");
const input = document.getElementById("inputTarea");
const lista = document.getElementById("contLista");
const estadistica = document.getElementById("estadistica");

let pendientes = 0;
let completadas = 0;
let id = 1;
// Evento submit (agregar tarea)
formulario.addEventListener("submit", function(e) {
    e.preventDefault(); // evita recargar la página

    const texto = input.value.trim();

    if (texto === "") {
        alert("Debe escribir una tarea");
        return;
    }

    crearTarea(texto);
    input.value = "";
});