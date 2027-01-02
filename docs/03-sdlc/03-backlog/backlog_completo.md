# M3-A · Product Backlog de FALLBACK

Aprobado por el Product Owner · 31 de diciembre de 2026. La numeración agrupa las historias por épica y no indica orden de entrega. Los puntos expresan esfuerzo relativo, no horas ni capacidad comprometida. Las dependencias técnicas son propuestas. La recuperación se ensaya sobre el TO-BE. E5 se aplica durante todo el ciclo y E6 reúne la evaluación final. Las prioridades individuales y la [secuencia técnica](priorizacion_comparada.md) guían la preparación del tablero.

[SRS de planificación](SRS_equipo.md) · [Decisiones de desglose](ajustes_backlog.md)

| Épica | Historias | Puntos |
|---|---:|---:|
| E1 · Modelado y conservación de procesos | 3 | 18 |
| E2 · Simulación AS-IS | 4 | 22 |
| E3 · Transformación y simulación TO-BE | 4 | 20 |
| E4 · Resiliencia y recuperación | 7 | 37 |
| E5 · Gobierno y auditoría | 2 | 8 |
| E6 · Evaluación y toma de decisiones | 4 | 19 |
| **Total** | **24** | **124** |

## E1 · Modelado y conservación de procesos

### HU-01 · Validar el flujo

Prioridad de planificación — alta.

Como analista de procesos, quiero dibujar las rutas y sus excepciones para detectar caminos sin salida antes de ejecutar.

**E1 · RF-01 · CU-01 · 8 puntos.** Editor visual y validación de ciclos y ramas. Dependencias previstas — ninguna.

- **RF-01-AC-1** Dado que existe una ruta completa con una excepción y un límite de reintentos, cuando el analista valida el flujo, entonces el editor permite simularlo.
- **RF-01-AC-2** Dado que una rama carece de destino, cuando se intenta ejecutar el flujo, entonces el editor identifica la rama y bloquea la ejecución.

### HU-02 · Supervisar decisiones

Prioridad de planificación — media.

Como analista de procesos, quiero configurar roles incompatibles y revisiones humanas para evitar que una propuesta avance sin autorización.

**E1 · RF-01 · CU-01 · 5 puntos.** El editor debe aplicar reglas también durante la ejecución. Dependencias previstas — HU-01, HU-17.

- **RF-01-AC-3** Dado que el piloto separa ejecución y autorización, cuando se asigna el mismo perfil individual a ambas funciones en una operación, entonces el editor señala el conflicto e impide ejecutar esa configuración.
- **RF-01-AC-4** Dado que una tarea exige supervisión humana, cuando el agente termina su propuesta, entonces la tarea queda pendiente de revisión y no avanza sin la decisión humana requerida.

### HU-03 · Conservar modelos

Prioridad de planificación — media.

Como analista de procesos, quiero guardar modelos locales e intercambiarlos en JSON para recuperar un escenario sin perder su configuración.

**E1 · RF-01 · CU-01 · 5 puntos.** Persistencia, validación de formato y recuperación ante errores. Dependencias previstas — HU-01, HU-06.

- **RF-01-AC-5** Dado que se guardaron un proceso y su variante, cuando se reabre el sitio en el mismo perfil con datos locales intactos, entonces ambos están disponibles con sus controles y parámetros.
- **RF-01-AC-6** Dado que se exportó un escenario, cuando se importa el JSON en un perfil vacío con la misma versión del motor y se reproduce, entonces se obtienen los mismos saldos e hitos.
- **RF-01-AC-7** Dado que existe un modelo guardado, cuando se intenta importar un JSON incompatible, entonces se informa el motivo y se conserva el modelo original.

## E2 · Simulación AS-IS

### HU-04 · Medir capacidad

Prioridad de planificación — alta.

Como analista de procesos, quiero ejecutar el lote de referencia por etapas para localizar los pendientes y los datos faltantes.

**E2 · RF-02 · CU-02 · 8 puntos.** El motor debe conservar los saldos de cada cola. Dependencias previstas — HU-01.

