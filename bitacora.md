Bitácora – Patitas

MiniReto 1: La consulta cero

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