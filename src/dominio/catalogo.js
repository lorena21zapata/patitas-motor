
const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 }
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 }
          ],
          subcategorias: [
            {
              nombre: "Oftalmología",
              servicios: [
                { nombre: "Examen ocular", precio: 70000 }
              ],
              subcategorias: []
            }
          ]
        }
      ]
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 }
          ],
          subcategorias: []
        },
        {
          nombre: "Limpieza dental",
          servicios: [
            { nombre: "Con anestesia", precio: 150000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 }
      ],
      subcategorias: []
    }
  ]
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;

  for (const subcategoria of categoria.subcategorias) {
    total += contarServicios(subcategoria);
  }

  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  console.log(" ".repeat(nivel * 2) + categoria.nombre);

  for (const servicio of categoria.servicios) {
    console.log(
      " ".repeat((nivel + 1) * 2) +
      `${servicio.nombre} - $${servicio.precio}`
    );
  }

  for (const subcategoria of categoria.subcategorias) {
    listarCatalogo(subcategoria, nivel + 1);
  }
}

function profundidad(categoria) {
  let maxProfundidad = 0;

  for (const subcategoria of categoria.subcategorias) {
    const profundidadSub = profundidad(subcategoria);

    if (profundidadSub > maxProfundidad) {
      maxProfundidad = profundidadSub;
    }
  }

  return 1 + maxProfundidad;
}



function buscarServicio(categoria, nombre) {
  const encontrado = categoria.servicios.find(
    servicio => servicio.nombre.toLowerCase() === nombre.toLowerCase()
  );

  if (encontrado) {
    return encontrado;
  }

  for (const subcategoria of categoria.subcategorias) {
    const resultado = buscarServicio(subcategoria, nombre);

    if (resultado !== null) {
      return resultado;
    }
  }

  return null;
}

function rutaDeServicio(categoria, nombre) {
  const encontrado = categoria.servicios.find(
    servicio => servicio.nombre.toLowerCase() === nombre.toLowerCase()
  );

  if (encontrado) {
    return [categoria.nombre, encontrado.nombre];
  }


  for (const subcategoria of categoria.subcategorias) {
    const ruta = rutaDeServicio(subcategoria, nombre);

    if (ruta !== null) {
      return [categoria.nombre, ...ruta];
    }
  }

  return null;
}


function sumarServicios(categoria) {
  let total = 0;

  for (const servicio of categoria.servicios) {
    total += servicio.precio;
  }

  for (const subcategoria of categoria.subcategorias) {
    total += sumarServicios(subcategoria);
  }

  return total;
}

function precioPaquete(categoria) {
  const subtotal = sumarServicios(categoria);
  const descuento = subtotal * 0.10;

  return subtotal - descuento;
}


function serviciosEnRango(categoria, min, max) {
  const encontrados = categoria.servicios.filter(
    servicio => servicio.precio >= min && servicio.precio <= max
  );

  for (const subcategoria of categoria.subcategorias) {
    encontrados.push(...serviciosEnRango(subcategoria, min, max));
  }

  return encontrados;
}


module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
};
