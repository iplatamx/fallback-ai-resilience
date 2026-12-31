# M3-A · Prioridad de negocio y secuencia técnica

El 31 de diciembre de 2026 el Product Owner indicó conservar el orden presentado. Se interpreta como E1 (modelado), E2 (simulación actual), E3 (transformación y comparación), E4 (contingencia y recuperación) y E5 (gobierno). El orden humano se refiere a épicas. No se registró una clasificación humana de historias individuales.

## Revisión tras la CR-002

La primera propuesta de IA adelantaba E4 para demostrar fallas cuanto antes. El responsable señaló que la recuperación debe ensayarse sobre la operación transformada. Se corrige la propuesta a E1 → E2 → E3 → E4 → E6 con E5 transversal. La historia HU-22 fija la operación normal que HU-10 necesita antes de introducir fallas. HU-24 cierra el recorrido porque su recomendación depende de la evidencia comparada.

## Secuencia técnica propuesta

El orden de implementación no equivale a una asignación de sprint. HU-17 habilita controles antes de transformar. HU-18 permite revisar decisiones. Las estimaciones están aprobadas. Las prioridades individuales son propuestas de planificación.

| Posición | Historia | Épica | Prioridad | Puntos |
|---:|---|---|---|---:|
| 1 | HU-01 · Validar el flujo | E1 | Alta | 8 |
| 2 | HU-04 · Medir capacidad | E2 | Alta | 8 |
| 3 | HU-05 · Evaluar el corte | E2 | Alta | 3 |
| 4 | HU-06 · Controlar el tiempo | E2 | Alta | 8 |
| 5 | HU-17 · Simular permisos | E5 | Media | 5 |
| 6 | HU-02 · Supervisar decisiones | E1 | Media | 5 |
| 7 | HU-03 · Conservar modelos | E1 | Media | 5 |
| 8 | HU-19 · Fijar la línea base | E2 | Alta | 3 |
| 9 | HU-07 · Evaluar mejoras | E3 | Alta | 5 |
| 10 | HU-20 · Generar el modelo TO-BE | E3 | Alta | 5 |
| 11 | HU-21 · Redistribuir el trabajo | E3 | Alta | 5 |
| 12 | HU-22 · Simular el TO-BE sin fallas | E3 | Alta | 5 |
| 13 | HU-10 · Simular interrupciones | E4 | Alta | 5 |
| 14 | HU-13 · Reasignar personal | E4 | Alta | 8 |
| 15 | HU-14 · Suspender envíos | E4 | Media | 5 |
| 16 | HU-11 · Combinar plantillas | E4 | Media | 5 |
| 17 | HU-12 · Crear variantes | E4 | Alta | 8 |
| 18 | HU-15 · Evaluar pérdida de práctica | E4 | Media | 3 |
| 19 | HU-16 · Medir recuperación | E4 | Alta | 3 |
| 20 | HU-18 · Auditar decisiones | E5 | Baja | 3 |
| 21 | HU-08 · Evaluar costos | E6 | Alta | 3 |
| 22 | HU-09 · Comparar estrategias | E6 | Alta | 8 |
| 23 | HU-23 · Evaluar la viabilidad integral | E6 | Alta | 5 |
| 24 | HU-24 · Generar el reporte ejecutivo | E6 | Media | 3 |
