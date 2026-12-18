const ListaEnlazada = require("../src/ListaEnlazada");

const lista = new ListaEnlazada();

for (let i = 1; i <= 100000; i++) {
  lista.agregarAlFinal({
    fecha: `Atención ${i}`,
    motivo: "Consulta general",
    veterinario: "Dra. Ríos",
    costo: 50000
  });
}

console.log("Nodos creados:", lista.obtenerTamanio());


try {
  const resultado = lista.tamanioRecursivo();
  console.log("Tamaño recursivo:", resultado);
} catch (error) {
  console.log("Error durante la recursión:", error.name);
  console.log(error.message);
}

// Contar iterativamente
function contarIterativo(lista) {
  let contador = 0;
  let actual = lista.cabeza;

  while (actual !== null) {
    contador++;
    actual = actual.siguiente;
  }

  return contador;
}

console.log("Tamaño iterativo:", contarIterativo(lista));