const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad
} = require("../src/catalogo");

console.log("Total de servicios:", contarServicios(catalogo));

console.log("\nCATÁLOGO DE PATITAS");
listarCatalogo(catalogo);

console.log("Profundidad:", profundidad(catalogo));