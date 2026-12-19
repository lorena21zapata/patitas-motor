
const Cola = require("../src/estructuras/Cola");

const cola = new Cola();

const turnos = [
  { mascota: "Lola", tutor: "Ana", horaLlegada: "08:00", motivo: "Vacunación" },
  { mascota: "Toby", tutor: "Carlos", horaLlegada: "08:10", motivo: "Consulta" },
  { mascota: "Mía", tutor: "Laura", horaLlegada: "08:20", motivo: "Control" },
  { mascota: "Max", tutor: "Pedro", horaLlegada: "08:30", motivo: "Revisión" },
  { mascota: "Kira", tutor: "Sofía", horaLlegada: "08:40", motivo: "Urgencia" }
];

turnos.forEach(function(turno) {
  cola.encolar(turno);
});

console.log("Turnos en espera:", cola.tamanio());
console.log("Primero en la fila:", cola.verFrente());


const atendido = cola.desencolar();

console.log("Turno atendido:", atendido.mascota);
console.log("Nuevo frente:", cola.verFrente().mascota);
console.log("Turnos restantes:", cola.tamanio());


while (!cola.estaVacia()) {
  const siguiente = cola.desencolar();
  console.log("Atendiendo:", siguiente.mascota);
}


console.log("¿Cola vacía?", cola.estaVacia());
console.log("Tamaño final:", cola.tamanio());
console.log("Frente final:", cola.verFrente());
