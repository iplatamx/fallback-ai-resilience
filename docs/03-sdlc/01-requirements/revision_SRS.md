# Revisión técnica · M2-A · Paso 6

31 de diciembre de 2026 · SRS v1.1 (histórico) · Revisión humana concluida.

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

El responsable separó la recopilación externa del avance del plan. Las respuestas reales podrán modificar requisitos con trazabilidad. Las cuatro decisiones de alcance están registradas. El responsable aprobó el conjunto de requisitos y criterios.

1. **Cumplimiento al corte · Aprobada el 31 de diciembre de 2026.** El responsable eligió D para adaptar el hito al proceso y B como valor inicial del piloto. Se ajustaron CU-02, RF-02, RF-08 y RD-01. Al corte de las 15:00, con envío 14:55, confirmación 15:00 y conciliación 15:10, cumplen los dos primeros hitos. Sin confirmación, solo cumple el envío. Verificación de escritorio, pendiente de prueba en software.
2. **Operación · Aprobada el 31 de diciembre de 2026.** El responsable aprobó configurar siete controles por proceso para aplicar el modelo en distintos sectores. Se actualizaron CU-01, CU-05, RF-01, RF-05 y RD-02 a RD-04. Los cinco criterios nuevos cubren separación de funciones, supervisión, suspensión, reintentos y vencimientos. Queda probarlos en software. Para el piloto aún deben especificarse roles, canales, límites de ciclos, interrupciones, desempates y prioridad cuando criticidad y plazo entren en conflicto.
3. **Escenarios · Aprobada el 31 de diciembre de 2026.** El responsable aprobó ocho dimensiones y ocho plantillas editables, combinables, guardables y comparables para ensayar contingencias bajo condiciones comunes. CU-04 y CU-08 recogen la gestión de variantes. RF-04-AC-3 y RF-04-AC-4 cubren combinación y recuperación, RF-05-AC-6 comprueba capacidad compartida y RF-08-AC-3 compara estrategias. La aprobación permite configurar valores sin fijar tiempos, tasas ni costos reales. Se distingue capacidad agrupada de trabajo individual. La persistencia entre sesiones queda en la decisión 4.
4. **Diseño · Aprobada el 31 de diciembre de 2026.** El responsable aprobó la persistencia local, el intercambio JSON, la simulación por eventos discretos con semilla y orden estable, el historial, el tablero con detalle y los controles de tiempo e intervención humana. El objetivo es repetir decisiones alternativas desde un estado común. RF-01, RF-02, RF-04 y RF-08 incorporan nueve criterios adicionales. CU-02 refleja el control de la simulación en ambas representaciones del diagrama. El orden concreto de eventos y la identificación por caso e intento se proponen para implementación.

## Resultado de la revisión documental de v1.0

Cobertura de 8 RF, 4 RNF y 5 RD, con 36 criterios distribuidos entre ocho casos. Se verificaron identificadores, referencias y correspondencia de CU-02 entre el texto y el diagrama. La reproducción, el aislamiento de ramas y la recuperación entre sesiones requerirán pruebas del motor. Antes de ejecutar el piloto deben concretarse los parámetros operativos de la decisión 2 y los valores de cada escenario de la decisión 3.

La revisión técnica cubre los ocho casos del diagrama.

## Aprobación de la línea base

El 31 de diciembre de 2026 el responsable aprobó el cierre de M2-A y el SRS v1.0. La versión conserva el contenido funcional del borrador 0.5, con 8 RF, 4 RNF, 5 RD y 36 criterios de aceptación. Las cuatro decisiones de alcance quedan incorporadas.

La aprobación cubre la especificación. La calibración de los escenarios, las pruebas de implementación y la [validación externa](validacion_externa.md) continúan por separado. Para modificar la línea base, registrar el hallazgo, los identificadores afectados, la decisión y la nueva versión.

## Revisión de la línea base v1.1

La [CR-001](CR-001.md) aprobada el 31 de diciembre de 2026 incorpora el gobierno de cambios y la auditoría simulada. Se conservan los 36 criterios originales y se agregan seis criterios de verificación. La matriz distingue al operador de los perfiles simulados. Las acciones del agente y los rechazos quedan trazados en CU-09 y CU-10. Se comprobaron los identificadores y las relaciones documentales. La prueba de los controles en ejecución sigue pendiente.


## Línea base v1.2

Ver [CR-002](CR-002.md). Se comprobó que HU-10 requiere HU-22 y que las 24 historias cubren los 54 criterios una vez. El responsable aprobó la versión, las 24 historias y los 124 puntos el 31 de diciembre de 2026. No se han ejecutado pruebas del producto.
