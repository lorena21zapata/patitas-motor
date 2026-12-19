
const Cola = require("../src/estructuras/Cola");

const CANTIDAD = 100000;


const turnos = Array.from({ length: CANTIDAD }, (_, i) => ({
  mascota: `Mascota ${i + 1}`,
  tutor: `Tutor ${i + 1}`
}));


const cola = new Cola();

console.time("Cola enlazada");

turnos.forEach(turno => cola.encolar(turno));

while (!cola.estaVacia()) {
  cola.desencolar();
}

console.timeEnd("Cola enlazada");


const arreglo = [];

console.time("Arreglo");

turnos.forEach(turno => arreglo.push(turno));

while (arreglo.length > 0) {
  arreglo.shift();
}

console.timeEnd("Arreglo");
