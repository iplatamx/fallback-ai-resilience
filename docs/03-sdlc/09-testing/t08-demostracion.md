# M5-I · T08 · Demostración del sprint 1

1 de enero de 2027 · Revisión 1517aed · Datos sintéticos · Revisión del Product Owner pendiente.

Se repitieron los [cuatro criterios del sprint](../03-backlog/sprint1_planning.md) con las [pruebas de Edge](../../../tests/editor.spec.mjs). La finalidad es detectar rutas incompletas y medir la carga pendiente antes de transformar el proceso.

| Historia y criterio | Paso y resultado esperado | Observación |
|---|---|---|
| HU-01 RF-01-AC-1 | Abrir el flujo con excepción y reintentos limitados. Debe permitir preparar la simulación. | T04 abrió el diálogo de cuatro tareas. Al restituir destino y límite de dos reintentos se habilitó de nuevo sin recargar. |
| HU-01 RF-01-AC-2 | Quitar el destino de la segunda ruta. Debe identificarla e impedir el cálculo. | T04 señaló Validar factura, ruta 2 y desactivó el botón. [Ver bloqueo](t08-bloqueo.png). |
| HU-04 RF-02-AC-1 | Simular 100 facturas a 80 por hora durante 60 minutos. Se esperan 80 procesadas y 20 pendientes. | T07 mostró [80 y 20](t08-saldo.png). Comprobación manual de capacidad mínima entre 100 y 80 × 60/60, con saldo 100 − 80 = 20. |
| HU-04 RF-02-AC-2 | Quitar tasa y duración. Debe identificar la etapa y omitir saldos. | T07 mostró Sin estimación sin cifras y señaló Recibir factura al combinar una etapa incompleta con otra calculable. |

El recorrido usa lotes independientes por etapa y memoria local. Las rutas se validan sin distribuir automáticamente las facturas.

## Reproducción y controles

En una copia limpia de 1517aed con Node 24.22.1, npm 11.19.1 y Edge, ejecutar desde la raíz.

~~~powershell
npm ci --no-audit
npm run build
npm test -- --coverage "--coverage.include=src/**/*.ts" "--coverage.include=src/**/*.tsx"
npm run test:editor
npm audit --audit-level=high
~~~

La instalación sin conexión falló por falta de zustand en caché. Se completó con caché nueva y red. Pasaron tipos, compilación, 59 pruebas unitarias y 5 de navegador. La auditoría del mismo archivo de bloqueo en el árbol original informó cero vulnerabilidades. El verificador local confirmó los 99 archivos de [Amplify](../3.1-entorno.md). La comprobación de acceso AWS quedó pendiente por un error con cat en Windows. La demostración es local.

**L2 pendiente.** Vitest registró 100/240 líneas y 91/204 ramas en todo src, por debajo del 80 % y 75 % exigidos. Edge se ejecutó por separado. Incorporar cobertura de interfaz y repetir controles. La búsqueda limitada de patrones de claves en src, tests y scripts y llamadas de red en src no encontró coincidencias. Faltan análisis completo de secretos y seguridad del código, trazabilidad de la solicitud de integración y revisión humana de la versión final. Las historias siguen abiertas según la [definición de terminado](../03-backlog/definition_of_done.md).
