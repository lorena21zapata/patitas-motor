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

Se modificó intencionalmente la referencia nodo1.siguiente, asignándole el valor null.

Antes de modificarla, los tres nodos estaban conectados mediante la propiedad siguiente. Después de la modificación, el primer nodo dejó de apuntar al segundo.

Como consecuencia, al recorrer la lista desde cabeza, solamente se pudo acceder al nodo de Vacunación. Los nodos de Control de peso y Limpieza dental continuaron existiendo en memoria, pero dejaron de ser alcanzables desde la cabeza.

Esto demuestra que las listas enlazadas dependen de sus referencias para conservar la conexión entre los elementos. Si se pierde un enlace, los nodos posteriores dejan de estar disponibles durante el recorrido.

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

Operación             Complejidad     Justificación

agregarAlFinal(dato)  O(1)            Utiliza directamente la referencia cola, sin recorrer la lista.

agregarAlInicio(dato) O(1)            Utiliza directamente la referencia cabeza, sin recorrer la lista.

Ambas operaciones tienen complejidad constante porque realizan una cantidad fija de cambios en las referencias, independientemente de la cantidad de nodos existentes.

3. Complejidad de las operaciones de consulta y recorrido
 Operación            Complejidad  Justificación 

 recorrer(callback)   O(n)         Visita cada nodo de la lista y ejecuta una función por cada dato. 
 aArreglo()           O(n)         Recorre todos los nodos y agrega sus datos a un nuevo arreglo. 
 estaVacia()          O(1)         Comprueba directamente si la referencia cabeza es null. 
 obtenerTamanio()     O(1)         Devuelve el valor almacenado en la propiedad tamanio, sin recorrer la lista. 

Las operaciones de consulta directa tienen complejidad constante porque acceden a una propiedad de la lista. En cambio, recorrer y aArreglo tienen complejidad lineal porque necesitan visitar todos los nodos.

Por lo tanto, cuando aumenta la cantidad de elementos, también aumenta el trabajo necesario para recorrer la lista o convertirla en un arreglo.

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

Caso      Operación                             Resultado

1         Agregar al final en lista vacía       Correcto

2         Agregar al final con un nodo          Correcto

3         Agregar al final con varios nodos     Correcto

4         Agregar al inicio en lista vacía      Correcto

5         Agregar al inicio con un nodo         Correcto

6         Agregar al inicio con varios nodos    Correcto

En las pruebas se verificaron las referencias cabeza y cola, el valor de tamanio, el orden de los datos mediante aArreglo() y la referencia siguiente del último nodo.

También se comprobó que:

Cuando la lista tiene un solo nodo, cabeza y cola apuntan al mismo objeto.

El último nodo siempre tiene siguiente = null.

El contador tamanio coincide con la cantidad de nodos.

La inserción al inicio y al final conserva el orden esperado.



MiniReto 3

1. Operación de búsqueda

Se implementó el método `buscar(condicion)`, que recorre la lista desde la cabeza y evalúa cada dato mediante una función de condición.

Cuando encuentra el primer dato que cumple la condición, lo devuelve. Si termina el recorrido sin encontrar coincidencias, devuelve `null`.

Se realizaron dos pruebas:
- Búsqueda de una atención existente: devolvió el objeto correspondiente.
- Búsqueda de una atención inexistente: devolvió `null`.

Complejidad: O(n), porque en el peor caso debe recorrer todos los nodos.

2. Inserción después de un nodo

Se implementó `insertarDespuesDe(condicion, dato)`, que busca el primer nodo que cumple una condición e inserta uno nuevo después de él.

Para realizar la inserción se modifican dos referencias:

1. El nuevo nodo apunta al nodo que originalmente estaba después del nodo encontrado.
2. El nodo encontrado pasa a apuntar al nuevo nodo.

También se contempla el caso en el que se inserta después de la cola. En ese escenario, se actualiza la referencia `cola`.

Se realizaron pruebas de inserción intermedia y de inserción después de la cola. En ambas se verificaron el orden de los datos, la referencia `cola` y el tamaño.

**Complejidad: O(n)**, porque primero se debe recorrer la lista para encontrar el nodo que cumple la condición. La modificación de las referencias, una vez encontrado, es O(1).

3. Eliminación de nodos

Se implementó `eliminar(condicion)`, utilizando dos referencias:

