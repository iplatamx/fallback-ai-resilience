# 3.11 · Gemelos digitales de FALLBACK

Alcance aprobado para el MVP, pendiente de implementación. Ambos prototipos comparten reloj y eventos sintéticos. La sincronización con operaciones reales queda fuera del piloto.

| Gemelo | Estado | Eventos |
|---|---|---|
| Operacional | Colas, prioridades, plazos, dependencias de IA y pendientes | Llegadas, caída de IA, restablecimiento y cierres correctos |
| De capacidades humanas | Perfiles funcionales anónimos con conocimientos por tarea, experiencia, habilidades, turnos y tasas de resolución con y sin IA | Cambios de disponibilidad y asignación |

Cada perfil representa un rol sintético. Se excluyen identificadores personales y evaluaciones individuales. Las tasas son parámetros explícitos del escenario.

## Interacción

En cada intervalo, actualizar la disponibilidad de IA y las entradas. Asignar solo perfiles disponibles y habilitados, sin duplicar horas entre colas. Aplicar la tasa asistida o manual. Descontar únicamente cierres correctos, sin generar saldos negativos. Conservar los pendientes cuando vuelva la IA.

Comparar estrategias con igual dotación. Como criterio inicial, minimizar vencimientos urgentes y desempatar por costo incremental. Mostrar el efecto en la cola que cede personal, los supuestos de costo y los tiempos de recuperación técnica y operativa.

## Prueba de aceptación propuesta

Reproducir el [ejemplo sintético de 2.4](../02-entrepreneurship/2.4-mercado-global.md). Al iniciar una hora sin IA entran 12 casos urgentes y 30 ordinarios. Solo los urgentes vencen al final. La capacidad manual inicial es de 8 y 30 respectivamente. Un perfil incluido en la cola ordinaria puede resolver 6 ordinarios o 4 urgentes.

| Escenario | Urgentes vencidos | Ordinarios pendientes |
|---|---:|---:|
| Mantener la asignación | 4 | 0 |
| Reasignar el perfil habilitado | 0 | 6 |
| Retirar la habilidad para urgentes e intentar el traslado | 4 | 0 |

En el tercer caso, rechazar el traslado y explicar qué habilidad falta. En los tres, comprobar que el restablecimiento técnico no borra el atraso.

Para estimar dependencia de IA, comparar el mismo turno con y sin asistencia. Para explorar cambios de habilidades, variar por separado la tasa manual frente a una referencia manual previa, manteniendo iguales demanda, tareas y horas. La diferencia entre rendimiento asistido y manual no demuestra pérdida de conocimientos.
