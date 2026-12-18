const Editor = require("../src/Editor");

const editor = new Editor();

const atencion = {
  motivo: "Control de vacunas",
  hora: "08:00",
  tipo: "General"
};

// Registrar equivocadamente la atención en Max
editor.agregar("Max", atencion);

console.log("Antes de corregir:");
console.log(editor.registro.historiales);

// Deshacer el registro equivocado
editor.deshacer();

// Registrar la atención en Toby
editor.agregar("Toby", atencion);

console.log("\nDespués de corregir:");
console.log(editor.registro.historiales);