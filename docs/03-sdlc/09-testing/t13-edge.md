# T13 · Pruebas de navegador en contenedor

El 1 de enero de 2027 el usuario ejecutó `node scripts/editor-aislado.mjs --preparar` desde el proyecto. El registro compartido confirma la construcción local de fallback-edge-base:local y fallback-editor:local. El [ejecutor](../../../scripts/editor-aislado.mjs) exige red aislada en la ejecución de Playwright. El resultado no atribuye la conexión de telemetría anterior a ningún proceso.

Extracto de [pruebas de navegador](../../../tests/editor.spec.mjs) sin rutas personales. La revisión local al registrar la evidencia era 5fb31ce. El registro de consola no contiene el hash de Git.

~~~text
Running 10 tests using 1 worker
✓   1 tests/editor.spec.mjs:23:1 › T02 · editar excepción y entregar borrador sin estado visual (2.5s)
✓   2 tests/editor.spec.mjs:78:1 › T02 · aplicación real, arrastre y vista del modelo (871ms)
✓   3 tests/editor.spec.mjs:102:1 › T03 · corregir ruta incompleta y ciclo ilimitado sin recargar (959ms)
✓   4 tests/editor.spec.mjs:124:1 › T04 · bloqueo inmediato y recuperación sin recargar (1.1s)
✓   5 tests/editor.spec.mjs:162:1 › T07 · lote, tasa cero, datos ausentes y duración equivalente (1.3s)
✓   6 tests/editor.spec.mjs:211:1 › CR-01 y CR-02 · conectar la tarea aislada y distinguir saldos (1.0s)
✓   7 tests/editor.spec.mjs:240:1 › T10 · RF-02-AC-3 y AC-4 con restablecimiento de canal (848ms)
✓   8 tests/editor.spec.mjs:287:1 › T13 · AC-5 separa los hitos simultáneos y evalúa después (933ms)
✓   9 tests/editor.spec.mjs:315:1 › T13 · AC-6 reproduce el historial a 1x y 4x (4.9s)
✓  10 tests/editor.spec.mjs:334:1 › T13 · solo envío, pausa y reanudación (3.7s)
10 passed (20.6s)
~~~