- `actual`: representa el nodo que se está evaluando.
- `anterior`: representa el nodo que está antes del actual.

Se contemplaron tres casos:

A. Eliminar la cabeza

```text
Antes:

cabeza
   |
   v
 [N1] ---> [N2] ---> [N3] ---> null

Después:

cabeza
   |
   v
 [N2] ---> [N3] ---> null
```

La referencia cabeza se actualiza para apuntar al siguiente nodo.

Si se elimina el único nodo de la lista, tanto cabeza como cola pasan a ser null.

B. Eliminar un nodo intermedio

```text
Antes:

cabeza
   |
   v
 [N1] ---> [N2] ---> [N3] ---> null

Después:

cabeza
   |
   v
 [N1] ------------> [N3] ---> null
```

El nodo anterior se conecta directamente con el nodo siguiente al eliminado.

C. Eliminar la cola

```text
Antes:

cabeza
   |
   v
 [N1] ---> [N2] ---> [N3] ---> null
                        ^
                       cola

Después:

cabeza
   |
   v
 [N1] ---> [N2] ---> null
              ^
             cola
```

El nodo anterior se convierte en la nueva cola y su propiedad siguiente queda en null.

¿Por qué eliminar la cola requiere recorrer la lista?

En una lista simplemente enlazada, cada nodo contiene una referencia al siguiente, pero no al anterior.

Aunque la lista tiene una referencia directa a la cola, esta no permite conocer directamente cuál es el nodo que la precede.

Por eso es necesario recorrer la lista utilizando las referencias anterior y actual hasta encontrar el último nodo y poder actualizar correctamente la cola.

Complejidad: O(n), porque puede ser necesario recorrer todos los nodos para localizar el elemento y su anterior.

4. Pruebas de casos borde

Se realizaron las siguientes pruebas:
 Prueba                           Resultado 

 Buscar una atención existente    Correcto 
 Buscar una atención inexistente  Correcto 
 Insertar después de un nodo      Correcto 
 Insertar después de la cola      Correcto 
 Eliminar de una lista vacía      Correcto 
 Eliminar el único nodo           Correcto 
 Eliminar la cabeza               Correcto 
 Eliminar un nodo intermedio      Correcto 
 Eliminar la cola                 Correcto 
 Eliminar un dato inexistente     Correcto 

En las pruebas de eliminación se verificó que cabeza, cola y tamanio conservaran valores correctos.

También se comprobó que, después de eliminar la cola, el siguiente de la nueva cola fuera null y que eliminar un elemento inexistente no modificara la lista.

5. Complejidad de las operaciones

 Operación                            Complejidad   Justificación 

 buscar(condicion)                    O(n)          Puede recorrer todos los nodos. 
 insertarDespuesDe(condicion, dato)   O(n)          Necesita buscar el nodo antes de insertar. 
 eliminar(condicion)                  O(n)          Necesita localizar el nodo y, cuando corresponde, suanterior. 

Las tres operaciones tienen complejidad lineal debido al recorrido necesario para encontrar los nodos. Una vez encontrados, los cambios de referencias se realizan en tiempo constante.

Minireto 4 
Operación	            Lista enlazada	                  Arreglo
Agregar al final	    O(1), usando referencia a cola	  O(1) amortizado con push()
Agregar al inicio	    O(1), actualizando cabeza	        O(n), porque desplaza elementos
Acceder a posición k	O(n), recorriendo nodos	          O(1), mediante índice
Buscar un elemento	  O(n), recorriendo nodos	          O(n), búsqueda lineal
Eliminar el primero	  O(1), actualizando cabeza	        O(n), porque desplaza elementos

La lista enlazada permite agregar y eliminar elementos al inicio en tiempo constante, ya que solo necesita actualizar referencias entre nodos. También permite agregar al final en O(1) gracias a la referencia a la cola.

Por otro lado, los arreglos permiten acceder directamente a una posición mediante su índice en O(1), pero insertar o eliminar elementos al inicio requiere desplazar los demás elementos.

Ambas estructuras tienen una búsqueda lineal de O(n). La elección depende de las operaciones que se realicen con mayor frecuencia.

MiniReto 5 

Se realizó una prueba de rendimiento con 100.000 turnos utilizando nuestra implementación de Cola enlazada y un arreglo de JavaScript.

Resultados obtenidos:

