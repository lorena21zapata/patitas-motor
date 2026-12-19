const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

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

console.log("\n--- BUSCAR UNA ATENCIÓN ---");

const resultado = historial.buscar(function(atencion) {
  return atencion.motivo === "Vacunación";
});

console.log(resultado);

console.log("\n--- BUSCAR UNA ATENCIÓN INEXISTENTE ---");

const noEncontrada = historial.buscar(function(atencion) {
  return atencion.motivo === "Desparasitación";
});

console.log(noEncontrada);

console.log("\n--- INSERTAR DESPUÉS DE UNA ATENCIÓN ---");

const nuevaAtencion = {
  fecha: "10/02",
  motivo: "Desparasitación",
  veterinario: "Dra. Ríos",
  costo: 30000
};

const insertado = historial.insertarDespuesDe(function(atencion) {
  return atencion.motivo === "Vacunación";
}, nuevaAtencion);

console.log("¿Se insertó?", insertado);
console.log("Historial:", historial.aArreglo());
console.log("Tamaño:", historial.obtenerTamanio());

console.log("\n--- INSERTAR DESPUÉS DE LA COLA ---");

const ultimaAtencion = {
  fecha: "25/05",
  motivo: "Control general",
  veterinario: "Dr. Gómez",
  costo: 50000
};

const insertadoAlFinal = historial.insertarDespuesDe(function(atencion) {
  return atencion.motivo === "Control de peso";
}, ultimaAtencion);

console.log("¿Se insertó?", insertadoAlFinal);
console.log("Historial:", historial.aArreglo());
console.log("Tamaño:", historial.obtenerTamanio());
console.log("¿La cola es el nuevo nodo?", historial.cola.dato === ultimaAtencion);
console.log("¿El siguiente de la cola es null?", historial.cola.siguiente === null);

console.log("\n--- ELIMINAR UNA ATENCIÓN ---");

const eliminada = historial.eliminar(function(atencion) {
  return atencion.motivo === "Desparasitación";
});

console.log("Atención eliminada:", eliminada);
console.log("Historial actualizado:", historial.aArreglo());
console.log("Tamaño:", historial.obtenerTamanio());

console.log("\n--- ELIMINAR DE UNA LISTA VACÍA ---");


const resultadoVacio = listaVacia.eliminar(function(atencion) {
  return atencion.motivo === "Vacunación";
});

console.log("Resultado:", resultadoVacio);
console.log("Cabeza:", listaVacia.cabeza);
console.log("Cola:", listaVacia.cola);
console.log("Tamaño:", listaVacia.obtenerTamanio());

console.log("\n--- ELIMINAR EL ÚNICO NODO ---");

const listaUnNodo = new ListaEnlazada();

listaUnNodo.agregarAlFinal({
  fecha: "02/02",
  motivo: "Vacunación",
  veterinario: "Dra. Ríos",
  costo: 85000
});

const resultadoUnico = listaUnNodo.eliminar(function(atencion) {
  return atencion.motivo === "Vacunación";
});

console.log("Eliminado:", resultadoUnico);
console.log("Cabeza:", listaUnNodo.cabeza);
console.log("Cola:", listaUnNodo.cola);
console.log("Tamaño:", listaUnNodo.obtenerTamanio());

console.log("\n--- ELIMINAR LA CABEZA ---");

const listaEliminarCabeza = new ListaEnlazada();

listaEliminarCabeza.agregarAlFinal(atencion1);
listaEliminarCabeza.agregarAlFinal(atencion2);
listaEliminarCabeza.agregarAlFinal(atencion3);

const resultadoCabeza = listaEliminarCabeza.eliminar(function(atencion) {
  return atencion.motivo === "Vacunación";
});

console.log("Eliminado:", resultadoCabeza);
console.log("Historial:", listaEliminarCabeza.aArreglo());
console.log("Nueva cabeza:", listaEliminarCabeza.cabeza.dato);
console.log("Tamaño:", listaEliminarCabeza.obtenerTamanio());

console.log("\n--- ELIMINAR LA COLA ---");

const listaEliminarCola = new ListaEnlazada();

listaEliminarCola.agregarAlFinal(atencion1);
listaEliminarCola.agregarAlFinal(atencion2);
listaEliminarCola.agregarAlFinal(atencion3);

const resultadoCola = listaEliminarCola.eliminar(function(atencion) {
  return atencion.motivo === "Limpieza dental";
});

console.log("Eliminado:", resultadoCola);
console.log("Historial:", listaEliminarCola.aArreglo());
console.log("Nueva cola:", listaEliminarCola.cola.dato);
console.log("¿El siguiente de la cola es null?", listaEliminarCola.cola.siguiente === null);
console.log("Tamaño:", listaEliminarCola.obtenerTamanio());

console.log("\n--- ELIMINAR UNA ATENCIÓN INEXISTENTE ---");

const listaSinCoincidencia = new ListaEnlazada();

listaSinCoincidencia.agregarAlFinal(atencion1);
listaSinCoincidencia.agregarAlFinal(atencion2);

const resultadoInexistente = listaSinCoincidencia.eliminar(function(atencion) {
  return atencion.motivo === "Desparasitación";
});

console.log("Resultado:", resultadoInexistente);
console.log("Historial:", listaSinCoincidencia.aArreglo());
console.log("Tamaño:", listaSinCoincidencia.obtenerTamanio());