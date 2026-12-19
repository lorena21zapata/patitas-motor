const Editor = require("../src/dominio/Editor");

const editor = new Editor();

const A = {
  id: "A",
  motivo: "Vacunación",
  costo: 50000
};

const B = {
  id: "B",
  motivo: "Control",
  costo: 30000
};

const C = {
  id: "C",
  motivo: "Desparasitación",
  costo: 20000
};

function obtenerAcciones(pila) {
  const acciones = [];
  let actual = pila.tope;

  while (actual !== null) {
    acciones.push(
      `${actual.dato.tipo} ${actual.dato.atencion.id}`
    );

    actual = actual.siguiente;
  }

  return acciones;
}

function mostrarEstado(paso) {
  const historial = editor.registro.historiales["Lola"];

  console.log(`\n--- PASO ${paso} ---`);

  console.log(
    "Historial:",
    historial ? historial.aArreglo().map(a => a.id) : []
  );

  console.log(
    "Deshacer (tope primero):",
    obtenerAcciones(editor.pilaDeshacer)
  );

  console.log(
    "Rehacer (tope primero):",
    obtenerAcciones(editor.pilaRehacer)
  );
}

editor.agregar("Lola", A);
mostrarEstado(1);

editor.agregar("Lola", B);
mostrarEstado(2);

editor.eliminar("Lola", atencion => atencion.id === "A");
mostrarEstado(3);

editor.deshacer();
mostrarEstado(4);


editor.deshacer();
mostrarEstado(5);

editor.rehacer();
mostrarEstado(6);

editor.agregar("Lola", C);
mostrarEstado(7);

const resultado = editor.rehacer();

console.log("\n¿Se pudo rehacer el paso 8?", resultado);

mostrarEstado(8);

console.log("\n--- PRUEBAS DE PILAS VACÍAS ---");

const editorVacio = new Editor();

console.log("Deshacer vacío:", editorVacio.deshacer());
console.log("Rehacer vacío:", editorVacio.rehacer());
