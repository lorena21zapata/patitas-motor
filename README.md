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


# Patitas Motor v1.0

Motor de gestión clínica y recepción para la veterinaria Patitas, desarrollado en JavaScript mediante la implementación e integración de estructuras de datos desde cero.

El proyecto permite administrar historiales clínicos de mascotas, gestionar turnos de atención con prioridad para urgencias, corregir registros mediante operaciones de deshacer y rehacer, y consultar un catálogo jerárquico de servicios veterinarios.

## Funcionalidades

### Gestión de historiales clínicos
- Registrar múltiples atenciones por mascota.
- Crear historiales independientes.
- Consultar atenciones en orden cronológico.
- Calcular el número de atenciones y el costo total.
- Buscar atenciones mediante condiciones.

### Gestión de recepción
- Registrar llegadas de mascotas.
- Administrar turnos mediante dos colas independientes.
- Dar prioridad a las urgencias sobre las consultas generales.
- Simular una jornada de atención.
- Calcular tiempos y promedios de espera.

### Corrección de registros
- Agregar y eliminar atenciones.
- Deshacer acciones mediante una pila.
- Rehacer acciones previamente deshechas.
- Corregir registros asociados a mascotas equivocadas.

### Catálogo de servicios
- Organizar servicios mediante categorías y subcategorías.
- Recorrer la jerarquía recursivamente.
- Contar servicios y calcular la profundidad del catálogo.
- Buscar servicios por nombre.
- Obtener la ruta jerárquica de un servicio.
- Consultar servicios dentro de un rango de precios.
- Calcular el precio de un paquete con descuento.

## Estructuras de datos

| Estructura | Aplicación en el proyecto |
|---|---|
| Nodo | Representa un elemento y su enlace al siguiente nodo. |
| ListaEnlazada | Administra los historiales clínicos de las mascotas. |
| Cola | Gestiona los turnos de recepción siguiendo FIFO. |
| Pila | Administra las acciones de deshacer y rehacer siguiendo LIFO. |
| Estructura jerárquica | Organiza el catálogo de servicios mediante categorías y subcategorías. |

## Organización del proyecto

```text
patitas-motor/
│
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   │
│   ├── dominio/
│   │   ├── RegistroClinico.js
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   └── catalogo.js
│   │
│   ├── Simulacion.js
│   └── reporte.js
│
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── cola.js
│   ├── comparacion-cola.js
│   ├── pila.js
│   ├── registro.js
│   ├── recepcion.js
│   ├── editor.js
│   ├── correccion-error.js
│   ├── catalogo.js
│   ├── lista-recursiva.js
│   ├── desbordamiento-recursivo.js
│   └── todo.js
│
├── demo.js
├── README.md
└── bitacora.md
```

## Requisitos

- Node.js
- Git

## Instalación y ejecución

Clona el repositorio:

```bash
git clone https://github.com/lorena21zapata/patitas-motor.git
```

Ingresa a la carpeta:

```bash
cd patitas-motor
```

### Ejecutar la demostración

Para ejecutar la demostración integrada de Patitas v1.0:

```bash
node demo.js
```

La demostración presenta cinco secciones:

1. Catálogo y jerarquía de servicios.
2. Simulación de la mañana y gestión de turnos.
3. Corrección de registros mediante deshacer y rehacer.
4. Historiales clínicos finales.
5. Búsqueda de servicios, rutas y paquetes.

### Ejecutar las pruebas

Para ejecutar la prueba general de las estructuras y módulos:

```bash
node pruebas/todo.js
```

También es posible ejecutar las pruebas individuales:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/comparacion-cola.js
node pruebas/pila.js
node pruebas/registro.js
node pruebas/recepcion.js
node pruebas/editor.js
node pruebas/correccion-error.js
node pruebas/catalogo.js
node pruebas/lista-recursiva.js
node pruebas/desbordamiento-recursivo.js
```

### Generar el reporte clínico

Para consultar los historiales y sus respectivos costos:

```bash
node src/reporte.js
```

## Complejidad de las estructuras de datos

Las complejidades se expresan utilizando la notación Big O.

| Estructura | Operación | Complejidad |
|---|---|---|
| Nodo | Crear nodo | O(1) |
| Lista enlazada | Agregar al inicio | O(1) |
| Lista enlazada | Agregar al final | O(1) |
| Lista enlazada | Recorrer | O(n) |
| Lista enlazada | Buscar | O(n) |
| Lista enlazada | Eliminar | O(n) |
| Lista enlazada | Obtener tamaño almacenado | O(1) |
| Cola | Encolar | O(1) |
| Cola | Desencolar | O(1) |
| Pila | Apilar | O(1) |
| Pila | Desapilar | O(1) |
| Catálogo | Contar servicios recursivamente | O(n) |
| Catálogo | Buscar servicio | O(n) |
| Catálogo | Calcular profundidad | O(n) |
| Catálogo | Sumar precios | O(n) |
| Catálogo | Buscar servicios por rango | O(n) |

En esta tabla, n representa la cantidad de elementos recorridos o procesados.

## Evolución del proyecto

El proyecto se desarrolló progresivamente mediante 12 MiniRetos, abordando la implementación, aplicación, integración y análisis de estructuras de datos.

Durante su desarrollo se trabajaron:

- Nodos y listas enlazadas.
- Registros clínicos.
- Colas y gestión de turnos.
- Pilas y operaciones de deshacer y rehacer.
- Integración de estructuras en una simulación.
- Catálogos jerárquicos y recursividad.
- Búsquedas y recorridos recursivos.
- Análisis de complejidad y pruebas de rendimiento.
- Organización modular del código.
- Pruebas de integración y documentación.

## Versión

**v1.0 — Motor integrado de gestión veterinaria Patitas.**

Versión que consolida las estructuras de datos, los módulos de dominio, la simulación de recepción, la gestión de historiales clínicos y el catálogo jerárquico de servicios.

Proyecto desarrollado como ejercicio de aprendizaje e implementación de estructuras de datos en JavaScript.