- **RF-02-AC-1** Dado que llegan 100 facturas juntas a una etapa sin IA con capacidad de 80 por hora, cuando transcurre una hora sin bloqueos, entonces hay 80 validadas y 20 pendientes.
- **RF-02-AC-2** Dado que falta la tasa de validación y no hay duración equivalente, cuando se inicia el cálculo, entonces se identifica la tarea y se omite su estimación.

### HU-05 · Evaluar el corte

Prioridad de planificación — alta.

Como analista de procesos, quiero seleccionar el hito de cumplimiento para distinguir un envío puntual de una confirmación bancaria.

**E2 · RF-02 · CU-02 · 3 puntos.** Tres fechas y una comparación inclusiva con el corte. Dependencias previstas — HU-04.

- **RF-02-AC-3** Dado que el envío ocurre a las 14:55, la confirmación positiva a las 15:00 y la conciliación a las 15:10, cuando se evalúa el corte de las 15:00, entonces se cumple por envío y por confirmación, y se incumple por conciliación. Sin selección explícita en el piloto, se aplica confirmación positiva.
- **RF-02-AC-4** Dado que solo hay envío al corte, cuando se selecciona envío, entonces el informe muestra envío puntual y confirmación pendiente. Con el criterio inicial, el caso no cumple al corte. En ambos casos RD-02 impide el reenvío automático.

### HU-06 · Controlar el tiempo

Prioridad de planificación — alta.

Como analista de procesos, quiero pausar, avanzar por evento, acelerar y reiniciar para reproducir una corrida con las mismas decisiones.

**E2 · RF-02 · CU-02 · 8 puntos.** Reloj, semilla y orden estable ante eventos simultáneos. Dependencias previstas — HU-04.

- **RF-02-AC-5** Dado que la ejecución iniciada está en pausa con dos eventos simultáneos pendientes, cuando se avanza un evento, entonces el historial añade solo el primero según el orden documentado y la ejecución continúa en pausa.
- **RF-02-AC-6** Dado que una corrida tiene semilla fija, cuando se reinicia desde su estado inicial y se reproduce acelerada con las mismas decisiones, entonces coinciden el orden de eventos, los saldos y los tiempos simulados.

### HU-19 · Fijar la línea base

Prioridad de planificación — alta.

Como analista de procesos, quiero conservar el resultado AS-IS para comparar mejoras con una referencia estable.

**E2 · RF-02 · CU-02 · 3 puntos.** Se reutiliza el motor y se fija una instantánea de resultados. Dependencias previstas — HU-04, HU-05, HU-06.

- **RF-02-AC-7** Dado que una corrida AS-IS termina, cuando se fija como referencia, entonces quedan asociados el modelo, la demanda, los turnos, el corte, la semilla y los indicadores.
- **RF-02-AC-8** Dado que una referencia está guardada, cuando se edita una variante, entonces los valores originales permanecen intactos.

## E3 · Transformación y simulación TO-BE

### HU-07 · Evaluar mejoras

Prioridad de planificación — alta.

Como responsable de transformación, quiero comparar reglas, captura digital, IA y agentes con el método actual para elegir una intervención explicable y autorizada.

**E3 · RF-03 · CU-03 · 5 puntos.** Combina diagnóstico por tarea y límites de actuación. Dependencias previstas — HU-01, HU-04, HU-19.

- **RF-03-AC-1** Dado que una tarea solo compara dos identificadores completos por igualdad, cuando se generan alternativas, entonces se ofrece una regla determinista y se permite mantener el método actual.
- **RF-03-AC-2** Dado que se propone un agente para recopilar evidencias, cuando se consulta su alcance, entonces se indica la revisión humana y se excluyen autorización y transmisión de fondos.

### HU-20 · Generar el modelo TO-BE

Prioridad de planificación — alta.

Como responsable de transformación, quiero aplicar una mejora a una copia del proceso para probarla sin alterar el original.

**E3 · RF-03 · CU-03 · 5 puntos.** Se requiere versionar tareas, relaciones y parámetros. Dependencias previstas — HU-07, HU-19.

- **RF-03-AC-3** Dado que existe una referencia, cuando se aplica una propuesta a una copia, entonces la variante identifica su origen y las tareas modificadas.
- **RF-03-AC-4** Dado que una modificación deja una ruta sin salida, cuando se valida el TO-BE, entonces se señala la ruta y se bloquea la corrida hasta corregirla.