| Implementación               | Tiempo |
| Cola enlazada                | 17.759 ms |
| Arreglo con push() y shift() | 984.892 ms |

El arreglo tardó aproximadamente 55,5 veces más que la cola enlazada en esta ejecución.

Análisis:

La cola enlazada realiza la operación desencolar() en O(1), porque únicamente actualiza la referencia frente para apuntar al siguiente nodo.

En cambio, el método shift() de los arreglos requiere reorganizar los elementos restantes, por lo que su complejidad es O(n).

Los resultados muestran la ventaja de utilizar una cola enlazada cuando se necesitan retirar elementos frecuentemente desde el inicio. Los tiempos pueden variar según el equipo y las condiciones de ejecución.

Diagrama de la cola

Estado inicial:

frente → null  
final → null

Después de encolar a Lola, Toby y Mía:

frente → [Lola] → [Toby] → [Mía] → null  
                                      ↑  
                                     final

Después de desencolar una vez:

frente → [Toby] → [Mía] → null  
                         ↑  
                        final

La operación desencolar elimina a Lola y actualiza la referencia frente para que apunte a Toby. La referencia final permanece apuntando a Mía.

 Complejidad de las operaciones

 Método         Complejidad      Justificación 

 encolar()      O(1)             Agrega el nodo usando la referencia final, sin recorrer la cola. 
 desencolar()   O(1)             Actualiza frente para apuntar al siguiente nodo. 
 verFrente()    O(1)             Consulta directamente el nodo frente. 
 estaVacia()    O(1)             Comprueba si frente es null. 
 tamanio()      O(1)             Devuelve el contador cantidad.

 MiniReto 6 

Se realizó una simulación de siete turnos, considerando una duración de 20 minutos por atención y prioridad para las urgencias.

Orden de atención obtenido:

 Mascota  Hora de llegada  Hora de atención   Espera 

 Toby     08:00            08:00              0 min 
 Luna     08:10            08:20              10 min 
 Kira     08:25            08:40              15 min 
 Rocky    09:00            09:00              0 min 
 Max      08:05            09:20              75 min 
 Simón    08:20            09:40              80 min 
 Nala     08:40            10:00              80 min 

Promedios de espera:

- Urgencias: 8,33 minutos.
- Consultas generales: 58,75 minutos.

Análisis:

El resultado del programa coincide con la simulación manual. Se respetó la prioridad de las urgencias y el orden de llegada dentro de cada categoría. Ninguna mascota fue atendida antes de su llegada.

No se identificaron errores en la simulación.

Se implementó la pila utilizando nodos enlazados y reutilizando la clase Nodo. Se eligió esta estructura porque permite insertar y retirar elementos desde el tope sin desplazar otros elementos. Todas las operaciones principales tienen complejidad temporal O(1).

MiniReto 7 
1. Implementación de Pila

Se implementó la estructura de datos Pila (LIFO) utilizando nodos enlazados y reutilizando la clase `Nodo`.

Métodos implementados:
- `apilar(dato)`: agrega un elemento al tope.
- `desapilar()`: retira y devuelve el elemento del tope.
- `verTope()`: consulta el elemento superior sin retirarlo.
- `estaVacia()`: verifica si la pila está vacía.
- `tamanio()`: devuelve la cantidad de elementos.

Se eligió una lista enlazada porque permite agregar y retirar elementos en tiempo constante, sin desplazar otros elementos.

2. Implementación de Editor

Se creó la clase `Editor`, que integra `RegistroClinico` y dos pilas:

- `pilaDeshacer`: almacena las acciones que pueden revertirse.
- `pilaRehacer`: almacena las acciones que pueden repetirse.

Cada acción se representa mediante un objeto que contiene su tipo, la mascota y la atención correspondiente. Para las eliminaciones también se almacena la atención anterior, con el fin de recuperar la posición original.

Métodos implementados:
- `agregar(mascota, atencion)`
- `eliminar(mascota, condicion)`
- `deshacer()`
- `rehacer()`

Cuando se realiza una nueva acción, se limpia la pila de rehacer para evitar repetir operaciones que ya no corresponden al estado actual.

3. Pruebas realizadas

Se verificó la siguiente secuencia:
 Paso  Operación     Resultado 

