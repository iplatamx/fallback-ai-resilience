# FALLBACK · Revisión tecnológica del MVP

1 de enero de 2027 · Selección tecnológica y adaptación M5-I aprobadas por el Product Owner. La aprobación no acredita instalación, implementación ni despliegue.

## Criterios de decisión

Primero descartar opciones que exijan calcular fuera del navegador, comprometan la repetibilidad o impidan publicar un sitio estático. Entre las viables, priorizar las que permiten demostrar los cuatro criterios del [primer sprint](../03-backlog/sprint1_planning.md) con un desarrollador. Desempatar por facilidad de prueba y menor mantenimiento. La comparación es cualitativa, sin estimaciones de ahorro ni mediciones de rendimiento nuevas.

## Decisiones vigentes

La [alternativa D](../S01_A2/stack_decision.md) fija React, TypeScript y motor sustituible. [ADR-001](decision_arquitectonica.md) fija ejecución local inicialmente en el hilo principal, IndexedDB y publicación estática en AWS Amplify. El [contrato 0.3.0](../06-design/openapi.yaml) define intercambios de referencia. Los servicios del MVP se invocan mediante interfaces TypeScript asíncronas. La lógica de cálculo no depende de React, del reloj real, de IndexedDB ni de servicios externos.

| Necesidad | Elección vigente | Alternativa y condición para reconsiderar |
|---|---|---|
| Interfaz y motor | React y TypeScript con adaptador | Python en navegador si una biblioteca indispensable justifica el peso y la complejidad |
| Capacidad e integridad, RNF-01 y RNF-04 | Motor determinista con eventos ordenados | Medir un Web Worker si el lote impide editar o interrumpir. Comparar saldos, tiempos y memoria |
| Aislamiento, RNF-03 | Servicios locales | Una API remota para el cálculo exigiría revisar RNF-03 y ADR-001 |
| Persistencia, RF-01 | IndexedDB por origen y perfil, exportación JSON | Una base central exigiría justificar colaboración, acceso y operación remota. Sin copia exportada, limpiar el sitio puede perder datos |
| Distribución | AWS Amplify Hosting | La publicación requiere autorización L2 y evidencia del uso de Agent Toolkit desde la primera construcción |

## Herramientas seleccionadas y costes de adopción

| Área | Recomendación | Alternativa evaluada y motivo |
|---|---|---|
| Construcción | Node.js 24 del entorno local, npm, archivo de bloqueo y Vite. Ejecutar tsc por separado y publicar únicamente dist | Un servidor de renderizado agrega operación sin una necesidad identificada. Comprobar versiones compatibles en la compilación limpia y en Amplify |
| Editor, HU-01 | React Flow para nodos y enlaces. Convertir a un modelo de dominio independiente | SVG propio da control, pero exige programar interacción y navegación. Verificar teclado, excepciones y reintentos antes de adoptar la biblioteca definitivamente |
| Estado y presentación | Estado local de React, CSS y tablas con fórmulas, unidades y entradas para RNF-02 | Posponer un gestor global y una biblioteca de gráficos hasta demostrar su necesidad |
| Datos | Adaptador de IndexedDB nativo. Validar JSON importado en ejecución antes de escribir | Dexie simplificaría consultas y migraciones. Evaluarlo si crece el número de transacciones complejas |
| Contrato | Swagger Parser para estructura y pruebas de datos válidos e inválidos del adaptador | Postman y curl ejercitan HTTP. Reservarlos para una API publicada. Validar el documento no demuestra la integridad entre registros |
| Pruebas | Vitest con cobertura V8 para reglas y adaptadores. Playwright para interacción y persistencia en navegador real | Un ejecutor unitario por sí solo no prueba la reapertura del sitio. Mantener pocos recorridos de navegador por su tiempo de ejecución |
| Calidad y entrega | TypeScript estricto, ESLint y GitHub Actions. Evaluar CodeQL, Dependabot y detección de secretos según disponibilidad y permisos | Si un análisis no está disponible, documentar alternativa y evidencia antes de integrar. La política L2 no admite controles omitidos |
| Observabilidad | Duración, eventos, versión del motor y errores locales con datos sintéticos | Posponer telemetría remota. El primer incremento requiere diagnóstico local reproducible |
| Recomendaciones, RF-03 | Empezar con reglas explicables y aprobación humana. Mantener separadas las capacidades simuladas de IA y la generación real de recomendaciones | No elegir proveedor de IA durante esta revisión. Revisar calidad, privacidad, coste y autorización antes de integrar inferencia |

La automatización de pruebas y publicación son decisiones separadas. Aplicar [controles L2](../09-testing/controles_l2.md) y [definición de terminado](../03-backlog/definition_of_done.md). La verificación humana de negocio se mantiene. Ningún cambio de herramienta modifica los umbrales.

## M5-I adaptado · secuencia aprobada

1. HU-01. Dibujar una ruta con excepción y reintentos limitados. Verificar que se admite y que una rama sin destino impide ejecutar. Probar que corregirla desbloquea la simulación.
2. HU-04. En una hora con 100 facturas y capacidad 80, obtener 80 validadas y 20 pendientes. Sin tasa ni duración, identificar la tarea y omitir la estimación. No convertir el dato ausente en capacidad cero.
3. Para la siguiente prueba de persistencia, guardar original y variante, reabrir el perfil y reproducir una exportación en un perfil vacío. Conservar versiones, recursos y prioridades según el [diseño local](../06-design/persistencia_local.md). Este paso queda fuera de los cuatro criterios del sprint inicial.

Registrar resultados esperados y observados por separado. La selección del modelo de IA queda abierta. La ejecución y la aceptación funcional se registran por separado en el [plan técnico](../03-backlog/tareas_tecnicas.md).

## Referencias técnicas

[React Flow](https://reactflow.dev/learn/concepts/building-a-flow) · [Vite](https://vite.dev/guide/static-deploy) · [Vitest](https://vitest.dev/guide/coverage) · [Playwright](https://playwright.dev/docs/browsers) · [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction)
