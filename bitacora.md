Bitácora – Patitas

MiniReto 1: 

1. Representación de las atenciones

Cada atención clínica se representa mediante un objeto con cuatro propiedades: fecha, motivo, veterinario y costo.

2. Estructura de nodos

Cada nodo contiene:
- `dato`: almacena el objeto de la atención.
- `siguiente`: referencia al siguiente nodo. Inicialmente tiene el valor `null`.

3. Diagrama de la lista enlazada

```text
cabeza
  |
  v
[Nodo 1] ---> [Nodo 2] ---> [Nodo 3] ---> null
Vacunación    Control       Limpieza
              de peso       dental
```

4. Recorrido

Se utilizó un ciclo `while` para recorrer la lista desde `cabeza`. La variable `actual` permite avanzar mediante la propiedad `siguiente` hasta encontrar `null`.

5. Costo total

- Vacunación: $85.000
- Control de peso: $40.000
- Limpieza dental: $150.000

Costo total: $275.000

6. Resultado

Se crearon tres nodos, se enlazaron manualmente en orden cronológico y se comprobó que el recorrido y la suma funcionan correctamente.

MiniReto 2: 


1. Estructura de la lista

La clase `ListaEnlazada` contiene tres propiedades:

- `cabeza`: referencia al primer nodo.
- `cola`: referencia al último nodo.
- `tamanio`: cantidad de nodos que contiene la lista.

Cuando la lista está vacía:

```text
cabeza → null
cola   → null
tamanio = 0
```

2. Diagramas de inserción

A. Agregar al final

Caso 1: lista vacía

Estado inicial:

```text
cabeza → null
cola   → null
```

Después de insertar el primer nodo:

```text
cabeza ──┐
         ▼
       [N1] → null
         ▲
cola ────┘

tamanio = 1
```

Ambas referencias apuntan al mismo nodo porque es el único elemento de la lista.

Caso 2: lista con un nodo

Estado inicial:

```text
cabeza ──┐
         ▼
       [N1] → null
         ▲
cola ────┘
```

Después de insertar al final:

```text
cabeza → [N1] → [N2] → null
                  ▲
cola ─────────────┘

tamanio = 2
```

El siguiente del nodo anterior apunta al nuevo nodo y `cola` se actualiza.
Caso 3: lista con varios nodos

Estado inicial:

```text
cabeza → [N1] → [N2] → [N3] → null
                         ▲
cola ────────────────────┘
```

Después de insertar al final:

```text
cabeza → [N1] → [N2] → [N3] → [N4] → null
                                  ▲
cola ─────────────────────────────┘

tamanio = 4
```

Se conecta el nuevo nodo después de la cola anterior y se actualiza la referencia `cola`.

B. Agregar al inicio

Caso 1: lista vacía

Estado inicial:

```text
cabeza → null
cola   → null
```

Después de insertar el primer nodo:

```text
cabeza ──┐
         ▼
       [N1] → null
         ▲
cola ────┘

tamanio = 1
```

Como la lista estaba vacía, `cabeza` y `cola` apuntan al mismo nodo.

Caso 2: lista con un nodo

Estado inicial:

```text
cabeza → [N1] → null
          ▲
cola ─────┘
```

Después de insertar al inicio:

```text
cabeza → [N2] → [N1] → null
                  ▲
cola ─────────────┘

tamanio = 2
```

El nuevo nodo apunta al que antes era la cabeza. Después, `cabeza` se actualiza.

Caso 3: lista con varios nodos
Estado inicial:

```text
cabeza → [N1] → [N2] → [N3] → null
                         ▲
cola ────────────────────┘
```

Después de insertar al inicio:

```text
cabeza → [N4] → [N1] → [N2] → [N3] → null
                                        ▲
cola ──────────────────────────────────┘

tamanio = 4
```

El nuevo nodo se conecta antes de la cabeza anterior. La cola permanece sin cambios.

Operación

Complejidad

Justificación

agregarAlFinal(dato)

O(1)

Utiliza directamente la referencia cola, sin recorrer la lista.

agregarAlInicio(dato)

O(1)

Utiliza directamente la referencia cabeza, sin recorrer la lista.

Ambas operaciones tienen complejidad constante porque realizan una cantidad fija de cambios en las referencias, independientemente de la cantidad de nodos existentes.

4. Verificación de las pruebas

Se realizaron pruebas con tres atenciones veterinarias:

Fecha

Motivo

Veterinario

Costo

02/02

Vacunación

Dra. Ríos

$85.000

15/03

Control de peso

Dr. Gómez

$40.000

20/05

Limpieza dental

Dra. Ríos

$150.000

Se agregaron las dos primeras atenciones al final y la tercera al inicio.

Resultado obtenido:

Cabeza: Limpieza dental
Cola: Control de peso
Tamaño: 3

También se comprobó que el último nodo tiene siguiente = null.


5. Pruebas realizadas

Se implementaron seis escenarios en pruebas/lista.js:

Caso

Operación

Resultado

1

Agregar al final en lista vacía

Correcto

2

Agregar al final con un nodo

Correcto

3

Agregar al final con varios nodos

Correcto

4

Agregar al inicio en lista vacía

Correcto

5

Agregar al inicio con un nodo

Correcto

6

Agregar al inicio con varios nodos

Correcto

En las pruebas se verificaron las referencias cabeza y cola, el valor de tamanio, el orden de los datos mediante aArreglo() y la referencia siguiente del último nodo.

También se comprobó que:

Cuando la lista tiene un solo nodo, cabeza y cola apuntan al mismo objeto.

El último nodo siempre tiene siguiente = null.

El contador tamanio coincide con la cantidad de nodos.

La inserción al inicio y al final conserva el orden esperado.