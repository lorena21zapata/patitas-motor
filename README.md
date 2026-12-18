# Patitas Motor v0.1

Motor de registro clínico para la veterinaria Patitas. Este proyecto permite administrar los historiales médicos de diferentes mascotas mediante estructuras de datos implementadas desde cero en JavaScript.

## Funcionalidades

- Registrar atenciones clínicas por mascota.
- Crear y administrar un historial independiente para cada mascota.
- Consultar los historiales en orden cronológico.
- Calcular el número de atenciones y el costo total por mascota.
- Buscar la última vacunación registrada.

## Estructuras de datos

- **Nodo:** representa una atención clínica y su enlace al siguiente nodo.
- **ListaEnlazada:** administra los historiales mediante referencias a cabeza y cola.
- **RegistroClinico:** organiza los historiales de las mascotas mediante un objeto.

## Requisitos

- Node.js
- Git

## Cómo ejecutar

Clona el repositorio y entra en la carpeta del proyecto.

Para ejecutar las pruebas de nodos:

```bash
node pruebas/nodos.js
```

Para ejecutar las pruebas de la lista enlazada:

```bash
node pruebas/lista.js
```

Para probar el registro clínico:

```bash
node pruebas/registro.js
```

Para generar el reporte general:

```bash
node src/reporte.js
```

## Versión

**v0.1 — Motor de historiales clínicos**

Proyecto desarrollado como ejercicio de implementación de estructuras de datos en JavaScript.



# Patitas Motor v0.2

Motor de registro clínico para la veterinaria Patitas. Este proyecto permite administrar los historiales médicos de diferentes mascotas mediante estructuras de datos implementadas desde cero en JavaScript.

## Funcionalidades

- Registrar atenciones clínicas por mascota.
- Crear y administrar un historial independiente para cada mascota.
- Consultar los historiales en orden cronológico.
- Calcular el número de atenciones y el costo total por mascota.
- Buscar la última vacunación registrada.
- Administrar turnos mediante colas de atención.
- Dar prioridad a las urgencias sobre las consultas generales.
- Registrar atenciones durante una simulación completa de recepción.
- Deshacer y rehacer modificaciones en los historiales clínicos.
- Corregir registros equivocados mediante el sistema de deshacer.
- Calcular tiempos y promedios de espera de las mascotas.

## Estructuras de datos

- **Nodo:** representa un elemento y su enlace al siguiente nodo.
- **ListaEnlazada:** administra los historiales mediante referencias a cabeza y cola.
- **Cola:** organiza los turnos siguiendo el principio FIFO (First In, First Out).
- **Pila:** administra las acciones de deshacer y rehacer siguiendo el principio LIFO (Last In, First Out).
- **RegistroClinico:** organiza los historiales de las mascotas.
- **Recepcion:** administra las colas de urgencias y consultas generales.
- **Editor:** integra los historiales clínicos con las operaciones de deshacer y rehacer.

## Requisitos

- Node.js
- Git

## Cómo ejecutar

Clona el repositorio y entra en la carpeta del proyecto.

### Ejecutar las pruebas

Para ejecutar las pruebas de nodos:

```bash
node pruebas/nodos.js
```

Para ejecutar las pruebas de la lista enlazada:

```bash
node pruebas/lista.js
```

Para probar el registro clínico:

```bash
node pruebas/registro.js
```

Para ejecutar las pruebas de la cola:

```bash
node pruebas/cola.js
```

Para probar la recepción:

```bash
node pruebas/recepcion.js
```

Para probar la pila:

```bash
node pruebas/pila.js
```

Para probar el editor y las operaciones de deshacer y rehacer:

```bash
node pruebas/editor.js
```

### Ejecutar la simulación completa

Para ejecutar la simulación de la mañana en Patitas:

```bash
node src/Simulacion.js
```

La simulación muestra:

- El orden de atención de las mascotas.
- Las horas de llegada y atención.
- Los tiempos de espera.
- Los promedios de espera por tipo de consulta.
- Los historiales clínicos actualizados.
- La corrección de un registro equivocado mediante `deshacer()`.

## Organización del proyecto

```text
patitas-motor/
│
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── Cola.js
│   ├── Pila.js
│   ├── RegistroClinico.js
│   ├── Recepcion.js
│   ├── Editor.js
│   ├── Simulacion.js
│   └── reporte.js
│
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── cola.js
│   ├── recepcion.js
│   ├── editor.js
│   └── ...
│
├── README.md
└── bitacora.md
```

## Versión

**v0.2 — Motor de recepción y gestión de historiales clínicos.**

Proyecto desarrollado como ejercicio de implementación e integración de estructuras de datos en JavaScript.