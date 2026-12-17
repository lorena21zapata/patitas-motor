
const RegistroClinico = require("./RegistroClinico");

const registro = new RegistroClinico();

// Datos de Lola
registro.registrarAtencion("Lola", {
  fecha: "02/02",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000
});

registro.registrarAtencion("Lola", {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000
});

registro.registrarAtencion("Lola", {
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000
});

// Datos de Toby
registro.registrarAtencion("Toby", {
  fecha: "10/01",
  motivo: "Consulta por cojera",
  veterinario: "Dr. Gómez",
  costo: 60000
});

registro.registrarAtencion("Toby", {
  fecha: "12/01",
  motivo: "Radiografía de pata",
  veterinario: "Dr. Gómez",
  costo: 120000
});

registro.registrarAtencion("Toby", {
  fecha: "05/04",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000
});

// Datos de Mía
registro.registrarAtencion("Mía", {
  fecha: "18/02",
  motivo: "Esterilización",
  veterinario: "Dra. Ríos",
  costo: 280000
});

registro.registrarAtencion("Mía", {
  fecha: "25/02",
  motivo: "Control posquirúrgico",
  veterinario: "Dra. Ríos",
  costo: 0
});

// Generar reporte
for (const mascota in registro.historiales) {
  const historial = registro.historiales[mascota];
  const atenciones = historial.aArreglo();

  let costoTotal = 0;

  console.log("\n==============================");
  console.log(`HISTORIAL DE ${mascota.toUpperCase()}`);
  console.log("==============================");

  historial.recorrer(function(atencion) {
    console.log(
      `${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | $${atencion.costo.toLocaleString("es-CO")}`
    );

    costoTotal += atencion.costo;
  });

  console.log("Número de atenciones:", historial.obtenerTamanio());
  console.log("Costo total: $" + costoTotal.toLocaleString("es-CO"));

  // Buscar la última vacunación registrada
  const ultimaVacunacion = historial.buscar(function(atencion) {
    return atencion.motivo.toLowerCase().includes("vacunación");
  });

  if (ultimaVacunacion !== null) {
    console.log(
      "Última vacunación:",
      ultimaVacunacion.fecha,
      "-", ultimaVacunacion.motivo
    );
  } else {
    console.log("Última vacunación: Sin registro");
  }
}