### HU-21 · Redistribuir el trabajo

Prioridad de planificación — alta.

Como responsable de transformación, quiero asignar tareas a personas, sistemas o agentes para definir la capacidad y supervisión del TO-BE.

**E3 · RF-03 · CU-03 · 5 puntos.** Combina perfiles, recursos y restricciones por tarea. Dependencias previstas — HU-02, HU-20.

- **RF-03-AC-5** Dado que la revisión se automatiza, cuando se asigna la extracción a un agente, entonces se conservan las excepciones y su revisión humana con capacidad explícita.
- **RF-03-AC-6** Dado que el piloto exige autorización humana, cuando se intenta transferirla al agente, entonces se rechaza el cambio y se explica la regla.

### HU-22 · Simular el TO-BE sin fallas

Prioridad de planificación — alta.

Como responsable de transformación, quiero ejecutar la variante en condiciones normales para aislar el efecto de la transformación.

**E3 · RF-03 · CU-03 · 5 puntos.** Usa el motor existente con validación de comparabilidad y versión. Dependencias previstas — HU-21.

- **RF-03-AC-7** Dado que hay 100 facturas y capacidad de 80 por hora en AS-IS y 120 en TO-BE, cuando se simula una hora sin otros límites, entonces se validan 80 y 100 respectivamente y se conserva la versión TO-BE utilizada.
- **RF-03-AC-8** Dado que la carga de la variante difiere de la referencia, cuando se solicita comparar el efecto del cambio, entonces se indica la diferencia y se evita atribuir el resultado a la transformación.

## E4 · Resiliencia y recuperación

### HU-10 · Simular interrupciones

Prioridad de planificación — alta.

Como supervisor de continuidad, quiero partir del TO-BE normal e inyectar un pico o una caída de IA para identificar dónde se acumula trabajo.

**E4 · RF-04 · CU-04 · 5 puntos.** Cambia la capacidad por intervalos y conserva las entradas. Dependencias previstas — HU-04, HU-22.

- **RF-04-AC-1** Dado que una etapa procesa 80 facturas por hora, cuando recibe 150 al inicio de una hora sin otras restricciones, entonces cierra 80 y deja 70 pendientes.
- **RF-04-AC-2** Dado que hay 100 facturas y capacidad asistida de 120 por hora, cuando la IA falla durante toda la primera hora y el respaldo autorizado procesa 50 por hora, entonces se validan 50 y quedan 50 pendientes.

### HU-11 · Combinar plantillas

Prioridad de planificación — media.

Como supervisor de continuidad, quiero editar y guardar combinaciones de las ocho plantillas para repetir una contingencia sin alterar su referencia.

**E4 · RF-04 · CU-04 · 5 puntos.** Composición de parámetros con detección de conflictos. Dependencias previstas — HU-03, HU-10.

- **RF-04-AC-3** Dado que están disponibles ESC-01 a ESC-08, cuando el usuario combina ESC-02 con ESC-04 y modifica la duración de la falla, entonces la ejecución refleja el pico y la interrupción durante los intervalos elegidos sin modificar las plantillas.
- **RF-04-AC-4** Dado que se guardó una variante con ESC-07, cuando se abre en la misma sesión tras modificar la copia de trabajo, entonces se recuperan el rol, la tasa manual, la referencia y los eventos guardados.

### HU-12 · Crear variantes

Prioridad de planificación — alta.

Como supervisor de continuidad, quiero separar una rama en pausa y cambiar una decisión para ensayar otra respuesta sin alterar la corrida original.

**E4 · RF-04 · CU-04 · 8 puntos.** Requiere aislar colas, reloj, recursos y estado aleatorio. Dependencias previstas — HU-06, HU-10, HU-13.

- **RF-04-AC-5** Dado que una falla deja dos colas pendientes, cuando se crea una variante en ese punto, entonces ambas ramas parten con iguales saldos, recursos y eventos futuros, y la variante identifica su origen.
- **RF-04-AC-6** Dado que la variante está en pausa, cuando el supervisor elige una reasignación permitida y reanuda, entonces el historial registra la decisión y solo la variante aplica el cambio desde ese instante.

