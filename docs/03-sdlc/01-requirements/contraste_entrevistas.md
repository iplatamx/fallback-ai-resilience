# 3.2 | Comparación de entrevistas simuladas

**M2-A.1 · 30 de diciembre de 2026 · Hipótesis para contrastar**

Fuentes: [ensayo de Codex](transcript_entrevista.md) y segunda simulación con Claude, *FALLBACK elicitación y análisis de requerimientos* (12 páginas, 30 de diciembre de 2026). Ambas parten del mismo planteamiento. La coincidencia orienta la entrevista real y carece de valor como medición de mercado. Se conserva el [alcance aprobado](proyecto_base.md).

## Matriz para la entrevista real

| Pregunta | Codex | Claude | Qué comprobar en operación |
|---|---|---|---|
| 1. Corte | Distingue envío y confirmación. | Distingue aprobación interna y corte bancario (p. 1). | Qué evento define el cumplimiento de cada plazo. |
| 2. Personas y sistemas | Descuenta horas compartidas entre procesos. | Dos especialistas concentran conocimiento crítico (p. 2). | Qué tareas requieren permisos, práctica o una segunda persona. |
| 3. Contingencia | Reasigna personal o suspende el envío. | Considera pérdida de práctica y requisitos del banco alterno (p. 3). | Cuándo se probó la alternativa y qué volumen sostuvo. |
| 4. Transformación | Ejemplo de 20 % menos tiempo por factura. | Propone 40 % menos horas manuales y recuperar la inversión en 24 meses (p. 3). | Separar tiempo por caso, horas totales y ahorro monetario. Los porcentajes miden cosas distintas. |
| 5. Controles | Conciliación y autorización antes de reintentar. | Añade verificación independiente y trazabilidad (pp. 4 y 7). | Qué incumplimientos invalidan una estrategia aunque resulte rápida. |
| 6. Recuperación | Separa restauración y eliminación del atraso. | Mide activación, capacidad, competencias y costo (pp. 4 y 9). | Cómo decide el responsable que se normalizó la operación. |

## Caso manual de reversibilidad

Cálculo propio con supuestos ficticios de las páginas 1 a 3. Se mantienen 120 excepciones, 7,25 horas-persona de otras tareas y capacidad de 6 × 5 × 0,75 = 22,5 horas-persona. Solo cambia el tiempo por excepción al retomar el trabajo manual.

| Minutos por excepción | Horas-persona totales | Margen de capacidad |
|---:|---:|---:|
| 6 | 19,25 | +3,25 |
| 9 | 25,25 | −2,75 |
| 12 | 31,25 | −8,75 |

Margen = 22,5 − (7,25 + 120 × minutos / 60). El límite agregado es 7,625 minutos por excepción. Un margen positivo no garantiza cumplir el corte si hay cuellos de botella por rol. Las horas-persona faltantes no equivalen directamente a tiempo de retraso.

## Decisiones propuestas, pendientes de validación

- Mantener los tres pilares en el piloto de pagos. Mostrar la opción de conservar el proceso, reglas convencionales e IA con supervisión. Comparar los mismos eventos y restricciones.
- Mostrar la trazabilidad de cada indicador. Separar capacidad liberada de ahorro efectivo. El ejemplo financiero de la página 3 recupera la inversión en 15 meses con reglas y en 33,3 meses con IA, bajo beneficios anuales constantes y sin descuento.
- El segundo análisis prioriza la calibración histórica y deja las sugerencias asistidas en segundo plano (pp. 6 y 9). Conservar las sugerencias explicables del alcance aprobado. Verificar primero los cálculos con datos sintéticos. Para validar precisión se necesitarían cierres reales independientes y autorizados. El umbral sugerido del 15 % sigue abierto.
- Empezar la entrevista con el [guion original](guion_entrevista.md) sin anticipar estas cifras. Registrar por separado los testimonios reales y las inferencias.
