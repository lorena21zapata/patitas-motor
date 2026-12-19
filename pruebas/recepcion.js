
const Recepcion = require("../src/dominio/Recepcion");

const recepcion = new Recepcion();

recepcion.registrarLlegada({
  mascota: "Toby",
  tipo: "General"
});

recepcion.registrarLlegada({
  mascota: "Luna",
  tipo: "Urgencia"
});

recepcion.registrarLlegada({
  mascota: "Max",
  tipo: "General"
});

recepcion.registrarLlegada({
  mascota: "Kira",
  tipo: "Urgencia"
});

console.log(recepcion.llamarSiguiente().mascota);
console.log(recepcion.llamarSiguiente().mascota);
console.log(recepcion.llamarSiguiente().mascota);
console.log(recepcion.llamarSiguiente().mascota);

console.log("\n===== PRUEBA DE SALA VACÍA =====");

const turno = recepcion.llamarSiguiente();

if (turno === null) {
  console.log("No hay mascotas pendientes por atender.");
} else {
  console.log("Siguiente mascota:", turno.mascota);
}