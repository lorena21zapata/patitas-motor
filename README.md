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