| 1    | Agregar A    | Correcto |
| 2    | Agregar B    | Correcto |
| 3    | Eliminar A   | Correcto |
| 4    | Deshacer     | Recupera A |
| 5    | Deshacer     | Retira B |
| 6    | Rehacer      | Recupera B |
| 7    | Agregar C    | Limpia la pila de rehacer |
| 8    | Rehacer      | No ejecuta ninguna acción |

También se probaron las operaciones `deshacer()` y `rehacer()` con las pilas vacías. Ambas devolvieron `false` sin generar errores.

4. Complejidad

| Operación | Complejidad |
| apilar    | O(1)        |
| desapilar | O(1)        |
| verTope   | O(1)        |
| estaVacia | O(1)        |
| tamanio   | O(1)        |

Las operaciones principales de la pila tienen complejidad O(1). La búsqueda y eliminación de atenciones en la lista enlazada dependen de la cantidad de elementos.

5. Conclusión

La implementación permitió integrar dos pilas para construir un sistema de deshacer y rehacer. Se comprobó el comportamiento LIFO, la recuperación de elementos en su posición original y la limpieza del historial de rehacer cuando se registra una nueva acción.

MiniReto 8 – Patitas v0.2: la recepción completa

 1. Integración de estructuras de datos

Se integraron las estructuras desarrolladas en los retos anteriores para construir una simulación completa de la recepción de la clínica Patitas.

La simulación conecta las siguientes clases:

- `Cola`: administra los turnos de las mascotas.
- `Pila`: permite implementar las operaciones de deshacer y rehacer.
- `ListaEnlazada`: almacena las atenciones de cada mascota.
- `RegistroClinico`: administra los historiales clínicos.
- `Recepcion`: gestiona las colas de urgencias y consultas generales.
- `Editor`: registra, elimina y revierte acciones sobre los historiales.

 2. Tabla de estructuras de datos

| Estructura | Principio | Uso en Patitas | Operaciones y complejidad |
|---|---|---|---|
| Cola | FIFO | Organiza los turnos de urgencias y consultas generales según su llegada. | `encolar()`: O(1), `desencolar()`: O(1), `verFrente()`: O(1). |
| Pila | LIFO | Almacena las acciones para deshacer y rehacer registros clínicos. | `apilar()`: O(1), `desapilar()`: O(1), `verTope()`: O(1). |
| Lista enlazada | Secuencial | Almacena las atenciones de cada mascota en su historial clínico. | `agregarAlFinal()`: O(1), `agregarAlInicio()`: O(1), `buscar()`: O(n), `eliminar()`: O(n). |
| RegistroClinico | Secuencial | Organiza los historiales clínicos de las mascotas y permite registrar nuevas atenciones. | `registrarAtencion()`: O(1) para agregar al final de un historial existente. |
| Recepcion | FIFO con prioridad | Administra dos colas independientes y atiende primero las urgencias. | `registrarLlegada()`: O(1), `llamarSiguiente()`: O(1). |
| Editor | LIFO | Gestiona las acciones realizadas sobre los historiales y permite deshacer o rehacer cambios. | `agregar()`: O(1) para el registro y apilamiento, `deshacer()`: O(n) en operaciones sobre listas, `rehacer()`: O(1) para agregar y apilar. |

3. Simulación de la mañana

Se ejecutó la simulación con siete mascotas, una duración de 20 minutos por consulta y prioridad para los turnos de urgencia.

Se obtuvo el siguiente orden de atención:

| Mascota | Llegada  Atención | Espera 
| Toby    | 08:00     08:00    | 0 min 
| Luna    | 08:10     08:20    | 10 min 
| Kira    | 08:25     08:40    | 15 min 
| Rocky   | 09:00     09:00    | 0 min 
| Max     | 08:05     09:20    | 75 min 
| Simón   | 08:20     09:40    | 80 min 
| Nala    | 08:40     10:00    | 80 min 

Promedios de espera:

- Urgencias: 8,33 minutos.
- Consultas generales: 58,75 minutos.

 4. Corrección de un registro equivocado

Se simuló un error de la recepcionista: la atención de Toby fue registrada inicialmente en el historial de Max.

Se utilizó `editor.deshacer()` para revertir el registro incorrecto y posteriormente se agregó la atención al historial de Toby.

Se comprobó que:

- Max conservó únicamente su atención correspondiente.
- Toby recibió correctamente su registro clínico.
- Las siete mascotas terminaron con sus atenciones en los historiales correspondientes.

