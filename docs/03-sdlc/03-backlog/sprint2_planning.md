# M3-B · Sprint 2 | ¿Se cumplió el corte bancario?

**Plan aprobado por el Product Owner · 1 de enero de 2027.** El analista podrá demostrar qué hito se cumplió al corte y repetir la corrida sin que la velocidad cambie el resultado. Se usarán datos sintéticos y un reloj local simulado, sin conexión bancaria.

[Cierre funcional del 2 de enero de 2027](sprint2_cierre.md) · 11 de 11 puntos aceptados.

## Selección y capacidad

El [Sprint 1](https://github.com/iplatamx/fallback-ai-resilience/pull/25) terminó con 16 puntos y dos defectos corregidos. No se midieron las horas reales. Se mantiene como hipótesis la disponibilidad flexible de un responsable individual, con una ventana estimada de 16 horas. Se estiman 14 horas de tareas y dos de contingencia. La referencia de un sprint es provisional.

| Orden | Historia | Puntos | Dependencia | Valor |
|---|---|---:|---|---|
| 1 | [HU-05 · Evaluar el corte](https://github.com/iplatamx/fallback-ai-resilience/issues/3) | 3 | HU-04 completada | Separar el envío puntual de la confirmación efectiva y evitar duplicados. |
| 2 | [HU-06 · Controlar el tiempo](https://github.com/iplatamx/fallback-ai-resilience/issues/4) | 8 | HU-04 completada | Investigar el resultado evento por evento y repetirlo. |

Total de 11 puntos. Las dos historias pueden diseñarse por separado y convergen en la demostración. Se conserva el [orden aprobado](priorizacion_comparada.md). HU-17 sigue en la cola porque la simulación de permisos requiere pruebas propias de identidad, ámbito y versiones. HU-19 espera los resultados de ambas historias. No se amplía el alcance a persistencia, transformación o fallas.

## Demostración y aceptación

Según [RF-02 y RD-02](../01-requirements/SRS_final.md), usar un mismo día y zona horaria. El corte bancario es una hora límite de negocio, distinta de los minutos transcurridos del motor de capacidad.

| Criterio | Ejercicio | Resultado exigido |
|---|---|---|
| RF-02-AC-3 | Envío 14:55, confirmación positiva 15:00 y conciliación 15:10. Corte 15:00. Alternar hito y probar sin selección. | Cumple por envío y confirmación, incluida la igualdad. Incumple por conciliación. El valor inicial es confirmación positiva. |
| RF-02-AC-4 | Solo hay envío a las 14:55 al llegar al corte. Restablecer el canal. | Por envío cumple con confirmación pendiente. Por defecto incumple. Cero reenvíos automáticos. Se requiere conciliar y autorizar antes de reintentar. |
| RF-02-AC-5 | Pausar con dos eventos simultáneos pendientes y avanzar una vez. | Se registra exactamente el primero según el orden establecido y se conserva la pausa. |
| RF-02-AC-6 | Reiniciar desde la misma instantánea, semilla y decisiones. Repetir acelerando. | Coinciden secuencia, saldos y tiempos simulados. El historial de la corrida previa no se acumula. |

**Regla para empates.** Ordenar por instante simulado y secuencia estable asignada al crear los eventos. Evaluar el corte después de procesar los hitos del mismo instante. Al avanzar un único evento mantener visibles los demás pendientes. La aceleración solo afecta el tiempo de presentación.

## Definición de terminado

Revisar la preparación de cada [tarea](tareas_tecnicas.md#sprint-2) antes de programar. Ejecutar desde copia limpia la compilación, las regresiones del sprint anterior, los cuatro casos nuevos en navegador y las pruebas unitarias. Conservar entradas, orden, semilla, decisiones y resultados de ambas velocidades. Revisar manualmente la igualdad al corte y verificar que no haya reenvíos. Aplicar [L2](../09-testing/controles_l2.md), incluidos 80 % de líneas y 75 % de ramas como mínimos, análisis de seguridad y aprobación humana. Registrar esfuerzo real y defectos. El Product Owner acepta la demostración antes de cerrar historias. El despliegue queda fuera del sprint.
