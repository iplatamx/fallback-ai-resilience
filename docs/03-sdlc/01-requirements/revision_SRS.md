# Revisión técnica · M2-A · Paso 6

31 de diciembre de 2026 · [SRS 0.1](SRS_final.md) · Pendiente de revisión humana.

Se contrastaron el [guion y testimonio](transcript_entrevista.md), los [ensayos](contraste_entrevistas.md), la [clasificación](requisitos.md), los [casos](casos_de_uso.md) y el [diagrama](casos_de_uso.svg). Los ejemplos prueban la coherencia aritmética de la especificación. El comportamiento de la aplicación queda por probar.

| Hallazgo y evidencia | Impacto | Tratamiento en el borrador y nueva comprobación |
|---|---|---|
| H-01. El ensayo 1 distingue envío y acuse. El ensayo 5 exige conciliación ante incertidumbre. | El mismo pago podría contarse temprano o enviarse dos veces. | RD-01 usa confirmación positiva provisional. RD-02 impide reenvío automático. Falta elegir el hito definitivo. |
| H-02. El piloto mide facturas por hora y pagos al corte. | Mezclar etapas sobrestima pagos a tiempo. | RF-02 y RF-04 cuentan validaciones. RF-08 compara cierres de la misma etapa. |
| H-03. El ensayo 3 admite continuar tareas durante una falla. | Una persona no reemplaza un canal no autorizado. | RD-03 permite preparar y bloquea transmitir. La reasignación de CU-05 sigue limitada por RD-04. |
| H-04. CU-06 extiende CU-05 de forma opcional. | Una penalización automática atribuiría causalidad sin datos. | RF-06 incorpora un control sin cambio de tasa. Con 915 minutos y 9 por caso caben 101 casos completos de 120. |
| H-05. El contraste simulado usa cifras financieras hipotéticas. | Un ahorro aparente puede ocultar menos cierres. | RF-08 compara costo unitario y volumen. En su primer ejemplo ambos costos unitarios son 2, con diez cierres menos en la variante. |
| H-06. El restablecimiento del servicio no vacía la cola en el ensayo 3. | El informe podría declarar recuperación anticipada. | RF-07 distingue los dos hitos y contempla un horizonte insuficiente. |

## Decisiones humanas

El responsable separó la recopilación externa del avance del plan. Las respuestas reales podrán modificar requisitos con trazabilidad. Las resoluciones siguientes siguen abiertas. Registrar para cada una decisión, motivo, fecha, requisitos afectados y resultado de la nueva verificación.

1. **Cumplimiento al corte.** Elegir envío, confirmación positiva o conciliación. Si se envía antes del corte, se confirma justo al corte y se concilia después, RD-01 provisional lo considera puntual.
2. **Operación.** Definir perfiles que autorizan reintentos, canal alterno, límites de ciclos, prioridades, reglas de interrupción y desempate. No presumir accesos ni canales.
3. **Escenarios.** Acordar horizonte, duración de interrupciones, tasas de referencia y costos evitables. Distinguir capacidad agrupada de trabajo indivisible por persona.
4. **Diseño.** Resolver persistencia entre sesiones, orden de eventos simultáneos, uso de semilla, identificación de reintentos y detalle visible de los indicadores.

La revisión técnica cubre los ocho casos del diagrama. La aprobación del SRS queda pendiente.
