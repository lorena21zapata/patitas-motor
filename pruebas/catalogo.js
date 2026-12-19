const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
} = require("../src/dominio/catalogo");

console.log("Total de servicios:", contarServicios(catalogo));

console.log("\nCATÁLOGO DE PATITAS");
listarCatalogo(catalogo);

console.log("Profundidad:", profundidad(catalogo));

console.log("\n--- BUSCAR SERVICIOS ---");

console.log("Gata:", buscarServicio(catalogo, "Gata"));

console.log("Consulta general:",
  buscarServicio(catalogo, "Consulta general")
);

console.log("Servicio inexistente:",
  buscarServicio(catalogo, "Peluquería")
);

console.log("\n--- RUTAS DE SERVICIOS ---");

console.log("Ruta de Gata:",
  rutaDeServicio(catalogo, "Gata")
);

console.log("Ruta de Consulta general:",
  rutaDeServicio(catalogo, "Consulta general")
);

console.log("Ruta inexistente:",
  rutaDeServicio(catalogo, "Peluquería")
);

console.log("\n--- PRECIO DE PAQUETES ---");

const cirugias = catalogo.subcategorias.find(
  categoria => categoria.nombre === "Cirugías"
);

console.log("Precio paquete Cirugías:",
  precioPaquete(cirugias)
);

console.log("\n--- SERVICIOS POR RANGO ---");

console.log(
  serviciosEnRango(catalogo, 50000, 150000)
);