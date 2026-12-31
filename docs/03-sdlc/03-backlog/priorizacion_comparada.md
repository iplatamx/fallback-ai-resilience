# M3-A · Prioridad de negocio y secuencia técnica

El 31 de diciembre de 2026 el Product Owner indicó conservar el orden presentado. Se interpreta como E1 (modelado), E2 (simulación actual), E3 (transformación y comparación), E4 (contingencia y recuperación) y E5 (gobierno). El orden humano se refiere a épicas. No se registró una clasificación humana de historias individuales.

## Revisión tras la CR-002

La primera propuesta de IA adelantaba E4 para demostrar fallas cuanto antes. El responsable señaló que la recuperación debe ensayarse sobre la operación transformada. Se corrige la propuesta a E1 → E2 → E3 → E4 → E6 con E5 transversal. La historia HU-22 fija la operación normal que HU-10 necesita antes de introducir fallas. HU-24 cierra el recorrido porque su recomendación depende de la evidencia comparada.

## Secuencia técnica aprobada

El orden de implementación no equivale a una asignación de sprint. HU-17 habilita controles antes de transformar. HU-18 permite revisar decisiones. Las estimaciones están aprobadas. Las etiquetas de prioridad orientan la planificación. La tabla fija el orden aprobado considerando las dependencias.

| Posición | Historia | Épica | Prioridad | Puntos |
|---:|---|---|---|---:|
| 1 | [HU-01 · Validar el flujo](https://github.com/iplatamx/fallback-ai-resilience/issues/1) | E1 | Alta | 8 |
| 2 | [HU-04 · Medir capacidad](https://github.com/iplatamx/fallback-ai-resilience/issues/2) | E2 | Alta | 8 |
| 3 | [HU-05 · Evaluar el corte](https://github.com/iplatamx/fallback-ai-resilience/issues/3) | E2 | Alta | 3 |
| 4 | [HU-06 · Controlar el tiempo](https://github.com/iplatamx/fallback-ai-resilience/issues/4) | E2 | Alta | 8 |
| 5 | [HU-17 · Simular permisos](https://github.com/iplatamx/fallback-ai-resilience/issues/5) | E5 | Media | 5 |
| 6 | [HU-02 · Supervisar decisiones](https://github.com/iplatamx/fallback-ai-resilience/issues/6) | E1 | Media | 5 |
| 7 | [HU-03 · Conservar modelos](https://github.com/iplatamx/fallback-ai-resilience/issues/7) | E1 | Media | 5 |
| 8 | [HU-19 · Fijar la línea base](https://github.com/iplatamx/fallback-ai-resilience/issues/8) | E2 | Alta | 3 |
| 9 | [HU-07 · Evaluar mejoras](https://github.com/iplatamx/fallback-ai-resilience/issues/9) | E3 | Alta | 5 |
| 10 | [HU-20 · Generar el modelo TO-BE](https://github.com/iplatamx/fallback-ai-resilience/issues/10) | E3 | Alta | 5 |
| 11 | [HU-21 · Redistribuir el trabajo](https://github.com/iplatamx/fallback-ai-resilience/issues/11) | E3 | Alta | 5 |
| 12 | [HU-22 · Simular el TO-BE sin fallas](https://github.com/iplatamx/fallback-ai-resilience/issues/12) | E3 | Alta | 5 |
| 13 | [HU-10 · Simular interrupciones](https://github.com/iplatamx/fallback-ai-resilience/issues/13) | E4 | Alta | 5 |
| 14 | [HU-13 · Reasignar personal](https://github.com/iplatamx/fallback-ai-resilience/issues/14) | E4 | Alta | 8 |
| 15 | [HU-14 · Suspender envíos](https://github.com/iplatamx/fallback-ai-resilience/issues/15) | E4 | Media | 5 |
| 16 | [HU-11 · Combinar plantillas](https://github.com/iplatamx/fallback-ai-resilience/issues/16) | E4 | Media | 5 |
| 17 | [HU-12 · Crear variantes](https://github.com/iplatamx/fallback-ai-resilience/issues/17) | E4 | Alta | 8 |
| 18 | [HU-15 · Evaluar pérdida de práctica](https://github.com/iplatamx/fallback-ai-resilience/issues/18) | E4 | Media | 3 |
| 19 | [HU-16 · Medir recuperación](https://github.com/iplatamx/fallback-ai-resilience/issues/19) | E4 | Alta | 3 |
| 20 | [HU-18 · Auditar decisiones](https://github.com/iplatamx/fallback-ai-resilience/issues/20) | E5 | Baja | 3 |
| 21 | [HU-08 · Evaluar costos](https://github.com/iplatamx/fallback-ai-resilience/issues/21) | E6 | Alta | 3 |
| 22 | [HU-09 · Comparar estrategias](https://github.com/iplatamx/fallback-ai-resilience/issues/22) | E6 | Alta | 8 |
| 23 | [HU-23 · Evaluar la viabilidad integral](https://github.com/iplatamx/fallback-ai-resilience/issues/23) | E6 | Alta | 5 |
| 24 | [HU-24 · Generar el reporte ejecutivo](https://github.com/iplatamx/fallback-ai-resilience/issues/24) | E6 | Media | 3 |

## Revisión del tablero del 31 de diciembre de 2026

El [proyecto 4](https://github.com/users/iplatamx/projects/4) contiene 24 historias en Todo. La [captura](backlog_screenshot.png) muestra los contadores y las primeras tarjetas. Los enlaces de la tabla identifican las 24 issues verificadas por título y número. Todas las dependencias declaradas preceden a la historia que las necesita.

HU-01 abre el recorrido porque una ruta sin salida distorsionaría las medidas de capacidad. La línea base de HU-19 permite juzgar si la transformación mejora el servicio. HU-22 establece cómo funciona el proceso transformado antes de interrumpirlo en HU-10. Así podemos distinguir una deficiencia del diseño de una pérdida causada por la falla.

E5 interviene en dos momentos. HU-17 adelanta los permisos para impedir decisiones sin autorización. HU-18 revisa las decisiones tomadas durante la simulación. Aunque la consulta de auditoría se entregue después, conviene registrar las decisiones desde el primer control. HU-24 queda al final porque una recomendación ejecutiva necesita resultados de recuperación, costos y viabilidad.

El 31 de diciembre de 2026 el Product Owner aprobó el orden de las 24 historias publicado en el tablero. La secuencia funcional es E1 → E2 → E3 → E4 → E6, con E5 transversal. La selección del primer sprint queda pendiente.
