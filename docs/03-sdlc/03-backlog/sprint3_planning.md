# M3-B · Sprint 3 | ¿Quién puede aprobar un cambio?

El objetivo es demostrar en el simulador que una propuesta queda en espera hasta que una persona distinta y habilitada la apruebe. Deben pasar los seis criterios de la demostración. La versión vigente se conserva ante cualquier rechazo.

## Selección y capacidad

1. [HU-17 · Simular permisos](https://github.com/iplatamx/fallback-ai-resilience/issues/5), 5 puntos. HU-01 ya permite modelar el proceso. Primero se verifica la identidad, la autoría y el ámbito de la operación.
2. [HU-02 · Supervisar decisiones](https://github.com/iplatamx/fallback-ai-resilience/issues/6), 5 puntos. Depende de HU-01 y del control de HU-17 para aplicar la separación de funciones en edición y ejecución.

Los 10 puntos caben en la referencia de 16 y 11 puntos de los dos primeros sprints. Se estiman 14 horas de trabajo y 2 de reserva, sujetas a disponibilidad individual. Medir por tarea tiempo real, retrabajo y tokens cuando estén disponibles. Registrar lo desconocido como «sin medición».

Se conserva el [orden aprobado](priorizacion_comparada.md). HU-03 queda después para guardar modelos con sus controles definidos. HU-19 requiere una línea base comparable. El ejercicio usa identidades sintéticas en memoria y excluye autenticación real, persistencia y despliegue.

## Demostración

| Criterio del [backlog](backlog_completo.md) | Acción | Resultado esperado |
|---|---|---|
| RF-09-AC-1 | El agente intenta aprobar su cambio | Rechazo y versión intacta |
| RF-09-AC-2 | A propone y cambia de rol para aprobar | Rechazo por identidad |
| RF-09-AC-3 | B intenta aprobar fuera y luego dentro de su ámbito autorizado | Solo el segundo intento activa la versión y conserva el vínculo anterior |
| RF-09-AC-4 | Un administrador sin permiso específico intenta borrar | El modelo sigue disponible |
| RF-01-AC-3 | Asignar ejecución y autorización al mismo perfil individual | El editor impide iniciar la corrida |
| RF-01-AC-4 | Terminar una propuesta que exige revisión y avanzar el reloj | La tarea permanece pendiente hasta la decisión humana habilitada |

Seguir las [tareas](tareas_tecnicas.md#sprint-3), la [definición de terminado](definition_of_done.md) y los [controles L2](../09-testing/controles_l2.md). Revisar la DoR de cada tarea antes de programar el producto.
