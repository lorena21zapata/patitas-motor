
const RegistroClinico = require("../src/dominio/RegistroClinico");

const registro = new RegistroClinico();

const atencion1 = {
  fecha: "02/02",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000
};

const atencion2 = {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000
};

registro.registrarAtencion("Lola", atencion1);
registro.registrarAtencion("Lola", atencion2);

console.log(registro.historiales["Lola"].aArreglo());
