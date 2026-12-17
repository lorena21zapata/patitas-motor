
const Recepcion = require("../src/Recepcion");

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
