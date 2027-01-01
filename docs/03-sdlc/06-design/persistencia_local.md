# M5-L · Persistencia local y reproducción de simulaciones

Diseño lógico aprobado el 1 de enero de 2027. Se mantiene la [arquitectura aprobada](../05-architecture/decision_arquitectonica.md) y el [contrato 0.3.0](openapi.yaml). El diseño físico y la implementación quedan pendientes.

## Qué debe sobrevivir al cierre del navegador

| Conjunto lógico | Identidad propuesta | Información que se conserva |
|---|---|---|
| Versiones | version global e inmutable | Proceso, tareas, rutas, origen, cambios y referencias a propuesta y aprobación |
| Propuestas | propuestaId | Contenido exacto, tarea y versión de origen |
| Registros | id | Decisión, resultado, regla, responsable sintético, fecha simulada y orden |
| Escenarios | id | Versiones, demanda, turnos, prioridades, recursos, eventos, semilla, corte, estrategia y referencia normal si aplica |
| Ejecuciones | id | Escenario, motor, estado inicial, último paso confirmado, saldos e hitos |
| Eventos ejecutados | ejecución, minuto y secuencia | Tarea, versión, tipo, cantidades y decisiones aplicadas |
| Comparaciones | id local | Ejecuciones finalizadas, supuestos, indicadores y faltantes |

Los gemelos operacional y humano se reconstruyen para cada ejecución desde los mismos eventos y asignaciones. Al editar una entrada ya utilizada, conservar la anterior y crear otra versión o escenario. El almacenamiento local se limita al perfil y origen. La exportación permite trasladar el caso. El historial sirve para gobierno simulado.

## Reglas de integridad

1. Antes de guardar una transformación de IA, contrastar la propuesta exacta y su aprobación autorizada con la versión de origen. Conservar los rechazos como evidencia sin crear una variante.
2. Antes de simular una contingencia, verificar que la referencia terminó en modo normal sobre las mismas versiones TO_BE. No sustituirla por la corrida AS_IS.
3. Identificar cada recurso sintético mediante recursoId. En cada intervalo, sumar el tiempo asignado a todas sus tareas y procesos. Rechazar el exceso de tiempo disponible. No sumar tasas de tareas con unidades diferentes.
4. Confirmar en una sola transacción de IndexedDB el lote de eventos, los saldos y el último paso. Ante un fallo, abortar y conservar el estado confirmado anterior. Calcular fuera de la transacción y comprobar al guardar que el paso anterior no haya cambiado en otra pestaña.
5. Exportar un JSON con versión de formato, motor, entradas completas, decisiones ordenadas, referencias transitivas y resultados esperados separados. Validar referencias, compatibilidad y colisiones antes de escribir. Rechazar conflictos sin sobrescribir datos. Para comprobar la reproducción, recalcular desde el inicio sin usar los resultados exportados como entradas.

## Correspondencia con OpenAPI 0.3.0

- Asignacion exige recursoId estable. El perfil identifica capacidades y no sustituye al recurso.
- Asignacion, Evento, Cola, Alternativa y Prioridad referencian la tarea mediante version y tarea. Las rutas internas pertenecen a su versión.
- Registro conserva fechaSimulada con zona horaria y secuencia, incluso para rechazos. En el diagrama se muestran como parte de la decisión registrada.
- Escenario exige prioridades. En RF-05-AC-5, si dos tareas de igual criticidad vencen en los minutos 30 y 15, se atiende primero la segunda. Se adopta mayor valor numérico para mayor criticidad y, en empate completo, el orden de la lista guardada.

Los datos 0.2.0 requieren completar los campos nuevos antes de importar. No inventar identificadores, fechas ni prioridades. La aplicación debe comprobar referencias, unicidad por versión y tarea, y disponibilidad compartida. El esquema por sí solo no garantiza esas reglas.

## Pruebas previstas con datos sintéticos

| Referencia | Ensayo | Resultado esperado |
|---|---|---|
| RF-01-AC-5 | Reabrir la aplicación en el mismo perfil | Recuperar original y variante con origen y cambios |
| RF-01-AC-6 y RF-02-AC-6 | Importar en perfil vacío y reproducir acelerado con el mismo motor | Igual orden de eventos, saldos, hitos y tiempos simulados |
| RF-05-AC-1 | Reasignar capacidad para pasar de 8 a 12 urgentes y de 30 a 24 ordinarios por hora | De 12 urgentes y 30 ordinarios quedan 0 y 6 al cabo de una hora |
| RF-07-AC-1 | Restaurar a las 11:00 con 20 vencidos y resolver el último a las 11:40 | Conservar ambos hitos y 40 minutos de diferencia |
| RF-07-AC-2 | Terminar con tres vencidos | Recuperación pendiente, sin hora de cierre inventada |
| RF-10-AC-1 y RF-10-AC-2 | Consultar propuesta, aprobación y rechazo de autoaprobación | Orden estable, motivos visibles y consulta de solo lectura |
| Integridad adicional | Asignar el mismo recurso durante 40 y 30 minutos dentro de una hora disponible | Detectar 10 minutos de exceso y bloquear la ejecución |
| Integridad adicional | Interrumpir la escritura entre eventos y saldos | Reabrir en el último paso completo, sin duplicar eventos |

Fuentes de diseño y contraste técnico — [SRS](../01-requirements/SRS_final.md), [transacciones de IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction) y [cancelación](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction/abort).