5. Validación de seguridad

Se probó el método `llamarSiguiente()` cuando las dos colas estaban vacías.

El método devolvió `null` y permitió mostrar un mensaje indicando que no había mascotas pendientes por atender, sin producir errores.

6. Resultado

La integración permitió ejecutar una simulación completa de la recepción, gestionar las prioridades de atención, actualizar los historiales clínicos y corregir registros mediante el sistema de deshacer.

Se completó la integración de las estructuras de datos desarrolladas en los MiniRetos anteriores para construir Patitas v0.2.

Minireto 9 

Diseño de las funciones recursivas

A. contarServicios(categoria)

Caso base: cuando una categoría no tiene subcategorías (subcategorias: []), se cuentan únicamente sus servicios propios.

Reducción: recorrer cada subcategoría y llamar nuevamente a contarServicios() con ella.

Combinación: sumar la cantidad de servicios propios con los resultados obtenidos de todas las subcategorías.

Resultado: con el catálogo original se obtienen 9 servicios. Después de agregar Oftalmología, se obtienen 10.

B. listarCatalogo(categoria, nivel)

Caso base: cuando una categoría no tiene subcategorías, no se realizan más llamadas recursivas.

Reducción: recorrer cada subcategoría y llamar nuevamente a listarCatalogo(), aumentando el nivel de profundidad.

Combinación: mostrar el nombre de la categoría y sus servicios con sangría según el nivel. Se utiliza " ".repeat() para generar los espacios.

Resultado: se imprime el catálogo completo con sus categorías, subcategorías, servicios y precios.

C. profundidad(categoria)

Caso base: cuando una categoría no tiene subcategorías, su profundidad es 1.

Reducción: calcular recursivamente la profundidad de cada subcategoría.

Combinación: identificar la mayor profundidad entre las subcategorías y sumarle 1 para incluir la categoría actual.

Resultado: el catálogo original tiene una profundidad de 3 niveles y, después de agregar Oftalmología, tiene 4 niveles.

3. Pruebas realizadas

Función               Catálogo original           Con Oftalmología

contarServicios()             9                         10

listarCatalogo()      Jerarquía completa          Jerarquía completa

profundidad()                 3                           4

Las tres funciones se actualizaron correctamente después de modificar el objeto del catálogo, sin cambiar su código.

4. Traza de la pila de llamadas: contarServicios("Cirugías")

La categoría Cirugías no tiene servicios propios, pero contiene dos subcategorías: Esterilización y Limpieza dental.

Orden         Llamada       Servicios propios     Acción
1             Cirugías              0             Llama a Esterilización

2             Esterilización        2             Devuelve 2

3             Cirugías              0             Recibe 2 y continúa

4             Limpieza dental       1             Devuelve 1

5             Cirugías              0             Suma los resultados y devuelve 3

Cálculo final:

0 + 2 + 1 = 3

La función devuelve 3 servicios para la categoría Cirugías.

5. Conclusión

En este ejercicio comprendí cómo utilizar la recursividad para recorrer estructuras jerárquicas de profundidad variable. Aprendí a identificar el caso base, la reducción y la combinación de resultados en cada función.

También comprobé que las funciones recursivas permiten agregar nuevas subcategorías sin modificar la lógica del programa, facilitando el mantenimiento y la escalabilidad del catálogo.

MiniReto 10 

1. buscarServicio(categoria, nombre)

- Caso base: se encuentra el servicio y se devuelve su objeto.
- Reducción: buscar en cada subcategoría.
- Combinación: devolver el primer resultado encontrado. Si no existe en ninguna categoría, devolver `null`.
- Se utiliza `find()` y retorno temprano.

2. rutaDeServicio(categoria, nombre)

- Caso base: cuando se encuentra el servicio, se devuelve un arreglo con el nombre de la categoría y el servicio.
- Reducción: buscar recursivamente en las subcategorías.
- Combinación: agregar el nombre de la categoría actual a la ruta encontrada mediante el operador spread (`...`).
- Si el servicio no existe, devolver `null`.

3. precioPaquete(categoria)

- Se implementó una función auxiliar llamada `sumarServicios()` que suma recursivamente los precios de todos los servicios.
- La función principal `precioPaquete()` recibe el subtotal y aplica el descuento del 10 % una sola vez.
- Se separó la suma del descuento para evitar aplicarlo repetidamente en cada llamada recursiva.

