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

## Revisión del 1 de enero de 2027 · T08-L2

Iván Plata, Product Owner, aceptó funcionalmente HU-01 y HU-04 según la demostración de 1517aed. El cierre quedó condicionado a L2. La revisión bdcbae3 agregó pruebas y dependencias de desarrollo sin cambios en src.

| Criterios | Evidencia de prueba | Resultado |
|---|---|---|
| HU-01 · RF-01-AC-1 y RF-01-AC-2 | [Editor](../../../tests/unit/editor.test.jsx) y [Edge T04](../../../tests/editor.spec.mjs) | Bloqueo y recuperación comprobados |
| HU-04 · RF-02-AC-1 y RF-02-AC-2 | [Editor](../../../tests/unit/editor.test.jsx) y [Edge T07](../../../tests/editor.spec.mjs) | Balance, ausencia de cifras y duración equivalente comprobados |

En copia limpia de bdcbae3 con las versiones anteriores pasaron npm ci --offline --no-audit con caché poblada, npm run build, npm run test:l2 (61/61) y npm run test:editor (5/5). El comando test:l2 aplica los mínimos de 80 % de líneas y 75 % de ramas a todo el código TS y TSX de src. V8 registró 223/240 líneas (92.91 %) y 174/204 ramas (85.29 %), sin sumar Edge.

### Seguridad de la revisión

- npm audit --audit-level=high informó cero vulnerabilidades.
- Secretlint con preset recommend no detectó secretos en código, pruebas, scripts, documentación seleccionada, configuración de raíz y .github. Alcance de archivos actuales, sin historial ni revisión de binarios.
- ESLint con eslint-plugin-security recommended y parser TypeScript sobre src, tests, scripts y configuración de Playwright registró cero errores y tres advertencias. La revisión de verify-amplify.mjs (9 y 10) confirmó lecturas en rutas derivadas del directorio local y su inventario. Editor.tsx (49) consulta iconos con identificadores predefinidos o generados por contador. Ninguna de las tres operaciones recibe rutas o claves arbitrarias del formulario. Sin hallazgos altos o críticos identificados en ese alcance.

Los analizadores se ejecutaron fuera de las dependencias del producto. Pendientes la trazabilidad en la solicitud de integración y la aprobación humana de la revisión final conforme a [L2](controles_l2.md). No se autoriza despliegue.

### PR 25 · Verificación de CR-01 y CR-02

Compilación correcta. Pasaron 62 pruebas de Vitest (92.39 % de líneas y 85.98 % de ramas en src) y 6 de Edge. El [validador](../../../tests/unit/validarFlujo.test.ts) rechazó dos grupos separados incluso con un enlace desactivado. La [regresión en Edge](../../../tests/editor.spec.mjs) verificó bloqueo, reconexión y resultados diferenciados para dos tareas con el mismo nombre. Auditoría de dependencias y Secretlint sin hallazgos en el alcance anterior. ESLint mantuvo las tres advertencias revisadas, sin errores. Pendiente revisión humana del cambio antes de integrar.
