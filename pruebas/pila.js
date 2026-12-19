const Pila = require("../src/estructuras/Pila");

const pila = new Pila();

pila.apilar("A");
pila.apilar("B");
pila.apilar("C");
pila.apilar("D");

console.log("Tope:", pila.tope.dato);
console.log("Cantidad:", pila.cantidad);

console.log("Elemento retirado:", pila.desapilar());
console.log("Nuevo tope:", pila.tope.dato);
console.log("Cantidad:", pila.cantidad);

console.log("Tope actual:", pila.verTope());
console.log("¿Está vacía?:", pila.estaVacia());
console.log("Tamaño:", pila.tamanio());

console.log("\n--- Prueba de pila vacía ---");

const pilaVacia = new Pila();

console.log("¿Está vacía?:", pilaVacia.estaVacia());
console.log("Tope:", pilaVacia.verTope());
console.log("Elemento retirado:", pilaVacia.desapilar());
console.log("Tamaño:", pilaVacia.tamanio());

console.log("\n--- Prueba del último elemento ---");

pilaVacia.apilar("Único");
console.log("Elemento agregado:", pilaVacia.verTope());

console.log("Elemento retirado:", pilaVacia.desapilar());
console.log("¿Está vacía?:", pilaVacia.estaVacia());
console.log("Tamaño:", pilaVacia.tamanio());