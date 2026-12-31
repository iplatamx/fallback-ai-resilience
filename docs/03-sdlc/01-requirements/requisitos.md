# 3.3 · Requisitos de FALLBACK · v1.2 en revisión

M2-A · Paso 2 · 31 de diciembre de 2026. Propuesta para el piloto de pagos a proveedores. La [validación externa](validacion_externa.md) sigue en paralelo.

**Fuentes.** A identifica el [alcance aprobado](proyecto_base.md), P el [diseño del proceso](../procesos.md), G los [gemelos](../gemelos.md), E las preguntas numeradas del [ensayo](transcript_entrevista.md) y C el [contraste simulado](contraste_entrevistas.md). H identifica la intervención humana de apertura. Los detalles derivados de P, G, E y C requieren revisión.

## Funciones

| ID | Resultado que debe obtener el usuario | Origen | Por resolver |
|---|---|---|---|
| RF-01 | Guardar localmente, importar y exportar JSON. Dibujar o editar un flujo con tareas, roles, decisiones, sistemas y plazos. Configurar los siete controles de la [decisión 2](revision_SRS.md). Identificar rutas inválidas antes de simular. | A, P | ¿Qué ciclos se permitirán? |
| RF-02 | Controlar el tiempo y revisar el historial. Ejecutar una línea base con o sin IA y consultar por etapa entradas, cierres, horas y pendientes al corte. | A, E1–2 | Resuelto en RD-01. |
| RF-03 | Comparar por tarea el método actual con captura digital, reglas, IA asistida y agentes. Explicar los datos y supuestos de cada recomendación. | A, H, E4 | ¿Cómo priorizar alternativas empatadas? |
| RF-04 | Crear variantes desde un evento. Modificar, combinar, guardar y reabrir [escenarios](SRS_final.md#escenarios-configurables). Repetir la carga en cada alternativa con picos, caída de IA o falla de un sistema y mostrar las etapas bloqueadas. | A, E3 | ¿Qué duraciones ofrecer por defecto? |
| RF-05 | Ensayar suspensión, reasignación y operación manual o híbrida. Mostrar el impacto en el proceso que cede personal. | G, E2–3 | Criticidad y proximidad al vencimiento. Falta resolver conflictos entre ambas. |
| RF-06 | Variar la práctica manual por rol y tarea y comparar capacidad y pendientes con una referencia manual previa. | A, G, C | ¿Qué referencias se podrán calibrar? |
| RF-07 | Distinguir hora de restablecimiento técnico y hora de eliminación del atraso. Si queda trabajo al final, mostrar saldo y recuperación pendiente. | G, E3 | ¿Qué horizonte usará el piloto? |
| RF-08 | Comparar en paralelo variantes guardadas por cierres, vencimientos, costo por cierre, beneficio neto y capacidad de reversión con igual demanda y horizonte entre estrategias. | A, C, E4 | ¿Qué costos incluirá la preparación? |
| RF-09 | Simular permisos por rol, impedir autoaprobaciones y limitar al agente. | [CR-001](CR-001.md) | Autorización específica para eliminación delegada. |
| RF-10 | Consultar el historial de cambios e intentos para el comité. | [CR-001](CR-001.md) | Evidencia local de simulación. |

## Atributos de calidad

| ID | Categoría y verificación propuesta | Origen | Por resolver |
|---|---|---|---|
| RNF-01 | Reproducibilidad. Repetir el mismo flujo con idénticos eventos, parámetros y prioridades debe generar iguales saldos. | G | Semilla configurable y orden estable. |
| RNF-02 | Explicabilidad. Cada indicador debe mostrar unidad, fórmula y entradas. Distinguir datos simulados y observados. | C, H | Resumen ejecutivo y detalle bajo demanda. |
| RNF-03 | Privacidad y aislamiento. Usar perfiles sintéticos por rol. Ejecutar la simulación en el navegador sin datos personales, llamadas bancarias ni pagos reales. | A, G | Sí, almacenamiento local e intercambio JSON. |
| RNF-04 | Integridad. Tras cada evento verificar saldo inicial más entradas menos salidas igual a saldo final, sin saldos negativos ni cierres duplicados. | G, P | Propuesta de identificadores de caso e intento. |

## Reglas de dominio

| ID | Regla propuesta | Origen | Por resolver |
|---|---|---|---|
| RD-01 | Configurar el hito por proceso. El piloto inicia con confirmación positiva y admite envío o conciliación. Corte inclusivo y registro separado de los tres eventos. | E1, P, [decisión 1](revision_SRS.md) | Resuelto. |
| RD-02 | Ante resultado incierto, apartar el pago y exigir conciliación y autorización antes de reintentar. | P, E5 | ¿Quién autoriza? |
| RD-03 | Sin canal autorizado, suspender envíos y permitir solo tareas con insumos disponibles. Separar ejecución y revisión de la autorización humana. | P, E2–5 | ¿Qué canal alterno existe? |
| RD-04 | Asignar solo personal disponible con conocimientos, habilidades y permisos. Cada minuto asignado consume capacidad una sola vez. | G, E2 | ¿Las tareas se pueden interrumpir? |
| RD-05 | Sin costos suficientes, omitir rentabilidad. Sin cierres, mostrar costo unitario no calculable. Las horas liberadas requieren evidencia de reducción del gasto para computarse como ahorro. | C, G | ¿Qué gastos son evitables? |

## Contradicciones y límites

- Una caída del canal puede impedir enviar pagos aunque sobren analistas. RF-05 respeta RD-03 antes de estimar capacidad.
- La madurez tecnológica mencionada en la apertura no prueba que una herramienta sea predecible. RF-03 distingue mecanismos y RF-04 permite probar fallas en cada alternativa.
- La diferencia entre rendimiento asistido y manual no demuestra pérdida de habilidad. RF-06 compara dos escenarios manuales con los mismos recursos. Ver el [ejemplo de 120 excepciones](../gemelos.md#comprobación-de-capacidad).
- El ahorro de tiempo del 20 % y la tolerancia del 15 % de los ensayos siguen como hipótesis. Ninguno constituye un criterio aprobado.


La [CR-002](CR-002.md) amplía RF-02 con la referencia AS-IS, RF-03 con la construcción y simulación TO-BE y RF-08 con la evaluación y el reporte ejecutivo.
