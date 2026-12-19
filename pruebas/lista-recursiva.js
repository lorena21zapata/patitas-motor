const assert = require("node:assert");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");


const historiales = {
  Lola: [
    { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
    { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
    { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 }
  ],

  Toby: [
    { fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 },
    { fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 },
    { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 }
  ],

  Mía: [
    { fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 },
    { fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 }
  ]
};


function crearLista(atenciones) {
  const lista = new ListaEnlazada();

  atenciones.forEach(atencion => {
    lista.agregarAlFinal(atencion);
  });

  return lista;
}


function costoTotalIterativo(lista) {
  let total = 0;

  lista.recorrer(atencion => {
    total += atencion.costo;
  });

  return total;
}


for (const [mascota, atenciones] of Object.entries(historiales)) {
  const lista = crearLista(atenciones);

  console.log(`\n--- ${mascota} ---`);

  const tamanioIterativo = lista.obtenerTamanio();
  const tamanioRecursivo = lista.tamanioRecursivo();

  assert.strictEqual(tamanioRecursivo, tamanioIterativo);

  console.log("Tamaño:", tamanioIterativo, tamanioRecursivo);

  
  const costoIterativo = costoTotalIterativo(lista);
  const costoRecursivo = lista.costoTotalRecursivo();

  assert.strictEqual(costoRecursivo, costoIterativo);

  console.log("Costo:", costoIterativo, costoRecursivo);

 
  const condicion = atencion => atencion.motivo === "Vacunación anual";

  const resultadoIterativo = lista.buscar(condicion);
  const resultadoRecursivo = lista.buscarRecursivo(condicion);

  assert.deepStrictEqual(resultadoRecursivo, resultadoIterativo);

  console.log("Búsqueda:", resultadoRecursivo);
}

console.log("\nTodas las pruebas comparativas fueron exitosas.");

console.log("\n--- Historial de Lola en orden inverso ---");

const listaLola = crearLista(historiales.Lola);

listaLola.imprimirAlReves();