### HU-13 · Reasignar personal

Prioridad de planificación — alta.

Como supervisor de continuidad, quiero priorizar tareas y trasladar perfiles habilitados entre procesos para evitar que dos colas consuman la misma capacidad.

**E4 · RF-05 · CU-05 · 8 puntos.** Asignación compartida con competencias y vencimientos. Dependencias previstas — HU-04, HU-10.

- **RF-05-AC-1** Dado que hay 12 urgentes y 30 ordinarios con capacidad de 8 y 30 por hora, cuando se traslada un perfil habilitado que aporta 4 urgentes a cambio de 6 ordinarios, entonces al cabo de una hora quedan 0 urgentes y 6 ordinarios.
- **RF-05-AC-2** Dado que se repite el caso anterior sin habilitación para urgentes, cuando se solicita el traslado, entonces se rechaza por competencia faltante y quedan 4 urgentes y 0 ordinarios tras una hora.
- **RF-05-AC-5** Dado que dos tareas habilitadas de igual criticidad compiten por el mismo recurso, cuando una vence antes, entonces se atiende primero la de vencimiento más próximo.
- **RF-05-AC-6** Dado que en ESC-08 dos procesos interrumpidos solicitan 45 minutos cada uno del mismo perfil habilitado con 60 minutos disponibles, cuando se asignan 45 al primero, entonces el segundo recibe como máximo 15 y se muestran al menos 30 minutos de demanda sin cubrir en esa cola.

### HU-14 · Suspender envíos

Prioridad de planificación — media.

Como supervisor de continuidad, quiero bloquear transmisiones inseguras y reintentos inciertos para evitar duplicados sin detener tareas independientes.

**E4 · RF-05 · CU-05 · 5 puntos.** Coordina estado del canal, acuse y autorización. Dependencias previstas — HU-05, HU-10.

- **RF-05-AC-3** Dado que falla el canal principal y el único alternativo carece de autorización, cuando se activa la contingencia, entonces se suspenden los envíos, se identifica el motivo y continúan las tareas independientes viables.
- **RF-05-AC-4** Dado que un pago tiene resultado incierto, cuando se restablece el canal sin conciliación y autorización de reintento, entonces el pago queda apartado y no se genera otra transmisión.

### HU-15 · Evaluar pérdida de práctica

Prioridad de planificación — media.

Como supervisor de continuidad, quiero variar los minutos manuales por caso para estimar el efecto de una menor capacidad de respaldo.

**E4 · RF-06 · CU-06 · 3 puntos.** Reutiliza la asignación y exige un control con tasa fija. Dependencias previstas — HU-13.

- **RF-06-AC-1** Dado que se dispone de 915 minutos-persona agrupados para 120 excepciones sin otros bloqueos, cuando la duración pasa de 6 a 9 minutos por caso, entonces los pendientes pasan de 0 a 19.
- **RF-06-AC-2** Dado que la duración sigue en 6 minutos con la misma carga y capacidad, cuando solo cambia el tiempo sin práctica, entonces siguen quedando 0 pendientes.

### HU-16 · Medir recuperación

Prioridad de planificación — alta.

Como supervisor de continuidad, quiero separar la vuelta del servicio de la eliminación del atraso para conocer el tiempo real de recuperación del escenario.

**E4 · RF-07 · CU-07 · 3 puntos.** Dos hitos temporales y un horizonte que puede terminar antes. Dependencias previstas — HU-05, HU-10.

- **RF-07-AC-1** Dado que el servicio vuelve a las 11:00 con 20 vencidos y no hay nuevos vencimientos, cuando se resuelve el último a las 11:40, entonces se muestran ambos hitos y 40 minutos entre ellos.
- **RF-07-AC-2** Dado que el horizonte termina con 3 vencidos tras el restablecimiento, cuando se consulta el informe, entonces se muestran los 3 casos y la recuperación operativa pendiente sin inventar una hora de cierre.

## E5 · Gobierno y auditoría

### HU-17 · Simular permisos

Prioridad de planificación — media.

Como analista de procesos, quiero ensayar acciones por identidad y rol para impedir autoaprobaciones y eliminaciones indebidas.

