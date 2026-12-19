const Editor = require("../src/dominio/Editor");

const editor = new Editor();

const atencion = {
  motivo: "Control de vacunas",
  hora: "08:00",
  tipo: "General"
};

editor.agregar("Max", atencion);

console.log("Antes de corregir:");
console.log(editor.registro.historiales);

editor.deshacer();

editor.agregar("Toby", atencion);

console.log("\nDespués de corregir:");
console.log(editor.registro.historiales);