4. serviciosEnRango(categoria, min, max)

- Caso base: cuando no hay subcategorías, se devuelven los servicios propios que cumplen el rango.
- Reducción: recorrer recursivamente las subcategorías.
- Combinación: reunir los resultados de todas las categorías en un solo arreglo.
- Se utiliza `filter()` para seleccionar los servicios cuyo precio está entre el mínimo y el máximo, incluidos ambos límites.

5. Pruebas realizadas

- Búsqueda de un servicio del primer nivel: Consulta general.
- Búsqueda de un servicio de mayor profundidad: Gata.
- Búsqueda de un servicio inexistente: Peluquería.
- Verificación de las rutas completas.
- Cálculo del paquete de Cirugías: subtotal de $780.000 y precio final de $702.000.
- Filtrado de servicios entre $50.000 y $150.000.

6. Error común identificado

Aplicar el descuento del 10 % en cada llamada recursiva produce descuentos acumulados y un precio incorrecto. Por eso, primero se suman todos los servicios y después se aplica el descuento una sola vez.

Conclusión

Este reto permitió aplicar la recursividad para realizar búsquedas y devolver información de estructuras jerárquicas. También permitió trabajar con arreglos, retorno temprano, funciones auxiliares y acumulación de resultados.


MiniReto 11

1. Implementación

Se agregaron cuatro métodos recursivos a `ListaEnlazada`:

- `tamanioRecursivo()`: cuenta los nodos de la lista.
- `costoTotalRecursivo()`: suma el costo de todas las atenciones.
- `buscarRecursivo(condicion)`: busca una atención que cumpla una condición.
- `imprimirAlReves()`: imprime las atenciones desde la última hasta la primera.

Cada método utiliza una función auxiliar que recibe un nodo. El caso base es `nodo === null`, que indica que se llegó al final de la lista.

2. Comparación de resultados

Se realizaron pruebas con los historiales de Lola, Toby y Mía.

 Mascota  Tamaño  Costo total 
 Lola     3       $275.000 
 Toby     3       $265.000 
 Mía      2       $280.000 

Las versiones iterativas y recursivas devolvieron los mismos resultados.

En las búsquedas, se encontró la vacunación anual de Lola y Toby. Para Mía, el resultado fue `null`, porque no tiene una atención de vacunación registrada.

3. Impresión en orden inverso

Se comprobó que `imprimirAlReves()` muestra las atenciones desde la más reciente hasta la más antigua.

Esto funciona gracias a la pila de llamadas: primero se realizan las llamadas recursivas hasta llegar al final de la lista. Después, cuando las llamadas comienzan a retornar, se ejecuta `console.log()` para cada nodo.

No fue necesario utilizar arreglos ni pilas explícitas.

4. Experimento con 100.000 nodos

Se creó una lista enlazada con 100.000 atenciones y se ejecutó `tamanioRecursivo()`.

Resultado obtenido:

- Nodos creados: 100000.
- Resultado recursivo: `RangeError`.
- Mensaje: `Maximum call stack size exceeded`.
- Resultado iterativo: 100000.

La versión recursiva produjo un desbordamiento de la pila de llamadas porque cada llamada necesita mantener información en memoria hasta que se resuelva la llamada anterior.

La versión iterativa pudo recorrer todos los nodos porque reutiliza variables y no acumula llamadas pendientes.

5. Comparación de complejidades

 Operación          Tiempo iterativo | Espacio iterativo | Tiempo recursivo | Espacio recursivo |
 Contar nodos       O(n)               O(1)                O(n)               O(n) 
 Sumar costos       O(n)               O(1)                O(n)               O(n) 
 Buscar             O(n)               O(1)                O(n)               O(n) 
 Imprimir al revés  —                  —                   O(n)               O(n) 

En búsqueda, el tiempo puede ser O(1) en el mejor caso y O(n) en el peor caso. La versión recursiva utiliza espacio O(k), donde k es la profundidad alcanzada.

6. Decisión técnica

Se decidió conservar como oficiales las versiones iterativas para contar nodos, sumar costos y buscar atenciones, porque utilizan memoria auxiliar constante y funcionan mejor con listas grandes.

Se conserva `imprimirAlReves()` como implementación recursiva para demostrar el funcionamiento de la pila de llamadas y recorrer la lista en orden inverso sin estructuras auxiliares.

