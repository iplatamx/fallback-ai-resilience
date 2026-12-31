# Revisión técnica · M2-A · Paso 6

31 de diciembre de 2026 · [SRS 0.4](SRS_final.md) · Pendiente de revisión humana.

Se contrastaron el [guion y testimonio](transcript_entrevista.md), los [ensayos](contraste_entrevistas.md), la [clasificación](requisitos.md), los [casos](casos_de_uso.md) y el [diagrama](casos_de_uso.svg). Los ejemplos prueban la coherencia aritmética de la especificación. El comportamiento de la aplicación queda por probar.

| Hallazgo y evidencia | Impacto | Tratamiento en el borrador y nueva comprobación |
|---|---|---|
| H-01. El ensayo 1 distingue envío y acuse. El ensayo 5 exige conciliación ante incertidumbre. | El mismo pago podría contarse temprano o enviarse dos veces. | Resuelto en la decisión 1. RF-02-AC-3 y RF-02-AC-4 distinguen puntualidad de confirmación. RD-02 sigue vigente. |
| H-02. El piloto mide facturas por hora y pagos al corte. | Mezclar etapas sobrestima pagos a tiempo. | RF-02 y RF-04 cuentan validaciones. RF-08 compara cierres de la misma etapa. |
| H-03. El ensayo 3 admite continuar tareas durante una falla. | Una persona no reemplaza un canal no autorizado. | RD-03 permite preparar y bloquea transmitir. La reasignación de CU-05 sigue limitada por RD-04. |
| H-04. CU-06 extiende CU-05 de forma opcional. | Una penalización automática atribuiría causalidad sin datos. | RF-06 incorpora un control sin cambio de tasa. Con 915 minutos y 9 por caso caben 101 casos completos de 120. |
| H-05. El contraste simulado usa cifras financieras hipotéticas. | Un ahorro aparente puede ocultar menos cierres. | RF-08 compara costo unitario y volumen. En su primer ejemplo ambos costos unitarios son 2, con diez cierres menos en la variante. |
| H-06. El restablecimiento del servicio no vacía la cola en el ensayo 3. | El informe podría declarar recuperación anticipada. | RF-07 distingue los dos hitos y contempla un horizonte insuficiente. |

## Decisiones humanas

El responsable separó la recopilación externa del avance del plan. Las respuestas reales podrán modificar requisitos con trazabilidad. La decisión 4 sigue abierta. Registrar para cada una decisión, motivo, fecha, requisitos afectados y resultado de la nueva verificación.

1. **Cumplimiento al corte · Aprobada el 31 de diciembre de 2026.** El responsable eligió D para adaptar el hito al proceso y B como valor inicial del piloto. Se ajustaron CU-02, RF-02, RF-08 y RD-01. Al corte de las 15:00, con envío 14:55, confirmación 15:00 y conciliación 15:10, cumplen los dos primeros hitos. Sin confirmación, solo cumple el envío. Verificación de escritorio, pendiente de prueba en software.
2. **Operación · Aprobada el 31 de diciembre de 2026.** El responsable aprobó configurar siete controles por proceso para aplicar el modelo en distintos sectores. Se actualizaron CU-01, CU-05, RF-01, RF-05 y RD-02 a RD-04. Los cinco criterios nuevos cubren separación de funciones, supervisión, suspensión, reintentos y vencimientos. Queda probarlos en software. Para el piloto aún deben especificarse roles, canales, límites de ciclos, interrupciones, desempates y prioridad cuando criticidad y plazo entren en conflicto.
3. **Escenarios · Aprobada el 31 de diciembre de 2026.** El responsable aprobó ocho dimensiones y ocho plantillas editables, combinables, guardables y comparables para ensayar contingencias bajo condiciones comunes. CU-04 y CU-08 recogen la gestión de variantes. RF-04-AC-3 y RF-04-AC-4 cubren combinación y recuperación, RF-05-AC-6 comprueba capacidad compartida y RF-08-AC-3 compara estrategias. La aprobación permite configurar valores sin fijar tiempos, tasas ni costos reales. Se distingue capacidad agrupada de trabajo individual. La persistencia entre sesiones queda en la decisión 4.
4. **Diseño.** Resolver persistencia entre sesiones, orden de eventos simultáneos, uso de semilla, identificación de reintentos y detalle visible de los indicadores.

La revisión técnica cubre los ocho casos del diagrama. La aprobación del SRS queda pendiente.
