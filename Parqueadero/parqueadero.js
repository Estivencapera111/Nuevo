let totalGlobal = 0;

// Convierte "6:20 am" a minutos
function convertirHora(hora) {
    let partes = hora.toLowerCase().split(" ");

    if (partes.length !== 2) return null;

    let tiempo = partes[0].split(":");
    if (tiempo.length !== 2) return null;

    let h = parseInt(tiempo[0]);
    let m = parseInt(tiempo[1]);
    let periodo = partes[1];

    if (isNaN(h) || isNaN(m)) return null;

    // convertir a formato 24h
    if (periodo === "pm" && h < 12) h += 12;
    if (periodo === "am" && h === 12) h = 0;

    return h * 60 + m;
}

function calcularTotal() {

    let tipo = document.getElementById("tipo").value;
    let placa = document.getElementById("placa").value;
    let ingreso = document.getElementById("ingreso").value;
    let salida = document.getElementById("salida").value;

    let minIngreso = convertirHora(ingreso);
    let minSalida = convertirHora(salida);

    if (!placa || minIngreso === null || minSalida === null) {
        alert("Datos inválidos");
        return;
    }

    let minutos = minSalida - minIngreso;

    if (minutos <= 0) {
        alert("Hora de salida incorrecta");
        return;
    }

    let tarifa = (tipo === "auto") ? 110 : 80;
    let total = minutos * tarifa;

    // Ajuste a múltiplos de 50
    total = Math.ceil(total / 50) * 50;

    // Descuento (placa par)
    let ultimo = placa.slice(-1);
    if (tipo === "auto" && !isNaN(ultimo) && ultimo % 2 === 0) {
        total *= 0.75;
    }

    totalGlobal = Math.round(total);

    document.getElementById("total").innerHTML =
        "Total a pagar: $" + totalGlobal;

    // Mostrar segundo menú
    document.getElementById("menuPago").style.display = "block";
}

function calcularCambio() {

    let pago = parseInt(document.getElementById("pago").value);

    if (isNaN(pago) || pago < totalGlobal) {
        alert("Pago insuficiente");
        return;
    }

    let cambio = pago - totalGlobal;

    // Billetes
    let b20000 = Math.floor(cambio / 20000);
    cambio %= 20000;

    let b10000 = Math.floor(cambio / 10000);
    cambio %= 10000;

    let b5000 = Math.floor(cambio / 5000);
    cambio %= 5000;

    let b2000 = Math.floor(cambio / 2000);
    cambio %= 2000;

    let b1000 = Math.floor(cambio / 1000);
    cambio %= 1000;

    let m500 = Math.floor(cambio / 500);

    document.getElementById("resultado").innerHTML =
        "Cambio entregado:<br>" +
        "20000: " + b20000 + "<br>" +
        "10000: " + b10000 + "<br>" +
        "5000: " + b5000 + "<br>" +
        "2000: " + b2000 + "<br>" +
        "1000: " + b1000 + "<br>" +
        "500: " + m500;
}