**E5 · RF-09 · CU-09 · 5 puntos.** Cruza ámbito, autoría y permisos en distintas versiones. Dependencias previstas — HU-01.

- **RF-09-AC-1** Dado que el agente propone una modificación sobre un proceso autorizado, cuando intenta aprobarla, entonces se rechaza la aprobación y la versión vigente permanece intacta.
- **RF-09-AC-2** Dado que un responsable creó una versión como analista, cuando intenta aprobarla como dueño del proceso con el mismo identificador, entonces se bloquea la autoaprobación incluso tras cambiar de rol.
- **RF-09-AC-3** Dado que una propuesta espera revisión, cuando otro perfil humano habilitado la aprueba dentro de su ámbito, entonces se activa la versión aprobada en el escenario y se conserva el vínculo con la anterior.
- **RF-09-AC-4** Dado que un administrador carece de autorización específica de eliminación, cuando intenta borrar el modelo, entonces se rechaza la solicitud y se conserva el modelo.

### HU-18 · Auditar decisiones

Prioridad de planificación — baja.

Como responsable de transformación, quiero filtrar acciones y rechazos por perfil y versión para reconstruir la decisión para el comité.

**E5 · RF-10 · CU-10 · 3 puntos.** Filtros de solo lectura sobre el historial de autorizaciones. Dependencias previstas — HU-17.

- **RF-10-AC-1** Dado que un agente propuso un cambio y una persona lo aprobó, cuando se consulta esa versión, entonces aparecen las dos acciones en orden con su fecha simulada, responsables sintéticos, versiones, decisión y motivo.
- **RF-10-AC-2** Dado que se rechazó una autoaprobación, cuando el auditor filtra los rechazos, entonces ve el intento y su regla sin poder editar la evidencia ni el modelo.

## E6 · Evaluación y toma de decisiones

### HU-08 · Evaluar costos

Prioridad de planificación — alta.

Como responsable de transformación, quiero contrastar el costo por cierre y el beneficio neto para detectar mejoras aparentes cuando baja el volumen.

**E6 · RF-08 · CU-08 · 3 puntos.** Fórmulas con costos faltantes y divisores nulos. Dependencias previstas — HU-04, HU-22.

- **RF-08-AC-1** Dado que dos escenarios comparables cuestan 200 y 180 unidades monetarias y cierran correctamente 100 y 90 pagos, cuando se calcula el costo por cierre, entonces ambos muestran 2 unidades por pago.
- **RF-08-AC-2** Dado que una variante no tiene cierres y carece de costos de preparación, cuando se compara, entonces el costo unitario figura como no calculable, se omite el beneficio neto y se muestran los pendientes.

### HU-09 · Comparar estrategias

Prioridad de planificación — alta.

Como responsable de transformación, quiero consultar dos variantes en paralelo y explorar sus indicadores para elegir una estrategia con evidencia verificable.

**E6 · RF-08 · CU-08 · 8 puntos.** Compara condiciones, cuatro dimensiones y detalle de cálculo. Dependencias previstas — HU-05, HU-08, HU-12, HU-16.

- **RF-08-AC-3** Dado que se guardaron dos variantes del mismo pico y caída de IA, una con ESC-05 y otra con ESC-06, cuando se comparan con igual carga, turnos, horizonte y corte, entonces se identifica cada estrategia y se muestran sus cierres, pendientes, costos disponibles y capacidad de reversión.
- **RF-08-AC-4** Dado que hay dos variantes comparables, cuando se abre el tablero, entonces se muestran simultáneamente sus cuatro dimensiones de resultado y se identifican los datos faltantes.
- **RF-08-AC-5** Dado que el tablero muestra un costo unitario, cuando se abre su detalle, entonces se ven la fórmula, la moneda, los costos incluidos, los cierres y el origen de las entradas.

### HU-23 · Evaluar la viabilidad integral

Prioridad de planificación — alta.

Como responsable de transformación, quiero contrastar beneficios y riesgos con límites definidos para decidir si conviene transformar.

**E6 · RF-08 · CU-08 · 5 puntos.** Exige comprobar umbrales, información faltante y conflictos entre dimensiones. Dependencias previstas — HU-09, HU-14, HU-15.