Sin embargo, esta operación recursiva debe utilizarse con listas de tamaño moderado, porque puede producir un desbordamiento de la pila con listas muy grandes.

7. Conclusión

La recursividad permite expresar algunas operaciones de forma clara y cercana a la estructura de una lista enlazada. Sin embargo, también implica un consumo adicional de memoria por la pila de llamadas.

El experimento con 100.000 nodos permitió comprobar que una solución iterativa puede ser más conveniente para operaciones que necesitan procesar listas grandes.

MiniReto 12 – Patitas v1.0
1. Organización del proyecto
Se reorganizó la carpeta src/ para separar las estructuras de datos de las clases y funciones propias del dominio de la clínica.

La nueva organización quedó así:
src/
│   reporte.js
│   Simulacion.js
├── dominio/
│   catalogo.js
│   Editor.js
│   Recepcion.js
│   RegistroClinico.js
└── estructuras/
    Cola.js
    ListaEnlazada.js
    Nodo.js
    Pila.js
Se trasladaron Nodo.js, ListaEnlazada.js, Cola.js y Pila.js a src/estructuras/. Los archivos RegistroClinico.js, Recepcion.js, Editor.js y catalogo.js quedaron en src/dominio/.

Los archivos reporte.js y Simulacion.js permanecieron directamente en src/.
2. Actualización de las rutas
Después de mover los archivos, se actualizaron las rutas de los require() para que cada módulo pudiera localizar correctamente sus dependencias. También se actualizaron las rutas utilizadas por los archivos de prueba.

Se ejecutaron las pruebas individuales después de los cambios y todas funcionaron correctamente.
3. Pruebas generales
Se creó pruebas/todo.js para reunir en un solo archivo las verificaciones principales del proyecto.

Se incluyeron pruebas de:
- Nodo.
- Lista enlazada.
- Cola.
- Pila.
- Registro clínico.
- Recepción.
- Editor.
- Catálogo.
Se probaron comportamientos normales y casos borde, como consultar o retirar elementos cuando las estructuras están vacías, buscar elementos inexistentes y comprobar las operaciones de deshacer y rehacer sin acciones previas.

Cada prueba muestra OK cuando se cumple la condición esperada y FALLA cuando no se cumple.

Resultado: la ejecución de node pruebas/todo.js mostró todas las pruebas como OK.
4. Integración de la demostración
Se creó demo.js en la raíz del proyecto para presentar el funcionamiento de Patitas v1.0 en cinco secciones:
1. Catálogo y jerarquía de servicios.
2. Simulación de la mañana en recepción.
3. Corrección de un registro mediante deshacer y rehacer.
4. Historiales clínicos finales.
5. Búsqueda de un servicio, ruta dentro del catálogo y precio del paquete.
Para reutilizar la simulación, se convirtió el contenido de src/Simulacion.js en la función ejecutarSimulacion() y se exportó mediante module.exports.

Se comprobó que el módulo exportara una función y que pudiera ser invocada desde demo.js.

En la búsqueda del servicio Examen ocular se obtuvo un precio de $70.000 y se mostró su ruta dentro del catálogo:

Patitas → Consultas → Especializada → Oftalmología → Examen ocular.

También se verificó el precio del paquete con el descuento del 10 %: $1.233.000.

Resultado: node demo.js ejecutó las cinco secciones sin errores y sin encabezados duplicados.
5. Resultado y validación
Se ejecutaron los dos comandos principales de verificación:
- node demo.js: mostró las cinco secciones de la demostración.
- node pruebas/todo.js: todas las pruebas generales finalizaron con resultado OK.
La reorganización permitió separar las estructuras de datos de la lógica del dominio y mantener las dependencias funcionando mediante las nuevas rutas.
6. Conclusión
Este reto permitió consolidar el trabajo de los MiniRetos anteriores en una organización modular. Se separaron las estructuras de datos y las clases del dominio, se actualizaron las dependencias y se centralizaron las pruebas principales.

La creación de demo.js permitió mostrar el funcionamiento integrado de Patitas en un solo punto de entrada. Además, pruebas/todo.js facilitó comprobar el comportamiento general de las estructuras y sus casos borde.

Con estos cambios, el proyecto cuenta con una organización más clara y una demostración integrada de sus funcionalidades.