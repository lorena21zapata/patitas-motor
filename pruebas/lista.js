const ListaEnlazada = require("../src/ListaEnlazada");

const historial = new ListaEnlazada();

console.log(historial);

const atencion1 = {
  fecha: "02/02",
  motivo: "Vacunación",
  veterinario: "Dra. Ríos",
  costo: 85000
};

historial.agregarAlFinal(atencion1);

console.log(historial);

const atencion2 = {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000
};

historial.agregarAlFinal(atencion2);

console.log(historial);

console.log("Cabeza:", historial.cabeza.dato.motivo);
console.log("Cola:", historial.cola.dato.motivo);
console.log("Tamaño:", historial.tamanio);
console.log("Siguiente de la cola:", historial.cola.siguiente);

const atencion3 = {
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000
};

historial.agregarAlInicio(atencion3);

console.log("Cabeza:", historial.cabeza.dato.motivo);
console.log("Cola:", historial.cola.dato.motivo);
console.log("Tamaño:", historial.tamanio);

console.log("\n--- RECORRIDO DEL HISTORIAL ---");

historial.recorrer(function(atencion) {
  console.log(atencion.motivo);
});

console.log("\n--- CONVERTIR A ARREGLO ---");

const atenciones = historial.aArreglo();

console.log(atenciones);

console.log("\n--- VERIFICAR ESTADO DE LA LISTA ---");

console.log("¿La lista está vacía?", historial.estaVacia());
console.log("Tamaño de la lista:", historial.obtenerTamanio());

const listaVacia = new ListaEnlazada();

console.log("¿La nueva lista está vacía?", listaVacia.estaVacia());
console.log("Tamaño de la nueva lista:", listaVacia.obtenerTamanio());

console.log("\n--- CASO 1: AGREGAR AL FINAL EN LISTA VACÍA ---");

const prueba1 = new ListaEnlazada();

prueba1.agregarAlFinal("Vacunación");

console.log("Cabeza:", prueba1.cabeza.dato);
console.log("Cola:", prueba1.cola.dato);
console.log("Tamaño:", prueba1.obtenerTamanio());
console.log("Arreglo:", prueba1.aArreglo());
console.log("¿Cabeza y cola son el mismo nodo?", prueba1.cabeza === prueba1.cola);

console.log("\n--- CASO 2: AGREGAR AL FINAL CON UN NODO ---");

prueba1.agregarAlFinal("Limpieza dental");

console.log("Cabeza:", prueba1.cabeza.dato);
console.log("Cola:", prueba1.cola.dato);
console.log("Tamaño:", prueba1.obtenerTamanio());
console.log("Arreglo:", prueba1.aArreglo());
console.log("Siguiente de la cabeza:", prueba1.cabeza.siguiente.dato);
console.log("Siguiente de la cola:", prueba1.cola.siguiente);

console.log("\n--- CASO 3: AGREGAR AL FINAL CON VARIOS NODOS ---");

prueba1.agregarAlFinal("Control de peso");

console.log("Cabeza:", prueba1.cabeza.dato);
console.log("Cola:", prueba1.cola.dato);
console.log("Tamaño:", prueba1.obtenerTamanio());
console.log("Arreglo:", prueba1.aArreglo());
console.log("Siguiente de la cola:", prueba1.cola.siguiente);

console.log("\n--- CASO 4: AGREGAR AL INICIO EN LISTA VACÍA ---");

const prueba2 = new ListaEnlazada();

prueba2.agregarAlInicio("Vacunación");

console.log("Cabeza:", prueba2.cabeza.dato);
console.log("Cola:", prueba2.cola.dato);
console.log("Tamaño:", prueba2.obtenerTamanio());
console.log("Arreglo:", prueba2.aArreglo());
console.log("¿Cabeza y cola son el mismo nodo?", prueba2.cabeza === prueba2.cola);

console.log("\n--- CASO 5: AGREGAR AL INICIO CON UN NODO ---");

prueba2.agregarAlInicio("Limpieza dental");

console.log("Cabeza:", prueba2.cabeza.dato);
console.log("Cola:", prueba2.cola.dato);
console.log("Tamaño:", prueba2.obtenerTamanio());
console.log("Arreglo:", prueba2.aArreglo());
console.log("Siguiente de la cabeza:", prueba2.cabeza.siguiente.dato);
console.log("Siguiente de la cola:", prueba2.cola.siguiente);

console.log("\n--- CASO 6: AGREGAR AL INICIO CON VARIOS NODOS ---");

prueba2.agregarAlInicio("Control de peso");

console.log("Cabeza:", prueba2.cabeza.dato);
console.log("Cola:", prueba2.cola.dato);
console.log("Tamaño:", prueba2.obtenerTamanio());
console.log("Arreglo:", prueba2.aArreglo());
console.log("Siguiente de la cabeza:", prueba2.cabeza.siguiente.dato);
console.log("Siguiente de la cola:", prueba2.cola.siguiente);