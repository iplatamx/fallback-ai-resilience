# M3-B · Sprint 3 · Revisión de cierre

2 de enero de 2027 · T21 en revisión. Rama `m5-i/t20-supervision`, base local 09ffbf7 con cambios posteriores sin integrar. El [plan](sprint3_planning.md) contempla 10 puntos. Queda pendiente la decisión por historia y el cierre técnico.

| Historia | Criterio | Resultado del ensayo | Revisión humana |
|---|---|---|---|
| HU-17 | RF-09-AC-1 | El agente no activa su propia v2. Se conserva v1. | Aprobado |
| HU-17 | RF-09-AC-2 | El cambio de rol de A no elimina su autoría. | Aprobado |
| HU-17 | RF-09-AC-3 | B solo activa v2 dentro de su ámbito. Se mantiene el vínculo con v1. | Aprobado |
| HU-17 | RF-09-AC-4 | El intento de eliminación sin autorización se registra y conserva el modelo. | Aprobado |
| HU-02 | RF-01-AC-3 | Asignar A a ambas funciones bloquea la preparación. Con B como autorizador se habilita. | Revisión visual confirmada |
| HU-02 | RF-01-AC-4 | El reloj a 4× y el avance manual esperan la decisión. B habilita la reanudación. | Aprobado |

La [matriz](../04-traceability/matriz.md) enlaza las pruebas. El [registro T21](tareas_tecnicas.md) recoge las decisiones. Los perfiles y procesos son sintéticos. La prueba de eliminación solo evalúa la solicitud en memoria.

## Controles L2

- En Windows, `npm run build` compiló y `npm run test:l2` pasó 159 pruebas. Cobertura de líneas 96.36 % y ramas 91.74 % frente a mínimos de 80 % y 75 %.
- `npm audit --audit-level=high` informó cero vulnerabilidades. La búsqueda limitada de patrones de secretos y operaciones sensibles en líneas añadidas de src, tests y scripts desde el padre de aaf99aa no encontró coincidencias. Queda pendiente el análisis completo de código y secretos.

### Ejecución integral en Docker

El 2 de enero de 2027 el Product Owner compartió la salida de `node .\scripts\editor-aislado.mjs --integral` con Docker Engine 29.10.2. TypeScript y Vite compilaron correctamente. Vite advirtió sobre la directiva «use client» de @xyflow/react. El aviso no interrumpió la compilación.

| Prueba | Resultado | Duración |
|---|---|---|
| Vitest, 13 archivos | 159/159 | 6.63 s |
| Playwright en Edge, incluidos T19 y T20 | 12/12 | 26.1 s |
| Total | 171/171 | |

La cobertura global del contenedor coincidió con la local, con 96.36 % de líneas y 91.74 % de ramas. Esta ejecución resuelve la comprobación de Edge que quedó pendiente en Windows. La salida no identifica el commit ni acredita una copia limpia. Antes de integrar, vincular la evidencia a la revisión final, completar los [controles L2](../09-testing/controles_l2.md) y registrar la decisión del Product Owner. Sin autorización de despliegue.

Tiempo de revisión y consumo de tokens por historia sin medición.

## Revisión local de seguridad del 2 de enero

La repetición de npm audit informó cero vulnerabilidades. La búsqueda de patrones de credenciales en 165 archivos de texto de 179 archivos del árbol de trabajo no encontró coincidencias. Se excluyeron archivos con bytes nulos y el historial Git. El análisis sintáctico con TypeScript revisó 37 archivos JavaScript y TypeScript para localizar usos de ejecución dinámica, HTML directo, red, almacenamiento, procesos y temporizadores. Se identificaron llamadas de procesos en dos scripts y temporizadores en dos componentes. La revisión automática bloqueó la instalación de ESLint con reglas de seguridad y Secretlint por una conexión a dc.services.visualstudio.com de contenido desconocido. El análisis especializado queda pendiente.

## Verificación propuesta en el pull request

El [flujo de integración](../../../.github/workflows/ci.yml) mantiene permisos de lectura y separa tres resultados. El trabajo verificar compila, mide cobertura y audita dependencias. El trabajo secretos usa Gitleaks en un contenedor sin red sobre la copia de trabajo de GitHub, sin examinar el historial completo. El trabajo codigo usa Semgrep con reglas de seguridad y OWASP descargadas del registro, métricas desactivadas y resultados locales al ejecutor. Las reglas remotas pueden cambiar entre ejecuciones. Cualquier hallazgo requiere revisión y deja el trabajo correspondiente en error.

Se comprobó la sintaxis Bash de los cuatro bloques nuevos. Falta ejecutar los trabajos en GitHub, registrar la revisión y los resultados y resolver cualquier hallazgo antes de solicitar la integración. Estas comprobaciones no sustituyen las pruebas de Edge en Docker.
