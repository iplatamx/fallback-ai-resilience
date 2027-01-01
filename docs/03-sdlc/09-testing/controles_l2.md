# M5-L — Desarrollo supervisado L2

Aprobado el 1 de enero de 2027 para FALLBACK. La automatización está pendiente. Esta política se aplica al desarrollo del producto y es independiente de las decisiones humanas que simula el producto.

El agente puede implementar, probar y corregir dentro de una tarea preparada y autorizada. Si cambia el alcance o falta una decisión de negocio, debe detener esa parte y solicitar revisión. El agente no puede rebajar los umbrales para resolver un fallo.

## Controles por cambio

| Control | Criterio de paso | Evidencia |
|---|---|---|
| Preparación | 100 % de la [DoR](../../../AGENTS.md) antes de programar | Lista revisada por tarea |
| Compilación | 100 % de compilaciones obligatorias exitosas | Resultado de compilación y comprobación de tipos |
| Pruebas | 100 % de pruebas obligatorias exitosas, sin omisiones | Informe de pruebas aplicables |
| Cobertura | Al menos 80 % de líneas y 75 % de ramas | Informe con ambos porcentajes y alcance medido |
| Vulnerabilidades | 0 críticas y 0 altas abiertas | Análisis de código y dependencias |
| Secretos | 0 detectados | Resultado del análisis sin revelar valores |
| Aceptación | 100 % de criterios de la tarea implementados y verificados | Resultado por criterio |
| Trazabilidad | 100 % de tareas del cambio vinculadas a requisito, criterio, prueba y revisión | Enlaces en la solicitud de integración |

## Decisión humana

Un resultado ausente se registra como pendiente. Un fallo o un pendiente impide declarar listo el cambio. Tras corregir, repetir los controles afectados y presentar los resultados sobre la revisión final.

1. Antes de integrar, registrar la aprobación humana con responsable, fecha y revisión evaluada.
2. Antes de desplegar, registrar la autorización humana para la versión y el entorno de destino. Aprobar la integración no autoriza publicar.

El paso a mayor autonomía requiere evidencia histórica y autorización expresa. Para evaluar el proceso, registrar cuando estén disponibles las iteraciones, el tiempo de revisión, los defectos, el retrabajo, la aceptación al primer intento y el consumo de tokens por tarea aceptada. Distinguir los datos ausentes de los valores cero.
