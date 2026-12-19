const RegistroClinico = require("./RegistroClinico");
const Pila = require("../estructuras/Pila");

class Editor {
  constructor() {
    this.registro = new RegistroClinico();
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }
  agregar(mascota, atencion) {
  this.registro.registrarAtencion(mascota, atencion);

  const accion = {
    tipo: "agregar",
    mascota: mascota,
    atencion: atencion
  };

  this.pilaDeshacer.apilar(accion);

  
  while (!this.pilaRehacer.estaVacia()) {
    this.pilaRehacer.desapilar();
  }
 }
 eliminar(mascota, condicion) {
  const historial = this.registro.historiales[mascota];

  if (!historial) {
    return null;
  }

  let actual = historial.cabeza;
  let anterior = null;


  while (actual !== null && !condicion(actual.dato)) {
    anterior = actual.dato;
    actual = actual.siguiente;
  }

  if (actual === null) {
    return null;
  }

  const atencion = actual.dato;


  historial.eliminar(dato => dato === atencion);

  const accion = {
    tipo: "eliminar",
    mascota: mascota,
    atencion: atencion,
    anterior: anterior
  };

  this.pilaDeshacer.apilar(accion);


  while (!this.pilaRehacer.estaVacia()) {
    this.pilaRehacer.desapilar();
  }

  return atencion;
 }
 deshacer() {
  if (this.pilaDeshacer.estaVacia()) {
    return false;
  }

  const accion = this.pilaDeshacer.desapilar();

  const historial = this.registro.historiales[accion.mascota];

  if (accion.tipo === "agregar") {
    historial.eliminar(
      dato => dato === accion.atencion
    );
  }

  if (accion.tipo === "eliminar") {
    if (accion.anterior === null) {
      historial.agregarAlInicio(accion.atencion);
    } else {
      historial.insertarDespuesDe(
        dato => dato === accion.anterior,
        accion.atencion
      );
    }
  }

  this.pilaRehacer.apilar(accion);

  return true;
 }
 rehacer() {
  if (this.pilaRehacer.estaVacia()) {
    return false;
  }

  const accion = this.pilaRehacer.desapilar();

  const historial = this.registro.historiales[accion.mascota];

  if (accion.tipo === "agregar") {
    this.registro.registrarAtencion(
      accion.mascota,
      accion.atencion
    );
  }

  if (accion.tipo === "eliminar") {
    historial.eliminar(
      dato => dato === accion.atencion
    );
  }

  this.pilaDeshacer.apilar(accion);

  return true;
 }
}

module.exports = Editor;