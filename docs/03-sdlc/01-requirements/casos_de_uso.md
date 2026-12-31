# 3.2 · Casos de uso del piloto

M2-A · Paso 3 · 31 de diciembre de 2026

Los tres actores representan responsabilidades que pueden recaer en una misma persona. La aplicación simula el flujo con datos sintéticos. El banco, el ERP y los agentes forman parte del escenario y no intercambian datos con el simulador.

![Roles y casos de uso de FALLBACK](casos_de_uso.svg)

[Fuente PlantUML](casos_de_uso.puml) · [Requisitos](requisitos.md) · [Validación externa](validacion_externa.md)

## Objetivos y trazabilidad

| Caso | Actor | Objetivo | Resultado esperado y excepciones | Requisito |
|---|---|---|---|---|
| CU-01 | Analista de procesos | Modelar el proceso | Guarda y recupera modelos locales e intercambia archivos JSON. Construye el flujo de pagos y define rutas, roles, plazos y los [controles del proceso](SRS_final.md#controles-configurables-por-proceso). Si una ruta queda sin salida, el editor señala el punto y bloquea la simulación. | RF-01 |
| CU-02 | Analista de procesos | Controlar la simulación | Selecciona el hito de cumplimiento o conserva la confirmación positiva del piloto. Inicia, pausa, avanza por evento, acelera, reanuda o reinicia. Consulta el historial. Ejecuta un lote con la dotación disponible y consulta saldos al corte. Si falta una tasa necesaria, identifica la tarea sin estimar su rendimiento. | RF-02 |
| CU-03 | Responsable de transformación | Evaluar cambios por tarea | Selecciona una tarea y revisa opciones de captura digital, reglas, IA asistida o agentes frente al método actual. Cada recomendación muestra sus supuestos. | RF-03 |
| CU-08 | Responsable de transformación | Comparar los resultados | Selecciona variantes guardadas de igual carga y horizonte. Consulta el tablero simultáneo y el detalle de los indicadores. Compara productividad, beneficio, riesgo y reversibilidad. Con costos incompletos, conserva las métricas operativas y omite el beneficio neto. | RF-08 |
| CU-04 | Supervisor de continuidad | Simular un pico o una falla | Elige entre ocho plantillas, combina eventos y modifica inicio y duración. Crea variantes desde un evento, cambia decisiones y reanuda sin alterar el original. Distingue tareas que siguen activas de aquellas que se bloquean, tanto en la línea base como en una alternativa. | RF-04 |
| CU-05 | Supervisor de continuidad | Ensayar la contingencia | Elige suspensión, trabajo manual o híbrido y revisa la capacidad de otros procesos tras reasignar personal. Prioriza por criticidad y vencimiento. Rechaza traslados sin habilitación, reintentos sin conciliación ante incertidumbre y envíos sin canal autorizado. | RF-05 |
| CU-06 | Supervisor de continuidad | Variar la práctica manual | Durante el cálculo de capacidad, cambia la duración manual por tarea y rol. Compara pendientes con la referencia manual sin deducir pérdida de habilidades por el mero paso del tiempo. | RF-06 |
| CU-07 | Supervisor de continuidad | Medir la recuperación | Consulta cuándo vuelve el servicio y cuándo se elimina el atraso. Si el horizonte termina antes, muestra los pendientes y deja abierta la recuperación operativa. | RF-07 |
| CU-09 | Analista de procesos | Simular permisos por rol | Ensaya una solicitud con una identidad sintética. Si se deniega, conserva la versión y registra el motivo. | RF-09 |
| CU-10 | Responsable de transformación | Auditar decisiones | Reconstruye cambios y rechazos para el comité con una vista de solo lectura. | RF-10 |

Los actores del diagrama operan el simulador. Los siete perfiles de la [matriz](SRS_final.md#41-política-del-escenario) forman parte del escenario que ensayan.

## Relación opcional

CU-06 extiende CU-05 en el punto de cálculo de capacidad manual cuando el supervisor activa la variación de práctica. Sin esa opción, CU-05 usa la tasa manual de referencia. El ensayo de contingencia sigue siendo completo por sí mismo.

CU-08 puede comparar ejecuciones previas. No requiere volver a ejecutar CU-02 ni CU-04. La disponibilidad de resultados comparables es una precondición. No se requieren relaciones de inclusión obligatoria.

## Recorrido de comprobación

1. El analista modela el lote de pagos y ejecuta la línea base sin IA.
2. El responsable propone asistencia con IA, genera una variante, redistribuye tareas y simula el TO-BE sin fallas.
3. Sobre esa versión TO-BE, el supervisor simula la indisponibilidad de IA y ensaya una ruta manual. Repite el ejercicio variando la práctica según el [ejemplo de capacidad](../gemelos.md#comprobación-de-capacidad).
4. El supervisor mide el atraso después del restablecimiento. El responsable compara los resultados bajo la misma demanda y horizonte, contrasta límites y genera el reporte ejecutivo.

Los diez RF tienen representación. Los atributos de calidad y las reglas del dominio restringen los casos y se detallarán en el SRS. Los resultados del recorrido siguen pendientes de implementación.
