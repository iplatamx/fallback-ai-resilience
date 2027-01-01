# Sprint 1 · Plan técnico

El responsable individual asume el rol de Developer en T01–T08. Como Scrum Master revisa los impedimentos al finalizar T04 y como Product Owner valida la demostración de T08. La IA apoya código, pruebas y revisión. Las horas incluyen comprobación de cada tarea.

| ID | Historia | Horas | Requiere | Trabajo y resultado verificable |
|---|---|---:|---|---|
| T01 | HU-01 | 1 | Inicio | Revisar la guía de Amplify y definir el contrato TypeScript de nodos, rutas y reintentos. Registrar la consulta y dos ejemplos sintéticos. |
| T02 | HU-01 | 3 | T01 | Dibujar un flujo con excepción, destino y límite de reintentos. El editor entrega el modelo al validador. |
| T03 | HU-01 | 2 | T01 | Detectar ramas sin destino y ciclos sin límite. Las pruebas identifican la rama defectuosa y aceptan el ciclo acotado. |
| T04 | HU-01 | 1 | T02, T03 | Bloquear la ejecución inválida. Corregir la rama habilita el botón sin recargar. |
| T05 | HU-04 | 2 | T04 | Implementar el adaptador local del motor. Una hora a 80 facturas por hora deja 80 validadas y 20 pendientes de 100. |
| T06 | HU-04 | 1 | T05 | Omitir la estimación sin tasa ni duración. Mostrar la etapa afectada sin inventar capacidad cero. |
| T07 | HU-04 | 2 | T05, T06 | Conectar el editor al motor y mostrar saldos por etapa. Verificar que entradas más saldo inicial igualen salidas más saldo final. |
| T08 | HU-04 | 2 | T07 | Repetir los cuatro casos desde un inicio limpio, documentar resultados y demostrar el flujo completo al Product Owner. |

La primera jornada cubre T01–T04 y la segunda T05–T08. Cada jornada suma siete horas más una de margen. La reserva no se utiliza para añadir historias.

## Preparación de M5-I · 1 de enero de 2027

[Stack y ejercicio aprobados](../05-architecture/stack_mvp.md). La adaptación conserva el alcance del [sprint](sprint1_planning.md). Los controles [L2](../09-testing/controles_l2.md) y la [DoR](../../../AGENTS.md) aplican antes de integrar y antes de iniciar cada tarea, respectivamente.

### T01 · Lista para iniciar, sin ejecutar

| Elementos de la DoR | Evidencia |
|---|---|
| Identificador, origen y valor | T01, HU-01, RF-01-AC-1 y RF-01-AC-2. Detectar rutas incompletas antes de obtener resultados engañosos. |
| Alcance y dependencias | Primera tarea. Definir el contrato del editor y la conversión al modelo de dominio. Sin predecesoras. |
| Entradas y salidas | Nodos y rutas editables de una validación de facturas. Producir tipos TypeScript, dos ejemplos sintéticos y evidencia de consulta de la guía de Amplify. |
| Reglas y restricciones | El borrador permite una rama incompleta. El modelo ejecutable exige destino existente, condición y ciclos acotados. maxReintentos es un entero no negativo según [OpenAPI 0.3.0](../06-design/openapi.yaml). Mantener tipos independientes de React Flow. Sin pagos reales. |
| Criterios y casos de prueba | A. Validación con salida a fin y excepción que retorna a validación con dos reintentos. B. Mismo flujo sin destino de excepción. El contrato debe representar ambos borradores y excluir la ruta incompleta del tipo ejecutable. T03 comprobará las referencias y ciclos en ejecución. |
| Terminación | Compilación de tipos y ejemplos verificada, referencias a la guía y a los dos criterios registradas. |

### Dependencias por resolver

T02 y T03 esperan T01. T04 espera el editor y el validador. T05 a T08 conservan las dependencias de la tabla. Revisar la DoR de cada tarea cuando sus entradas estén disponibles. La persistencia ampliada y la selección del modelo de IA quedan fuera de esta demostración.
