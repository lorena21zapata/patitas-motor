
const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");

// Función auxiliar para mostrar resultados
function probar(nombre, condicion) {
  if (condicion) {
    console.log(`OK: ${nombre}`);
  } else {
    console.log(`FALLA: ${nombre}`);
  }
}

console.log("\n===== PRUEBAS GENERALES DE PATITAS =====");

// 1. NODO
console.log("\n--- Nodo ---");

const nodo = new Nodo("Lola");

probar("Crear nodo", nodo.dato === "Lola");
probar("Siguiente inicia en null", nodo.siguiente === null);

// 2. LISTA ENLAZADA
console.log("\n--- Lista enlazada ---");

const lista = new ListaEnlazada();

probar("Lista vacía inicialmente", lista.estaVacia());

lista.agregarAlFinal({ nombre: "Lola", costo: 50000 });
lista.agregarAlFinal({ nombre: "Toby", costo: 30000 });

probar("Agregar elementos", lista.obtenerTamanio() === 2);
probar(
  "Buscar elemento",
  lista.buscar(dato => dato.nombre === "Lola")?.nombre === "Lola"
);

lista.eliminar(dato => dato.nombre === "Lola");

probar("Eliminar elemento", lista.obtenerTamanio() === 1);
probar("Caso borde: eliminar elemento inexistente",
  lista.eliminar(dato => dato.nombre === "Mía") === null
);

// 3. COLA
console.log("\n--- Cola ---");

const cola = new Cola();

probar("Cola vacía inicialmente", cola.estaVacia());
probar("Caso borde: desencolar cola vacía", cola.desencolar() === null);

cola.encolar("Lola");
cola.encolar("Toby");

probar("Encolar elementos", cola.tamanio() === 2);
probar("Desencolar respeta el orden FIFO", cola.desencolar() === "Lola");
probar("Actualizar tamaño", cola.tamanio() === 1);

// 4. PILA
console.log("\n--- Pila ---");

const pila = new Pila();

probar("Pila vacía inicialmente", pila.estaVacia());
probar("Caso borde: desapilar pila vacía", pila.desapilar() === null);

pila.apilar("Lola");
pila.apilar("Toby");

probar("Apilar elementos", pila.tamanio() === 2);
probar("Consultar tope", pila.verTope() === "Toby");
probar("Desapilar respeta el orden LIFO", pila.desapilar() === "Toby");
probar("Actualizar tamaño", pila.tamanio() === 1);


// 5. REGISTRO CLÍNICO
console.log("\n--- Registro clínico ---");

const RegistroClinico = require("../src/dominio/RegistroClinico");

const registro = new RegistroClinico();

registro.registrarAtencion("Lola", { servicio: "Consulta", costo: 60000 });
registro.registrarAtencion("Lola", { servicio: "Vacuna", costo: 45000 });

probar(
  "Registrar atenciones",
  registro.historiales["Lola"].obtenerTamanio() === 2
);

probar(
  "Caso borde: mascota sin historial",
  registro.historiales["Toby"] === undefined
);

// 6. RECEPCIÓN
console.log("\n--- Recepción ---");

const Recepcion = require("../src/dominio/Recepcion");

const recepcion = new Recepcion();

probar(
  "Caso borde: recepción vacía",
  recepcion.llamarSiguiente() === null
);

recepcion.registrarLlegada({ nombre: "Lola", tipo: "General" });
recepcion.registrarLlegada({ nombre: "Toby", tipo: "Urgencia" });

probar(
  "Urgencias tienen prioridad",
  recepcion.llamarSiguiente().nombre === "Toby"
);

probar(
  "Atender turno general después de urgencia",
  recepcion.llamarSiguiente().nombre === "Lola"
);

// 7. EDITOR
console.log("\n--- Editor ---");

const Editor = require("../src/dominio/Editor");

const editor = new Editor();

probar("Caso borde: deshacer sin acciones", editor.deshacer() === false);
probar("Caso borde: rehacer sin acciones", editor.rehacer() === false);

const atencion = { servicio: "Consulta", costo: 60000 };

editor.agregar("Lola", atencion);

probar(
  "Agregar atención",
  editor.registro.historiales["Lola"].obtenerTamanio() === 1
);

probar("Deshacer acción", editor.deshacer());

probar(
  "Verificar deshacer",
  editor.registro.historiales["Lola"].obtenerTamanio() === 0
);

probar("Rehacer acción", editor.rehacer());

probar(
  "Verificar rehacer",
  editor.registro.historiales["Lola"].obtenerTamanio() === 1
);

// 8. CATÁLOGO
console.log("\n--- Catálogo ---");

const {
  catalogo,
  contarServicios,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  serviciosEnRango
} = require("../src/dominio/catalogo");

probar(
  "Contar servicios del catálogo",
  contarServicios(catalogo) > 0
);

probar(
  "Buscar servicio existente",
  buscarServicio(catalogo, "Rabia") !== null
);

probar(
  "Caso borde: servicio inexistente",
  buscarServicio(catalogo, "Servicio inexistente") === null
);

probar(
  "Obtener ruta de servicio",
  rutaDeServicio(catalogo, "Rabia") !== null
);

probar(
  "Calcular profundidad",
  profundidad(catalogo) > 0
);

probar(
  "Buscar servicios en rango",
  serviciosEnRango(catalogo, 40000, 60000).length > 0
);

console.log("\n===== FIN DE LAS PRUEBAS =====");
