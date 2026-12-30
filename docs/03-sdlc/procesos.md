# 3.11 · Modelado visual y evaluación de cambios

Alcance aprobado. Diseño propuesto para el MVP, pendiente de implementación. Los dos gemelos usan eventos sintéticos. No existe sincronización con bancos ni se ejecutan pagos.

## Del proceso dibujado a la simulación

Crear desde cero o editar una plantilla. Agregar, conectar, mover y eliminar inicio, tarea, decisión y fin. Asociar a cada tarea un rol, competencias, sistema requerido, duración, capacidad, costo, plazo y alternativa autorizada. Distinguir una regla determinista de un modelo de IA. Las decisiones requieren rutas con condiciones explícitas. Bloquear nodos desconectados, ciclos sin límite y rutas sin salida. El editor inicial se inspira en BPMN sin prometer interoperabilidad completa.

Plantilla propuesta sin IA. Recibir facturas, validar, registrar en ERP, autorizar, generar lote, transmitir, confirmar y conciliar. Una excepción vuelve a revisión con un límite de reintentos. Ante una confirmación incierta, separar la operación para conciliación antes de cualquier reintento. Conservar la autorización humana.

## Recomendador automático

Para cada actividad, evaluar primero su estado actual. Proponer alternativas aplicables de digitalización, automatización por reglas, IA asistida o agentes. Permitir conservar la actividad sin cambios. Comparar cada propuesta con la línea base y probar su contingencia según el [alcance aprobado](01-requirements/proyecto_base.md).

1. Recorrer las tareas y localizar esperas, carga repetitiva, excepciones y retrabajo. Mostrar los datos faltantes antes de estimar beneficios.
2. Proponer reglas para comprobaciones exactas, IA asistida para extraer campos variables y un agente acotado para reunir evidencias de conciliación. Explicar el motivo y qué valida la persona. Excluir autorización y envío de fondos del alcance del agente.
3. Para cada opción, repetir la misma demanda, turnos y horizonte con y sin mejora y con la mejora fuera de servicio. Incluir costo de revisión, errores y casos escalados. Identificar supuestos editables y separar datos observados de estimaciones.
4. Descartar opciones que violen controles o mínimos de calidad. Mostrar cambios en cierres correctos, vencimientos, pendientes, costo por cierre y recuperación. Si no hay cierres, indicar costo unitario no calculable. Permitir conservar el proceso original. El usuario decide qué escenario guardar.

## Pruebas sintéticas propuestas

| Caso | Resultado esperado |
|---|---|
| 100 facturas llegan al inicio de una hora, validación manual de 80/h, resto sin límites | 80 validadas y 20 pendientes. Con 150 llegadas quedan 70 pendientes. |
| La asistencia eleva la capacidad neta a 120/h con 100 entradas | 100 validadas, 20 adicionales frente a la base. No atribuir el cambio a datos reales. |
| La IA falla al inicio y se conserva la capacidad manual | 80 validadas. Si solo hay respaldo para 50/h, quedan 50 pendientes. |
| Canal de pago caído sin alternativa autorizada | Cero transmisiones. El equipo puede preparar lotes sin contabilizarlos como pagos. |
| Comparar respaldo humano, híbrido y suspensión | Mostrar las tareas viables, las bloqueadas y el momento de recuperación del servicio y del atraso por separado. |
