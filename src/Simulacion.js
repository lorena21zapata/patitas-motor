
function ejecutarSimulacion() {

  const Editor = require("./dominio/Editor");
  const editor = new Editor();
  const Recepcion = require("./dominio/Recepcion");

  const recepcion = new Recepcion();

  const DURACION_ATENCION = 20;

  const turnos = [
    { mascota: "Toby", horaLlegada: 480, tipo: "General", motivo: "Control de vacunas" },
    { mascota: "Max", horaLlegada: 485, tipo: "General", motivo: "Revisión de piel" },
    { mascota: "Luna", horaLlegada: 490, tipo: "Urgencia", motivo: "Intoxicación" },
    { mascota: "Simón", horaLlegada: 500, tipo: "General", motivo: "Corte de uñas" },
    { mascota: "Kira", horaLlegada: 505, tipo: "Urgencia", motivo: "Herida en pata" },
    { mascota: "Nala", horaLlegada: 520, tipo: "General", motivo: "Desparasitación" },
    { mascota: "Rocky", horaLlegada: 540, tipo: "Urgencia", motivo: "Dificultad para respirar" }
  ];

  function convertirHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const minutosRestantes = minutos % 60;

    return `${String(horas).padStart(2, "0")}:${String(minutosRestantes).padStart(2, "0")}`;
  }

  let tiempoActual = 480;
  let indiceLlegada = 0;

  const resultados = [];



  while (
    indiceLlegada < turnos.length ||
    !recepcion.urgencias.estaVacia() ||
    !recepcion.generales.estaVacia()
  ) {

    while (
      indiceLlegada < turnos.length &&
      turnos[indiceLlegada].horaLlegada <= tiempoActual
    ) {
      recepcion.registrarLlegada(turnos[indiceLlegada]);
      indiceLlegada++;
    }

    if (
      recepcion.urgencias.estaVacia() &&
      recepcion.generales.estaVacia()
    ) {
      tiempoActual = turnos[indiceLlegada].horaLlegada;
      continue;
    }

    const turno = recepcion.llamarSiguiente();

    if (turno === null) {
      console.log("No hay mascotas pendientes por atender.");
      break;
    }

    const horaInicio = tiempoActual;
    const tiempoEspera = horaInicio - turno.horaLlegada;

    const atencion = {
      motivo: turno.motivo,
      hora: convertirHora(horaInicio),
      tipo: turno.tipo
    };

    if (turno.mascota === "Toby") {

      console.log("\n===== 3. CORRECCIÓN CON DESHACER Y REHACER =====");

      console.log("\n¡ERROR! La atención de Toby se registró en Max.");

      editor.agregar("Max", atencion);

      console.log("Deshaciendo registro incorrecto...");
      editor.deshacer();

      console.log("Registrando atención en el historial correcto...");
      editor.agregar("Toby", atencion);

      console.log("¡Corrección realizada!\n");

    } else {
      editor.agregar(turno.mascota, atencion);
    }

    resultados.push({
      mascota: turno.mascota,
      tipo: turno.tipo,
      horaLlegada: convertirHora(turno.horaLlegada),
      horaAtencion: convertirHora(horaInicio),
      espera: tiempoEspera
    });

    tiempoActual += DURACION_ATENCION;
  }

  console.log("\n===== RESULTADOS DE LA SIMULACIÓN =====\n");

  resultados.forEach(function(resultado) {
    console.log(`Mascota: ${resultado.mascota}`);
    console.log(`Tipo: ${resultado.tipo}`);
    console.log(`Llegada: ${resultado.horaLlegada}`);
    console.log(`Atención: ${resultado.horaAtencion}`);
    console.log(`Espera: ${resultado.espera} minutos`);
    console.log("------------------------------");
  });

  const urgencias = resultados.filter(turno => turno.tipo === "Urgencia");
  const generales = resultados.filter(turno => turno.tipo === "General");

  const promedio = lista =>
    lista.reduce((total, turno) => total + turno.espera, 0) / lista.length;

  console.log("\n===== PROMEDIOS DE ESPERA =====");
  console.log("Urgencias:", promedio(urgencias), "minutos");
  console.log("Generales:", promedio(generales), "minutos");

  console.log("\n===== 4. HISTORIALES CLÍNICOS FINALES =====");

  for (const mascota in editor.registro.historiales) {
    console.log(`\nMascota: ${mascota}`);

    editor.registro.historiales[mascota].recorrer(atencion => {
      console.log(atencion);
    });
  }
}

module.exports = ejecutarSimulacion;
