# M3-B · Sprint 1 | Del diagrama a la cola de trabajo

**Plan aprobado el 31 de diciembre de 2026 para el 1 y 2 de enero de 2027.** El analista podrá dibujar un flujo de validación de facturas, corregir rutas inválidas y explicar el saldo de una hora de operación actual en una demostración local con datos sintéticos.

## Alcance y pruebas de aceptación

### [HU-01 · Validar el flujo](https://github.com/iplatamx/fallback-ai-resilience/issues/1)

Como analista de procesos, quiero dibujar las rutas y sus excepciones para detectar caminos sin salida antes de ejecutar.

**E1 · RF-01 · CU-01 · 8 puntos.** Editor visual y validación de ciclos y ramas. Dependencias previstas — ninguna.

- [ ] **RF-01-AC-1** Dado que existe una ruta completa con una excepción y un límite de reintentos, cuando el analista valida el flujo, entonces el editor permite simularlo.
- [ ] **RF-01-AC-2** Dado que una rama carece de destino, cuando se intenta ejecutar el flujo, entonces el editor identifica la rama y bloquea la ejecución.

### [HU-04 · Medir capacidad](https://github.com/iplatamx/fallback-ai-resilience/issues/2)

Como analista de procesos, quiero ejecutar el lote de referencia por etapas para localizar los pendientes y los datos faltantes.

**E2 · RF-02 · CU-02 · 8 puntos.** El motor debe conservar los saldos de cada cola. Dependencias previstas — HU-01.

- [ ] **RF-02-AC-1** Dado que llegan 100 facturas juntas a una etapa sin IA con capacidad de 80 por hora, cuando transcurre una hora sin bloqueos, entonces hay 80 validadas y 20 pendientes.
- [ ] **RF-02-AC-2** Dado que falta la tasa de validación y no hay duración equivalente, cuando se inicia el cálculo, entonces se identifica la tarea y se omite su estimación.

## Capacidad y decisión de alcance

El responsable individual indicó disponibilidad flexible. Sin velocidad histórica, se propone una capacidad inicial de 16 puntos, igual a las dos historias seleccionadas (8 + 8). Es una hipótesis basada en completar un recorrido funcional y verificarlo. La estimación independiente de [tareas](tareas_tecnicas.md) suma 14 horas de trabajo individual. Se reservan dos horas para revisión y correcciones dentro de dos jornadas previstas de ocho horas. La IA apoya la ejecución sin sumar una segunda jornada de capacidad.

El primer día termina con T04 y una revisión de una hora. El segundo termina con T08 y una hora para correcciones. Si el validador no permite demostrar ambas rutas el primer día, se revisará el alcance con el Product Owner antes de iniciar HU-04. Solo cuentan historias que satisfagan la [definición de terminado](definition_of_done.md).

HU-05 exige resultados del motor y añade reglas de corte bancario. HU-06 añade control temporal. Ambas esperan para aislar los errores de capacidad. La transformación y las fallas requieren primero una línea base verificable. Quedan 22 historias y 108 puntos fuera de este sprint. La meta del 10 de enero está en riesgo si se mantiene este ritmo. Al cierre, contrastar esfuerzo, puntos terminados y defectos con la previsión y priorizar con el Product Owner una demostración completa antes de ampliar alcance.
