# 3.11 · Gemelos digitales de FALLBACK

El [alcance empresarial](01-requirements/proyecto_base.md) define los tres pilares. El [piloto de pagos](procesos.md) los demuestra en el MVP. Los ejemplos de mesa de ayuda se mantienen como pruebas de asignación compartida. El estado de cada sistema se representa por separado de la disponibilidad de IA.

Alcance aprobado para el MVP, pendiente de implementación. Ambos prototipos comparten reloj y eventos sintéticos. La sincronización con operaciones reales queda fuera del piloto.

| Gemelo | Estado | Eventos |
|---|---|---|
| Operacional | Colas, prioridades, plazos, dependencias de IA y pendientes | Llegadas, caída de IA, restablecimiento y cierres correctos |
| De capacidades humanas | Perfiles funcionales anónimos con conocimientos por tarea, experiencia, habilidades, turnos y tasas de resolución con y sin IA | Cambios de disponibilidad y asignación |

Cada perfil representa un rol sintético. Se excluyen identificadores personales y evaluaciones individuales. Las tasas son parámetros explícitos del escenario.

## Preparación del turno

Aplicar Smart Working para distinguir sustitución de tareas, simplificación del trabajo, reconversión y mejora de habilidades. Registrar por tarea qué hace la IA, qué respaldo manual existe y qué competencia exige. Una capacitación propuesta solo habilita una tarea en un escenario hipotético explícito. Para el enfoque humano y resiliente de Industria 5.0, respetar turnos y límites de carga y dejar la decisión final al supervisor.

Comparar A) servicio normal, B) caída con asignación habitual y C) la misma caída con cobertura preparada. Mantener iguales entradas, plazos, turnos y horas disponibles. B frente a A estima la exposición. C frente a B estima el efecto del plan. Mostrar costos de preparación y retraso por separado. Si faltan precios, informar cantidades y omitir el beneficio monetario.

Cada evento comparte hora, escenario y tarea. El modelo operativo solicita capacidad y el de perfiles devuelve horas disponibles y tareas habilitadas. Registrar por intervalo la decisión, su motivo y los saldos de ambas colas. Ver [fundamento y validación](../02-entrepreneurship/2.3-fundamento.md).

## Interacción

En cada intervalo, actualizar la disponibilidad de IA y las entradas. Asignar solo perfiles disponibles y habilitados, sin duplicar horas entre colas. Aplicar la tasa asistida o manual. Descontar únicamente cierres correctos, sin generar saldos negativos. Conservar los pendientes cuando vuelva la IA.

Comparar estrategias con igual dotación. Como criterio inicial, minimizar vencimientos urgentes y desempatar por costo incremental. Mostrar el efecto en la cola que cede personal, los supuestos de costo y los tiempos de recuperación técnica y operativa.

## Prueba de aceptación propuesta

Reproducir el [ejemplo sintético de 2.4](../02-entrepreneurship/2.4-mercado-global.md). Al iniciar una hora sin IA entran 12 casos urgentes y 30 ordinarios. Solo los urgentes vencen al final. La capacidad manual inicial es de 8 y 30 respectivamente. Un perfil incluido en la cola ordinaria puede resolver 6 ordinarios o 4 urgentes.

| Escenario | Urgentes vencidos | Ordinarios pendientes |
|---|---:|---:|
| A. Servicio con IA, capacidad sintética de 12 urgentes y 30 ordinarios por hora | 0 | 0 |
| Mantener la asignación | 4 | 0 |
| Reasignar el perfil habilitado | 0 | 6 |
| Retirar la habilidad para urgentes e intentar el traslado | 4 | 0 |

En el tercer caso, rechazar el traslado y explicar qué habilidad falta. En los tres, comprobar que el restablecimiento técnico no borra el atraso.

Para estimar dependencia de IA, comparar el mismo turno con y sin asistencia. Para explorar cambios de habilidades, variar por separado la tasa manual frente a una referencia manual previa, manteniendo iguales demanda, tareas y horas. La diferencia entre rendimiento asistido y manual no demuestra pérdida de conocimientos.

## Pérdida de práctica

3.11 · Alcance del MVP aprobado, pendiente de implementación. Por rol y tarea, registrar el tiempo sin práctica manual durante la automatización con reglas, IA o agentes. El supervisor define una referencia manual y una duración por caso para cada escenario. El tiempo transcurrido por sí solo no modifica la tasa. Simular por separado una reducción de perfiles habilitados. Evitar aplicar dos veces la misma penalización.

### Comprobación de capacidad

En el [piloto simulado](01-requirements/contraste_entrevistas.md), seis analistas durante cinco horas al 75 % disponen de 22,5 horas-persona. Otras tareas consumen 7,25. Quedan 915 minutos-persona para 120 excepciones. Suponiendo capacidad agrupada y sin otros bloqueos, dividir 915 entre los minutos por caso, redondear hacia abajo una vez y limitar a 120.

| Minutos manuales por caso | Resueltas | Pendientes | Margen en horas-persona |
|---|---:|---:|---:|
| 6 | 120 | 0 | +3,25 |
| 9 | 101 | 19 | −2,75 |
| 12 | 76 | 44 | −8,75 |

Controlar que variar únicamente el período sin práctica mantenga los resultados. El margen mide capacidad, no tiempo de retraso. En la simulación por persona, los permisos, turnos y tareas indivisibles pueden reducir los cierres. Las cifras son supuestos editables.
