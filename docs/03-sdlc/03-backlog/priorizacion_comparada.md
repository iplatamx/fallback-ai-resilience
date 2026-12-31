# M3-A · Prioridad de negocio y secuencia técnica

El 31 de diciembre de 2026 el Product Owner indicó conservar el orden presentado. Se interpreta como E1 (modelado), E2 (simulación actual), E3 (transformación y comparación), E4 (contingencia y recuperación) y E5 (gobierno). El orden humano se refiere a épicas. No se registró una clasificación humana de historias individuales.

## Contraste con la propuesta de IA

Para demostrar antes el efecto de una interrupción, la IA propone E1 → E2 → E4 → E3 → E5 por valor. Coinciden el inicio y el cierre. E3 antes de E4 permite explicar primero la mejora propuesta. E4 antes de E3 permite medir antes el costo de perderla. Se conserva la prioridad humana y se intercalan únicamente historias que permiten comprobar el flujo o resolver dependencias.

- HU-01 va primero porque todas las demás historias necesitan el modelo directa o indirectamente.
- HU-02 necesita HU-17 para simular permisos. HU-03 requiere HU-06 para reproducir lo guardado. Por eso E1 no se termina en bloque.
- HU-07 puede explorar alternativas antes de la contingencia. El tablero HU-09 requiere HU-05, HU-08, HU-12 y HU-16. Las dos últimas pertenecen a E4.
- HU-18 puede esperar a que HU-17 genere decisiones auditables. Su prioridad relativa no elimina la obligación de registrar eventos desde el inicio.

## Secuencia factible propuesta

La prioridad estima valor y la posición respeta dependencias. El orden no compromete capacidad ni define un sprint.

| Posición | Historia | Épica | Prioridad propuesta | Puntos |
|---:|---|---|---|---:|
| 1 | HU-01 · Validar el flujo | E1 | Alta | 8 |
| 2 | HU-04 · Medir capacidad | E2 | Alta | 8 |
| 3 | HU-05 · Evaluar el corte | E2 | Alta | 3 |
| 4 | HU-06 · Controlar el tiempo | E2 | Alta | 8 |
| 5 | HU-17 · Simular permisos | E5 | Media | 5 |
| 6 | HU-02 · Supervisar decisiones | E1 | Media | 5 |
| 7 | HU-07 · Evaluar mejoras | E3 | Alta | 5 |
| 8 | HU-10 · Simular interrupciones | E4 | Alta | 5 |
| 9 | HU-13 · Reasignar personal | E4 | Alta | 8 |
| 10 | HU-16 · Medir recuperación | E4 | Alta | 3 |
| 11 | HU-08 · Evaluar costos | E3 | Alta | 3 |
| 12 | HU-12 · Crear variantes | E4 | Alta | 8 |
| 13 | HU-09 · Comparar estrategias | E3 | Alta | 8 |
| 14 | HU-03 · Conservar modelos | E1 | Media | 5 |
| 15 | HU-11 · Combinar plantillas | E4 | Media | 5 |
| 16 | HU-14 · Suspender envíos | E4 | Media | 5 |
| 17 | HU-15 · Evaluar pérdida de práctica | E4 | Media | 3 |
| 18 | HU-18 · Auditar decisiones | E5 | Baja | 3 |