- **RF-08-AC-6** Dado que el responsable fijó un máximo de 10 vencimientos, cuando una alternativa rentable produce 12, entonces se señala el incumplimiento aunque exista beneficio económico.
- **RF-08-AC-7** Dado que faltan costos o límites requeridos, cuando se evalúa la alternativa, entonces la conclusión queda pendiente y se enumeran los datos faltantes.

### HU-24 · Generar el reporte ejecutivo

Prioridad de planificación — media.

Como responsable de transformación, quiero resumir resultados y recomendaciones para justificar la decisión humana.

**E6 · RF-08 · CU-08 · 3 puntos.** Se reutilizan métricas y explicaciones del tablero. Dependencias previstas — HU-23.

- **RF-08-AC-8** Dado que existen ejecuciones comparables, cuando se genera el reporte, entonces se identifican las versiones AS-IS y TO-BE, falla, respaldo, resultados, supuestos y motivos de la recomendación.
- **RF-08-AC-9** Dado que la evaluación está incompleta, cuando se genera el reporte, entonces se muestran los límites de evidencia y se omite la recomendación de implementar.

## Mejoras posteriores a HU-05

Propuestas registradas por acuerdo del 1 de enero de 2027. Fuera del Sprint 2, sin puntos ni fecha asignados. Refinar antes de incorporarlas al SRS.

| Mejora | Resultado esperado | Decisión pendiente |
|---|---|---|
| Margen operativo | Calcular corte menos hora del hito elegido. Mostrar +5 min para 14:55, 0 para 15:00 y −10 para 15:10. Si falta el hito, mostrar pendiente. Advertir cuando se cumpla sin margen. | Acordar los umbrales de alerta anticipada. |
| Conciliación independiente | Separar el dictamen bancario del cierre operativo. Mostrar la hora de conciliación y el tiempo desde el corte. Sin SLA configurado, indicar «Por definir». | Establecer inicio, plazo y calendario del SLA por proceso. |
| Recomendaciones preventivas de IA | Ante margen insuficiente, proponer escenarios de retraso y recuperación, explicar los supuestos y dejar la decisión a una persona. Sin acciones automáticas. | Acordar criterios de supervisión y validar la calidad de las recomendaciones. |

## Mejoras posteriores a HU-06

Propuestas registradas durante T15 para futuras iteraciones. Orden sugerido por dependencia técnica, sin cambiar la prioridad de las historias aprobadas ni ampliar el Sprint 2. Los criterios siguientes quedan sujetos a refinamiento.

| Orden | Funcionalidad | Historia relacionada | Cómo comprobarla |
|---|---|---|---|
| 1 | Línea de tiempo gráfica | HU-06 | Mostrar envío, confirmación y corte como tres eventos distintos a las 15:00. Resaltar el evento actual y diferenciar los ya procesados de los pendientes. |
| 2 | Puntos de recuperación de la simulación | HU-06 y HU-12 | Guardar el estado justo después del envío. Al restaurarlo, recuperar el reloj, la secuencia, la cola, los saldos, los recursos, las decisiones y el estado del generador aleatorio. Repetir la corrida debe producir el mismo historial. |
| 3 | Retroceso al evento anterior | HU-06 y HU-18 | Desde el dictamen de las 15:00, retroceder hasta la confirmación del mismo minuto. El dictamen vuelve a estar pendiente y la simulación permanece en pausa. Conservar la traza original para auditoría. |
| 4 | Escenarios alternativos desde una pausa | HU-12, RF-04-AC-5 y AC-6 | Desde una falla del proceso digitalizado, crear dos variantes con el mismo estado de partida. Registrar su origen y comprobar que la reasignación de personal en una variante deja intactas la otra y la corrida original. |
| 5 | Comparación simultánea de escenarios | HU-09, RF-08-AC-3 y AC-4 | Mostrar en paralelo dos estrategias ante la misma caída de IA con igual carga, turnos, horizonte y corte. Comparar cierres, pendientes, costos y capacidad de reversión. Señalar datos ausentes y diferencias en los supuestos. |

Los puntos de recuperación permiten volver a un estado del simulador. La recuperación operativa se evalúa sobre el proceso digitalizado. HU-12 y HU-09 ya contemplan las dos últimas capacidades, por lo que se reutilizan esas historias.
