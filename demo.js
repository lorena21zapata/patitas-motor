const {
  catalogo,
  listarCatalogo,
  contarServicios,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete
} = require("./src/dominio/catalogo");

console.log("\n==================================");
console.log("       PATITAS - VERSIÓN 1.0");
console.log("==================================");

console.log("\n===== 1. CATÁLOGO Y JERARQUÍA =====");

listarCatalogo(catalogo);

console.log("\nTotal de servicios:", contarServicios(catalogo));
console.log("Profundidad del catálogo:", profundidad(catalogo));

const ejecutarSimulacion = require("./src/Simulacion");

console.log("\n===== 2. SIMULACIÓN DE LA MAÑANA =====");

ejecutarSimulacion();


console.log("\n===== 5. BÚSQUEDA DE SERVICIOS, RUTAS Y PAQUETES =====");

// Buscar un servicio
const servicio = buscarServicio(catalogo, "Examen ocular");

if (servicio !== null) {
  console.log("\nServicio encontrado:", servicio.nombre);
  console.log("Precio: $" + servicio.precio.toLocaleString("es-CO"));
} else {
  console.log("\nServicio no encontrado.");
}

// Mostrar la ruta del servicio
const ruta = rutaDeServicio(catalogo, "Examen ocular");

if (ruta !== null) {
  console.log("Ruta:", ruta.join(" → "));
}

// Calcular precio del paquete
const precio = precioPaquete(catalogo);

console.log(
  "Precio del paquete con descuento: $" +
  precio.toLocaleString("es-CO")
);
