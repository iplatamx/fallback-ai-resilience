# T14 · Validación integral del Sprint 2

Revisión de producto `2376a8850c1fd1af8255288c564077bbb1667545`, exportada mediante git archive el 1 de enero de 2027. Estado abierto. [Plan](../03-backlog/sprint2_planning.md) · [Controles L2](controles_l2.md) · [Casos de navegador](../../../tests/editor.spec.mjs).

| Criterio | Tareas | Comprobación manual y resultado esperado | Prueba |
|---|---|---|---|
| HU-05 · RF-02-AC-3 | T09 y T10 | Corte 15:00. Envío 14:55 y confirmación 15:00 cumplen por comparación inclusiva. Conciliación 15:10 incumple. Sin selección se usa confirmación. | [Corte](../../../tests/unit/corte.test.ts) |
| HU-05 · RF-02-AC-4 | T09 y T10 | Solo envío 14:55. Cumple por envío, incumple por confirmación. La restauración del canal no autoriza el reenvío. El motor devuelve falso para reenvío automático. | [Editor](../../../tests/unit/editor.test.jsx) |
| HU-06 · RF-02-AC-5 | T11 y T13 | Envío y confirmación a las 15:00. Un paso añade únicamente el envío y conserva la pausa. Después de la confirmación queda el evento de corte para emitir dictamen. | [Reloj](../../../tests/unit/reloj.test.ts) y [controles](../../../src/components/Reproduccion.tsx) |
| HU-06 · RF-02-AC-6 | T12 y T13 | Semilla 42, proceso Pagos, caso P1, intento 1, decisión autorizar. El reinicio vacía el historial y restaura saldo cero. | [Corrida](../../../tests/unit/corrida.test.ts) |

## Comparación de referencia de AC-6

Los valores se derivan del caso unitario de T12. Son las expectativas para repetir en T14.

| Evento | Minuto | Movimiento | Saldo 1x | Saldo 4x | Espera 1x / 4x en segundos |
|---|---:|---:|---:|---:|---:|
| C | 55 | +100 | 100 | 100 | 55 / 13.75 |
| A | 60 | −60 | 40 | 40 | 5 / 1.25 |
| B | 60 | −20 | 20 | 20 | 0 / 0 |

## Antecedentes de la primera ejecución

- Exportación limpia con manifiesto package-lock.json idéntico byte a byte al original. ESLint de seguridad sin errores y 13 advertencias previas. Secretlint sin coincidencias en código, pruebas, scripts, documentación de texto y configuración analizada.
- Evidencia anterior de T13 con 98 pruebas Vitest y [10 pruebas en Edge](t13-edge.md). La ejecución limpia de T14 sigue pendiente.
- La revisión automática detuvo la preparación inicial y después la instalación sin conexión por tráfico HTTPS de origen sin atribuir. No se autorizó el destino. La sesión del agente tampoco tiene permiso para consultar Docker.
- Pendientes instalación, compilación, cobertura, auditoría de dependencias, Vitest y Edge aislado sobre la exportación. Sin defectos funcionales nuevos confirmados. Tiempo de esfuerzo y tokens sin medición consolidada.
- Falta revisión humana del cambio. Sin integración, despliegue ni aceptación de historias.

## Preparación de la repetición integral

Desde una exportación limpia de la revisión que incluye este cambio, ejecutar `node scripts/editor-aislado.mjs --integral`. La imagen local de T13 aporta las dependencias. Se exige coincidencia del lock, solo bucle local y ejecución de npm sin red. El [ejecutor](../../../scripts/editor-aislado.mjs) detiene la secuencia al fallar compilación, Vitest con cobertura o Playwright. Conservar la salida de consola antes de cerrar la terminal. No incluye auditoría en línea.

Las [10 pruebas del ejecutor](../../../tests/unit/aislamiento.test.jsx) pasaron en el host. ESLint y Secretlint no reportaron hallazgos en los dos archivos de JavaScript modificados. Esta evidencia parcial no acredita la ejecución completa del contenedor. El producto y el lock se mantienen respecto de 2376a88.

## Resultado consolidado del 1 de enero de 2027

Revisión probada `3d82f87`. El operador ejecutó el modo integral sobre la exportación limpia con la imagen local de T13. Se toma únicamente el bloque posterior a `--integral` del registro compartido. Se superan los pendientes de compilación, cobertura, pruebas y auditoría. No se repitió la instalación en el host.

| Control | Evidencia | Resultado |
|---|---|---|
| TypeScript y Vite | tsc --noEmit y compilación de producción en 8.16 s | Correcto |
| Vitest | 9 archivos, 102 de 102 en 10.17 s | Correcto |
| Cobertura de producto | 95.21 % de líneas y 89.91 % de ramas frente a mínimos de 80 % y 75 % | Correcto |
| Motor src/simulation | 100 % de líneas, ramas, funciones e instrucciones medidas | Correcto |
| Playwright en Edge | 6 regresiones y 4 pruebas del sprint, 10 de 10 en 1.3 min | Correcto |
| Dependencias | npm audit --audit-level=high en la exportación, fuera del contenedor | 0 vulnerabilidades notificadas |

Las pruebas 7 a 10 verificaron los criterios AC-3 y AC-4 con restablecimiento del canal, AC-5 con eventos simultáneos, AC-6 a dos velocidades y el caso de solo envío con pausa y reanudación. Las 112 pruebas incluyen las del ejecutor. No se suman las pruebas previas de T13. Sin fallos funcionales observados en esta corrida.

[T15 completada y ambas historias aceptadas](../03-backlog/sprint2_cierre.md). Pendiente la revisión técnica para integrar. La aprobación para integrar y la autorización de despliegue son independientes. La ejecución aislada no identifica el origen del tráfico observado antes.

## Regresión final de HU-06 · 2 de enero de 2027

El registro del operador confirma que la ejecución integral sobre la copia limpia de `e4f19ee` terminó correctamente. Se tomó la última ejecución del registro, posterior al error de entrada en PowerShell. Esta evidencia sustituye el conteo anterior para la revisión de integración.

| Comprobación | Resultado |
|---|---|
| TypeScript y Vite | Compilación correcta, Vite en 3.79 s |
| Vitest | 105 de 105 en 9 archivos, 9.42 s |
| Cobertura | 95.31 % de líneas y 89.97 % de ramas |
| Playwright en Edge | 10 de 10 en 1.1 min |
| Total | 115 de 115 |

Las tres pruebas adicionales de componentes cubren la aceleración con y sin pausa y el descarte de espera parcial al reiniciar o avanzar manualmente. Edge repitió las diez regresiones existentes, incluida la reproducción a dos velocidades. Pendiente de decisión humana para integrar.
