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

### T01 · Contrato comprobado localmente, pendiente de revisión L2

| Elementos de la DoR | Evidencia |
|---|---|
| Identificador, origen y valor | T01, HU-01, RF-01-AC-1 y RF-01-AC-2. Detectar rutas incompletas antes de obtener resultados engañosos. |
| Alcance y dependencias | Primera tarea. Definir el contrato del editor y la conversión al modelo de dominio. Sin predecesoras. |
| Entradas y salidas | Nodos y rutas editables de una validación de facturas. Producir tipos TypeScript, dos ejemplos sintéticos y evidencia de consulta de la guía de Amplify. |
| Reglas y restricciones | El borrador permite una rama incompleta. El modelo ejecutable exige destino existente, condición y ciclos acotados. maxReintentos es un entero no negativo según [OpenAPI 0.3.0](../06-design/openapi.yaml). Mantener tipos independientes de React Flow. Sin pagos reales. |
| Criterios y casos de prueba | A. Validación con salida a fin y excepción que retorna a validación con dos reintentos. B. Mismo flujo sin destino de excepción. El contrato debe representar ambos borradores y excluir la ruta incompleta del tipo ejecutable. T03 comprobará las referencias y ciclos en ejecución. |
| Terminación | Compilación de tipos y ejemplos verificada, referencias a la guía y a los dos criterios registradas. |

### Dependencias por resolver

T02 y T03 ya disponen del contrato de T01 para revisar su preparación. T04 espera el editor y el validador. T05 a T08 conservan las dependencias de la tabla. Revisar la DoR de cada tarea cuando sus entradas estén disponibles. La persistencia ampliada y la selección del modelo de IA quedan fuera de esta demostración.

## Evidencia T01 · 1 de enero de 2027

- [Contrato de flujo](../../../src/models/flujo.ts) y [ejemplos sintéticos](../../../tests/unit/flujo.types.ts). La proyección abarca los campos del primer sprint. No incluye datos de interfaz ni implementa la validación de T03.
- Se consultó la guía de Amplify del Agent Toolkit descrita en [3.1](../3.1-entorno.md). Se conserva el destino estático Gen 3 sin backend remoto ni credenciales en el navegador. Al ejecutar `node scripts/verify-amplify.mjs` coincidieron los 99 archivos y se detectó AWS CLI 2.44.8. La ayuda local avisó que no encontró cat. No se verificó acceso remoto ni se desplegó.
- Node 24.22.1 y TypeScript 5.9.3. Desde la raíz reproducir con `npm ci --ignore-scripts` y `npm run typecheck`. Instalación limpia desde caché y compilación estricta completadas sin errores. npm avisó de una opción de entorno http-proxy desconocida.
- RF-01-AC-1 y RF-01-AC-2. Se esperaba y se observó que ambos borradores son representables y solo el primero satisface la forma completa. Al desactivar en memoria las cuatro directivas de error esperado, se observaron cuatro diagnósticos TS2322. Se rechazaron la forma incompleta, su envío al motor, el flujo completo sin validar y un límite textual.
- Pendientes para T03 y T04 las pruebas funcionales de destinos existentes, límites enteros no negativos, ciclos y bloqueo del botón. Las comprobaciones de tipos no acreditan cobertura funcional ni autorización para integrar.

### T02 · DoR verificada antes de construir

- T02, HU-01, RF-01-AC-1 y RF-01-AC-2. Permitir al analista corregir el recorrido de las facturas antes de simular. Contrato T01 disponible en 9b62d30.
- Entrada de nodos, posiciones, condiciones, destinos y límites. Salida Borrador sin coordenadas ni referencias de React Flow, entregado mediante ValidarFlujo. Conservar las conexiones incompletas al retirar su destino.
- React y TypeScript en el navegador, datos sintéticos en memoria. No simular aprobación. El validador de negocio corresponde a T03 y el bloqueo a T04.
- Aceptar una salida y una excepción con dos reintentos, editar el límite, desconectar y reconectar el destino sin recarga. Terminar al comprobar edición en navegador, entrega a una función de prueba y compilación estricta.

### T02 · Evidencia local y revisión pendiente

[Editor](../../../src/components/Editor.tsx) · [Conversión](../../../src/components/grafo.ts) · [Pruebas](../../../tests/editor.spec.mjs) · [Captura en Edge](../07-ux-ui/editor-t02.png)

- Desde la raíz, usar npm ci, npm run build y npm run test:editor con Microsoft Edge instalado. Para editar, npm run dev. Los cambios del borrador se pierden al recargar.
- Compilación correcta y dos pruebas de navegador aprobadas. RF-01-AC-1 y RF-01-AC-2 quedan parcialmente cubiertos. Se observaron dos reintentos, cambio a tres, destino ausente y reconexión. Al eliminar la tarea, se conservaron las ramas entrantes sin destino. El doble de ValidarFlujo recibió el borrador sin posiciones. La aplicación normal espera el validador de T03.
- La segunda prueba creó una quinta tarea, conectó por arrastre, comprobó el destino en el JSON y verificó ausencia de desbordamiento horizontal a 390 px.
- Vite 8 sustituyó a Vite 7 porque la preparación de dependencias de desarrollo falló con permisos restringidos. Se conserva TypeScript estricto en el producto. Se omite la comprobación interna de declaraciones de bibliotecas mediante skipLibCheck por incompatibilidades de React Flow con exactOptionalPropertyTypes.
- No hay integración, despliegue ni aceptación de la historia. Quedan pendientes los controles L2.

### T03 · DoR verificada antes de construir

- T03, HU-01, RF-01-AC-1 y RF-01-AC-2. Evitar simular ramas incompletas o ciclos sin límite. T01 disponible en 9b62d30 y editor de prueba en c53dc83.
- Entrada Borrador, salida ResultadoValidacion con flujo comprobado o problemas por tarea y ruta. TypeScript local sin dependencias de la interfaz ni llamadas externas.
- Comprobar identidad, condiciones, destinos existentes y límites enteros no negativos. Aceptar la excepción acotada con salida y rechazar la rama sin destino, un ciclo sin límite y un ciclo sin límite coexistente con uno acotado.
- Terminar con pruebas unitarias, compilación estricta del producto y diagnóstico visible en Edge. Los controles de ejecución corresponden a T04.
### T03 · Evidencia local y revisión pendiente

[Validador](../../../src/models/validarFlujo.ts) · [Pruebas unitarias](../../../tests/unit/validarFlujo.test.ts) · [Recorrido del editor](../../../tests/editor.spec.mjs)

- RF-01-AC-1 y RF-01-AC-2. La ruta Corregir con dos reintentos y salida se aceptó. Sin destino se identificó Validar factura, ruta 2. Al reconectar y retirar el límite se detectó el ciclo. Volver a dos reintentos produjo un flujo válido sin recargar.
- Se consideran finales las tareas sin rutas. Cero desactiva la ruta de reintento. Se exige que cada tarea pueda alcanzar un final. Se analiza el grafo sin arcos limitados para detectar ciclos que eludan los contadores. El motor deberá respetar esos límites por caso sin reiniciarlos en cada visita.
- npm run test:t03 pasó 14 pruebas, incluida una cadena de 12 000 etapas y un ciclo sin límite junto a otro limitado. Cobertura V8 exclusiva del validador de 54/54 líneas y 41/41 ramas. npm run test:editor pasó tres pruebas en Edge. npm run build completó la comprobación TypeScript y la construcción.
- La comprobación corresponde a las rutas de un borrador tipado. No valida archivos externos ni certifica la autorización de pagos. T04 debe impedir el inicio de una simulación inválida. Integración y despliegue pendientes de controles L2.

### T04 · DoR verificada antes de construir

- HU-01, RF-01-AC-1 y RF-01-AC-2. Evitar iniciar una corrida a partir de rutas incompletas o resultados de validación obsoletos. T02 y T03 disponibles en c53dc83 y 170a3ec.
- Entrada Borrador actual del editor. Salida FlujoEjecutable solo tras validar. Debe mostrarse el motivo con tarea y ruta cuando se bloquea. Datos sintéticos en memoria. El cálculo queda para T05.
- Comprobar flujo inicial, retirar destino, corregirlo, retirar límite, restaurarlo y rechazar un intento de inicio inválido incluso al omitir la barrera visual. Terminar con pruebas en Edge sin recarga, pruebas unitarias y compilación.

### T04 · Hito de revisión humana de HU-01

[Captura del bloqueo](../07-ux-ui/bloqueo-t04.png) · [Control previo](../../../src/models/prepararSimulacion.ts) · [Prueba unitaria](../../../tests/unit/prepararSimulacion.test.ts) · [Recorrido en Edge](../../../tests/editor.spec.mjs)

- RF-01-AC-1. Al preparar el ejemplo de cuatro tareas con la excepción limitada a dos reintentos, se confirmó la preparación sin efectuar cálculos. La entrega vuelve a validar el borrador actual.
- RF-01-AC-2. En Validar factura, quitar el destino de la ruta 2 bloqueó el botón y señaló la rama. Seleccionar Corregir datos lo habilitó. Quitar el límite bloqueó el ciclo y restablecer dos reintentos permitió preparar otra vez sin recargar. Al eliminar la tarea se volvió a bloquear. El intento directo con borrador incompleto no llamó al receptor.
- npm test -- --coverage --coverage.include=src/models/*.ts pasó 15 pruebas. V8 midió 57/57 líneas y 43/43 ramas en modelos. npm run test:editor pasó cuatro recorridos en Edge. npm run build terminó correctamente.
- Revisión de impedimentos. Sin bloqueo técnico identificado para diseñar T05. Pendientes la cobertura global y los análisis de seguridad L2 antes de integrar. El motor deberá conectarse al control previo. Repetir la prueba con el motor real en T07.

### Revisión funcional T04 aprobada · 1 de enero de 2027

El Product Owner confirmó en la versión b01add9 la representación gráfica, la configuración de actividades, la claridad del mensaje ante una ruta sin destino y la recuperación sin recargar. Al restablecer Corregir datos en la ruta 2 se habilitó Preparar simulación y apareció Flujo preparado para las cuatro tareas.

La aceptación cubre el editor y su control previo. El cálculo de saldos sigue pendiente. Este hito no autoriza integrar ni desplegar.

### T05 · Preparación de HU-04

- T05, RF-02-AC-1. Medir el atraso de una etapa manual sin bloqueos. T04 revisada. Entrada mediante el flujo validado, con lote, tasa y horizonte explícitos. Salida con identificador de etapa y cantidades validadas y pendientes.
- Adaptador local asíncrono en TypeScript, sin reloj real ni servicios externos. Con saldo inicial cero, las validadas más las pendientes deben igualar las entradas. No procesar más facturas de las recibidas.
- Pruebas a una hora con 100 facturas. A 80 por hora esperar 80 validadas y 20 pendientes. A 120 esperar 100 y 0. Con tasa explícita cero esperar 0 y 100. La tasa ausente se trata en T06.
- Terminar con compilación, pruebas del adaptador y comparación con los resultados manuales. La conexión al editor corresponde a T07.
### T05 · Motor local de una etapa, comprobado en la rama de trabajo

[Adaptador](../../../src/simulation/etapa.ts) · [Pruebas](../../../tests/unit/etapa.test.ts) · HU-04 · RF-02-AC-1

El lote llega completo al inicio. Para la tarea manual del flujo validado, las salidas son el mínimo entre el lote y la parte entera de la tasa por hora multiplicada por los minutos y dividida entre 60. Se cuentan solo facturas completas. Saldo inicial cero, sin llegadas posteriores ni bloqueos.

| Facturas | Tasa por hora | Minutos | Salidas y pendientes esperadas | Observadas |
|---:|---:|---:|---|---|
| 100 | 80 | 60 | 80 y 20 | 80 y 20 |
| 100 | 120 | 60 | 100 y 0 | 100 y 0 |
| 100 | 0 | 60 | 0 y 100 | 0 y 100 |
| 100 | 81 | 30 | 40 y 60 | 40 y 60 |

npm run build pasó. Con npm test -- --coverage --coverage.include=src/simulation/etapa.ts pasaron 37 pruebas, incluidas 22 de T05. V8 registró 23/23 líneas y 22/22 ramas del adaptador. Comprobación adicional local de 4235 combinaciones con tasas 0, 1, 17, 60, 80, 120 y 500, lotes 0, 1, 40, 100 y 500 y cortes enteros de 0 a 120 minutos. Todas conservaron el saldo y coincidieron con la fórmula.

Sin tasa se devuelve la referencia sin saldo estimado. La duración equivalente se atenderá en T06. La conexión al editor se reserva para T07. Pendientes revisión L2 e integración.

### T06 · DoR verificada antes de construir

- HU-04, RF-02-AC-2. Evitar confundir ausencia de datos con capacidad nula. Adaptador T05 disponible en 341dd0b.
- Entrada de una etapa manual validada con tasa opcional y duración opcional en minutos por factura. Usar la tasa explícita, incluso cero. Si falta, calcular con duración positiva. Sin ambas, devolver la etapa y el motivo sin saldos. Trabajar localmente, sin alterar el flujo.
- Casos a 60 minutos con 100 facturas. Con 0.75 minutos por factura se esperan 80 procesadas y 20 pendientes. Con tasa explícita cero se esperan 0 y 100. Ante datos faltantes identificar la etapa y omitir cifras. Pruebas unitarias y compilación para terminar. Presentación en el editor reservada a T07.
### T06 · Evidencia local de HU-04, RF-02-AC-2

[Motor](../../../src/simulation/etapa.ts) · [Pruebas](../../../tests/unit/etapa.test.ts)

Se interpreta minutos como duración por factura en una etapa manual secuencial. Se prioriza la tasa explícita, incluso cero. En su ausencia, dividir el corte entre la duración y contar solo unidades completas hasta agotar el lote. La tasa equivalente se comunica como referencia sin usarla redondeada para calcular.

| Entrada para 100 facturas en 60 minutos | Resultado manual y observado |
|---|---|
| Sin tasa, 0.75 minutos por factura | 80 validadas y 20 pendientes |
| Sin tasa, 7 minutos por factura | 8 validadas y 92 pendientes |
| Tasa cero y 0.75 minutos por factura | 0 validadas y 100 pendientes |
| Sin tasa ni duración | validar, faltaTasa, sin cifras de saldo |
| Sin tasa y duración cero | validar, duracionCero, sin cifras de saldo |

npm test -- --coverage --coverage.include=src/simulation/etapa.ts pasó 50 pruebas, 13 nuevas. Cobertura V8 solo de etapa.ts, 33/33 líneas y 31/31 ramas. npm run build pasó. T07 deberá presentar la etapa y el motivo en lenguaje natural sin convertir saldos ausentes en cero. Integración y despliegue pendientes de controles L2.

### T07 · DoR verificada antes de construir

- HU-04, RF-02-AC-1 y RF-02-AC-2, RNF-04. Verificar capacidad y detectar datos faltantes desde el editor. Disponibles control T04 y motor T05-T06.
- Entrada de flujo preparado, lote por etapa manual, tasa o duración y corte. Mostrar saldos por etapa y diagnóstico sin cifras ficticias. El usuario define las entradas de cada etapa de manera independiente. No inferir el reparto de facturas entre rutas.
- Solo datos sintéticos locales. A 60 minutos verificar 100 = 80 + 20, capacidad cero, duración equivalente y ausencia de parámetros. Rechazar un saldo inconsistente. Terminar con compilación, pruebas unitarias y recorrido en Edge.

### T07 · Evidencia local

[Simulación en Edge](../07-ux-ui/simulacion-t07.png). A 60 minutos, Validar factura procesó 80 de 100 y dejó 20 pendientes. La tasa cero prevalece sobre la duración. Sin tasa ni duración válida se identifica la etapa sin inventar saldos. El motor rechaza balances inconsistentes.

Pasaron 59 pruebas unitarias y 5 en Edge. Cobertura V8 de etapa.ts y lotes.ts de 43/43 líneas y 48/48 ramas. Compilación correcta. Los lotes son independientes y los parámetros se conservan en memoria durante la sesión del editor. Quedan T08, demostración desde inicio limpio y control L2.

### T08 · [Demostración desde copia limpia](../09-testing/t08-demostracion.md)

Cuatro criterios comprobados. Pendientes la revisión del Product Owner y los controles L2. Sin cambios de código.

### T08 · Revisión funcional y preparación de correcciones L2

El 1 de enero de 2027 Iván Plata, Product Owner, aprobó funcionalmente HU-01 y HU-04 sobre 1517aed con [evidencia](../09-testing/t08-demostracion.md) en 148bf05. Condicionó el cierre a L2. Integración y despliegue siguen sin autorización.

DoR revisada para T08-L2. RF-01 y RF-02, cuatro criterios y entradas de la demostración T08. T07 y demostración disponibles. Reducir riesgo de regresión mediante pruebas de interfaz con datos sintéticos locales. Conservar bloqueo de ruta, recuperación, balance 80/20 y diagnóstico sin estimación. Sin modificar reglas del producto. Medir todo src, exigir líneas ≥80 % y ramas ≥75 %, repetir compilación y pruebas, registrar seguridad y pendientes según los controles L2.

### T08-L2 · DoR de CR-01 y CR-02

RF-01 y RF-02, HU-01 y HU-04. Revisión de 8a7a9dc reproducida en Edge. T08 disponible. Evitar validar fragmentos aislados y atribuir saldos a otra tarea. Con datos sintéticos, bloquear componentes separados, permitir una tarea única y reactivar al conectar. Sin inicio explícito, comprobar conectividad sin dirección entre rutas habilitadas y conservar la validación de salida dirigida. Usar el componente mayor como referencia del diagnóstico. Conservar nombres repetidos y distinguirlos con el ID estable en editor, diagnóstico, parámetros y resultados. Esperar 80/20 para validar y sin estimación para su homónima. Terminar con regresiones, compilación, controles L2 y evidencia en la rama del PR 25. Sin integración ni despliegue.

## Sprint 2

[Plan aprobado M3-B](sprint2_planning.md). Responsable propuesto para T09–T14, Iván como desarrollador con apoyo de IA. T15 corresponde a Iván como Product Owner. Las horas incluyen pruebas. Selección aprobada el 1 de enero de 2027. Publicación en el tablero pendiente.

| Tarea | Historia | Horas | Depende de | Resultado verificable |
|---|---|---:|---|---|
| T09 | HU-05 | 2 | HU-04 | Comparador inclusivo de tres hitos con confirmación positiva predeterminada. AC-3 pasa antes, al instante y después del corte. |
| T10 | HU-05 | 2 | T09 | Selector e informe separan cumplimiento y confirmación pendiente. AC-4 y RD-02 impiden reenvío automático. |
| T11 | HU-06 | 3 | HU-04 | Reloj y cola con secuencia estable. AC-5 consume un evento simultáneo y conserva la pausa. |
| T12 | HU-06 | 2 | T11 | Reinicio restaura estado y semilla. AC-6 reproduce tiempos y saldos a dos velocidades. |
| T13 | HU-06 | 2 | T10, T12 | Controles de pausa, paso, aceleración y reinicio conectados al informe. Una confirmación al corte se contabiliza antes del dictamen. |
| T14 | Ambas | 2 | T13 | Ejecutar controles L2 y pruebas de regresión. Adjuntar evidencia de AC-3 a AC-6 con revisión del cambio. |
| T15 | Ambas | 1 | T14 | Demostrar ambos escenarios y registrar aceptación o ajustes por historia. |

### T09 · DoR verificada el 1 de enero de 2027

HU-05, RF-02-AC-3, CU-02. HU-04 integrada en 5b9f478. Distinguir cumplimiento por envío, confirmación positiva o conciliación sin confundir un envío con un pago confirmado. Motor local determinista en TypeScript, sin reloj externo, operaciones bancarias ni interfaz. Entrada de una operación sintética con minutos enteros no negativos desde un origen común, corte inclusivo e hito opcional. Devolver hito aplicado, corte, cumplimiento y estado de los tres tiempos. Conservar el dato posterior distinguiéndolo de un registro ausente. Sin selección aplicar confirmación positiva. Las entradas inválidas se rechazan. Verificar el caso del plan 14:55, 15:00 y 15:10 con corte 15:00, igualdad, ausencia y minuto cero. Terminar con compilación, pruebas y cobertura L2. T10 presentará el dictamen y verificará RD-02.

### T09 · Verificación local

El [motor](../../../src/simulation/corte.ts) y sus [12 pruebas](../../../tests/unit/corte.test.ts) usan minutos desde un origen común. Desde las 14:00, envío 55 ≤ 60, confirmación 60 ≤ 60 y conciliación 70 > 60. El criterio predeterminado cumple por confirmación. Con solo envío el dictamen inicial cambia a incumplimiento y la confirmación queda pendiente.

Pasaron compilación, 74 pruebas Vitest y 6 regresiones de Edge del editor anterior. Cobertura global de 92.68 % de líneas y 86.66 % de ramas. Auditoría sin vulnerabilidades y Secretlint sin coincidencias en el alcance de T08. ESLint sin errores, tres advertencias previas y tres nuevas revisadas. Las claves de consulta de tiempos y pruebas proceden de constantes y el hito seleccionado se valida contra la lista cerrada antes de consultar el resultado. Pendientes interfaz, prueba de RD-02 y revisión humana de integración.

### T10 · DoR verificada el 1 de enero de 2027

HU-05, RF-02-AC-3 y AC-4, RD-02. T09 disponible en a7ffc98. El analista debe distinguir el envío oportuno de la confirmación pendiente y evitar duplicidades. En el diálogo del proceso, seleccionar hito y capturar horas del mismo día local para una operación sintética. Mostrar los tres tiempos, el criterio y el cumplimiento al corte. Usar 14:55, 15:00 y 15:10 frente a 15:00. Esperar cumplimiento por envío y confirmación e incumplimiento por conciliación. Con solo envío, verificar ambos criterios y conservar el bloqueo de reenvío aunque vuelva el canal. Sin red, reloj real ni reintentos ejecutables. Terminar con regresión de capacidad, pruebas de dominio y navegador y controles L2.

### T10 — Verificación local del 1 de enero de 2027

El [informe](../../../src/components/CorteBancario.tsx) permite seleccionar envío, confirmación positiva o conciliación. Con corte a las 15:00, los dos primeros hitos del ejemplo cumplen y la conciliación de las 15:10 queda fuera de plazo. «Solo envío» conserva la hora capturada. Si falta confirmación al corte, el [simulador](../07-ux-ui/corte-t10.png) mantiene bloqueado el reenvío automático incluso al restablecer el canal. Solo se evalúan horas locales del mismo día, sin transmisiones reales.

Compilación correcta, 78 pruebas Vitest y 7 de Edge aprobadas. Cobertura global de 93.43 % de líneas y 86.53 % de ramas. Auditoría npm sin vulnerabilidades y Secretlint sin coincidencias en el alcance de T08. ESLint registró cero errores y diez advertencias. Las cuatro nuevas corresponden a consultas por claves de la lista fija de hitos. Pendiente revisión humana de integración.

### T11 — DoR verificada el 1 de enero de 2027

HU-06, RF-02-AC-5. HU-04 completada según el [plan de Sprint 2](sprint2_planning.md). El analista debe poder aislar una decisión y examinar los demás eventos pendientes. Motor local en TypeScript con minutos simulados desde cero, sin temporizadores. Entrada de eventos identificados con instante finito no negativo. Salida de reloj, estado, historial y cola. Orden por instante y después por secuencia de creación. El dictamen espera a que se agoten los eventos del instante de corte. Con A y B a 60 y C a 55, consumir C, pausar y dar un paso debe dejar C y A en historial, B pendiente y el reloj pausado en 60. Verificar cola vacía, estados inválidos y aislamiento entre corridas. Termina con pruebas del motor y regresiones L2. Reinicio y presentación quedan en T12 y T13.

### T11 — Verificación local del 1 de enero de 2027

[Motor](../../../src/simulation/reloj.ts) y [pruebas de RF-02-AC-5](../../../tests/unit/reloj.test.ts). Comprobación manual por secuencia de creación 0, 1, 2 y 3 con minutos 60, 60, 55 y 70. El orden esperado es 2, 0, 1, 3. Tras consumir 2, pausar y avanzar una vez, la prueba confirmó historial 2, 0 y pendientes 1, 3 con pausa en 60. Queda un evento hasta el corte inclusivo. Tras otro paso, solo queda el de 70 y se puede evaluar el corte de 60. T13 conectará esta condición al informe.

Primera ejecución local satisfactoria. Compilación, 84 pruebas Vitest (6 nuevas), 7 regresiones Edge. Cobertura global de líneas 93.93 % y ramas 87.50 %. Auditoría npm sin vulnerabilidades, Secretlint sin coincidencias en el alcance T08. ESLint sin errores, 13 advertencias. Las tres nuevas corresponden a accesos a la cola con cursor entero privado que solo avanza al consumir un evento. Pendientes revisión humana e integración. Sin medición de tokens.

### T12 — DoR verificada el 1 de enero de 2027

HU-06, RF-02-AC-6 y RNF-01. T11 disponible en d8c75e8. El analista necesita repetir una corrida para auditar sus decisiones. Según el [plan](sprint2_planning.md), conservar una instantánea local de eventos, decisiones, saldo inicial y semilla. Reiniciar restaura reloj, cola, saldo y secuencia aleatoria, limpia el historial y permite reproducir a otra velocidad. Los tiempos fijos no reciben variación. Para pruebas sintéticas se admite demora aleatoria explícita en minutos enteros. La velocidad solo modifica la espera de presentación. Con saldo inicial 0, entrada de 100 y salidas de 60 y 20 a los minutos 55, 60 y 60, esperar saldos 100, 40 y 20 a 1x y 4x. Comprobar también reinicio parcial, empates, aislamiento, semilla y entradas inválidas. Termina al verificar igualdad completa y controles L2. Sin interfaz, persistencia ni servicios externos.

### T12 — Verificación local del 1 de enero de 2027

[Motor de reproducción](../../../src/simulation/corrida.ts) y [pruebas de RF-02-AC-6](../../../tests/unit/corrida.test.ts). Semilla 42, decisión autorizar, orden C, A, B. Cálculo manual 0 + 100 = 100, 100 − 60 = 40, 40 − 20 = 20. En ambas ejecuciones coinciden los tres registros completos en minutos 55, 60 y 60. A 1x se adopta un segundo por minuto simulado. Las esperas calculadas fueron 55, 5 y 0 segundos frente a 13.75, 1.25 y 0 a 4x. El reinicio parcial recuperó el saldo de 5 del segundo caso. En otro caso con demora sintética de 0 a 99 minutos, se reprodujeron los minutos 8, 25 y 57.

Primera ejecución satisfactoria. Compilación, 88 pruebas Vitest (4 nuevas), 7 regresiones Edge. Cobertura global de líneas 94.61 % y ramas 88.74 %. Auditoría npm sin vulnerabilidades, Secretlint sin coincidencias en el alcance T08 y ESLint con 13 advertencias previas y cero errores. Sin medición de tokens. La comprobación de velocidad se hizo en el motor. Pendientes controles visuales T13, validación integral T14 y revisión humana.

### T13 — DoR verificada el 1 de enero de 2027

HU-06 y HU-05, RF-02-AC-3 a AC-6, RD-02. T10 y T12 disponibles en 09db57e y 9f37051. El analista necesita inspeccionar el instante de corte sin anticipar resultados y repetir decisiones. Usar las horas locales, criterio y semilla de una operación sintética. Mostrar reloj, pendientes, historial, saldo de operaciones sin confirmación y dictamen. Insertar el corte tras los hitos simultáneos. Pausar, avanzar un evento, reanudar, acelerar y reiniciar sin acumular datos. Envío y confirmación a las 15:00 deben producir dos pasos separados antes del dictamen favorable. Sin confirmación, bloquear reenvío. Repetir a 1x y 4x con igual historial. Termina con pruebas de interfaz, regresiones y controles L2. Sin red bancaria ni persistencia.

### T13 — Implementación local con validación de navegador pendiente

[Controles](../../../src/components/Reproduccion.tsx), [informe](../../../src/components/CorteBancario.tsx) y [pruebas de interfaz](../../../tests/unit/editor.test.jsx). El reloj empieza un minuto antes del primer evento, como mínimo a medianoche. La semilla se conserva y los hitos bancarios fijos no tienen demora aleatoria. Con envío y confirmación a las 15:00 el saldo pendiente pasa de 1 a 0 y el tercer paso emite el dictamen favorable. El historial coincide a 1x y 4x con temporizadores simulados. El reinicio limpia también el estado del canal.

Compilación correcta, 92 pruebas Vitest aprobadas, cobertura global 95.21 % de líneas y 89.91 % de ramas. ESLint sin errores y 13 advertencias previas. Secretlint sin coincidencias y npm audit sin vulnerabilidades. La revisión automática interrumpió las [pruebas de Edge](../../../tests/editor.spec.mjs) tras detectar telemetría externa. Solo se registraron cuatro regresiones previas en esa ejecución. Pendiente verificar la revisión final en navegador, incluida la vista móvil. L2 abierto. Sin integración ni despliegue.

#### T13 — Preparación de la verificación aislada

HU-06, RF-02-AC-5 y AC-6. El bloqueo de telemetría exige separar el navegador de la red externa. Entrada de código y pruebas de T13, motor Docker local e imagen Linux local preparada con Edge, Node y dependencias del lock. Verificar los requisitos al ejecutar. Solo se permite la interfaz de bucle local dentro del contenedor. Sin motor, imagen, coincidencia de dependencias o aislamiento, detener antes de abrir el navegador. Comprobar las ramas de rechazo y conservar T13 abierta hasta ejecutar en navegador.

#### T13 — Resultado parcial de aislamiento, 1 de enero de 2027

El [ejecutor](../../../scripts/editor-aislado.mjs) usa el motor Docker local, una imagen preinstalada sin descarga, montajes de solo lectura y red desactivada. Antes de Playwright comprueba que solo exista el bucle local y que coincida el archivo de dependencias. Es una ruta adicional. El comando habitual de Edge no aplica estos controles.

Con el motor local disponible y una imagen de confianza fallback-edge-base:local con Node 24, Edge estable Linux y caché de npm para Linux en /opt/npm-cache, preparar desde la raíz con el [Dockerfile](../../../scripts/editor.Dockerfile) y su [filtro de contexto](../../../scripts/editor.Dockerfile.dockerignore). Usar solo una base local verificada. No ejecutar el build si falta la base.

~~~powershell
docker build --network=none --pull=false -f scripts/editor.Dockerfile -t fallback-editor:local .
node scripts/editor-aislado.mjs
~~~

El motor local no respondió. La ejecución real se detuvo antes de abrir Edge. La disponibilidad de la imagen, el build y las diez pruebas de navegador quedan sin verificar. Las [pruebas del control](../../../tests/unit/aislamiento.test.jsx) cubren interfaces no admitidas, motor ausente y argumentos del contenedor mediante dobles. Vitest con bloqueo temporal de interfaces de red de Node pasó 95 de 95, con 95.21 % de líneas y 89.91 % de ramas de producto. ESLint sin errores y con 13 advertencias anteriores. Secretlint sin hallazgos en scripts y prueba nueva. L2 sigue abierto.

#### T13 — Preparación de imágenes autorizada

HU-06, RF-02-AC-5 y AC-6. El usuario autorizó las descargas iniciales. La base local ausente impide ejecutar las pruebas aisladas. Preparar Node 24, Edge estable y caché Linux desde el lock. Limitar el contexto a los manifiestos. Permitir red durante el aprovisionamiento de la base, bloquearla en la segunda construcción y en las pruebas. Ante fallo detener la secuencia sin abrir Edge en el host. Verificar órdenes y fallos con dobles y registrar por separado la construcción y prueba reales.

#### T13 — Instalación inicial y verificación

Desde la raíz, ejecutar una vez `node scripts/editor-aislado.mjs --preparar` para construir la [base](../../../scripts/base.Dockerfile) con acceso a los repositorios de Node, Debian, Microsoft y npm. El [filtro](../../../scripts/base.Dockerfile.dockerignore) limita los archivos del proyecto a los manifiestos. Esta secuencia sustituye el paso manual de construcción anterior. La segunda imagen usa la caché de Linux sin red y después se ejecutan las pruebas con red aislada. Para repeticiones usar `node scripts/editor-aislado.mjs`. Se requiere Docker Desktop local en modo Linux con soporte para Dockerfile y BuildKit.

Vitest pasó 98 de 98 con tres comprobaciones nuevas mediante dobles. Secretlint sin hallazgos y ESLint sin mensajes en los dos archivos JS modificados. La consulta inicial de la API de Docker fue denegada en la sesión del agente. Pendientes ambas construcciones y las pruebas reales de Edge.

#### T13 — Validación de navegador completada el 1 de enero de 2027

La [evidencia de Edge](../09-testing/t13-edge.md) resuelve el pendiente de construcción y ejecución anterior. Pasaron las 10 pruebas en 20.6 s, incluidas las tres de T13. El resultado complementa las 98 pruebas de Vitest. Sigue T14, verificación integral sobre copia limpia. La revisión humana de integración sigue pendiente.

### T14 — DoR verificada el 1 de enero de 2027

HU-05 y HU-06, RF-02-AC-3 a AC-6. T13 con evidencia en 2376a88. Validar que el resultado es reproducible sin estado previo y entregar evidencia para revisión humana. Entrada de revisión limpia, manifiestos y escenarios sintéticos del [plan](sprint2_planning.md). Esperar igualdad inclusiva a las 15:00, bloqueo sin confirmación, pausa tras un evento y repetición idéntica a 1x y 4x. Verificar compilación, Vitest, Edge aislado, cobertura, análisis de seguridad y trazabilidad según L2. El acceso del agente al motor Docker está restringido. La ejecución de navegador se verifica con evidencia del operador en la copia limpia. Cualquier control ausente deja T14 abierta. Sin integración ni despliegue.

#### T14 — Ejecutor integral

Se conserva la DoR anterior. Usar la imagen local preparada con T13 y una exportación nueva del código versionado. Sin instalación en el host. Verificar solo bucle local y lock idéntico antes de ejecutar compilación, cobertura y navegador. Detener al primer error, incluido un proceso sin estado de salida. Ensayar secuencia y fallos mediante dobles. La consulta de vulnerabilidades queda fuera del contenedor sin red.

### T14 — Verificación técnica integral de 3d82f87

[Resultados](../09-testing/t14-validacion.md) y [trazabilidad](../04-traceability/matriz.md) actualizados. Pasaron 102 pruebas Vitest y 10 de Edge. Auditoría sin vulnerabilidades notificadas. Pendientes revisión humana y aceptación por historia en T15.

### T15 — Aceptación por historia del Sprint 2

El 1 de enero de 2027, tras la [validación integral de 3d82f87](../09-testing/t14-validacion.md), el Product Owner aceptó HU-05 en su alcance actual. El objetivo es distinguir el cumplimiento bancario del cierre operativo e inspeccionar el historial sin afectar pagos reales. Se usan únicamente datos sintéticos locales.

**HU-05 · Aceptada.** Envío 14:55, confirmación positiva 15:00 y conciliación 15:10. El corte de las 15:00 incluye ese instante. Con el criterio predeterminado la operación cumple, aunque no tiene margen. La conciliación posterior no demuestra por sí sola un incumplimiento de su propio SLA. Se mantienen los tres criterios configurables y el bloqueo de reenvío ante incertidumbre. La prueba de solo envío figura en T14. Las [mejoras](backlog_completo.md#mejoras-posteriores-a-hu-05) se mantienen fuera del sprint.

**HU-06 · Aceptada el 2 de enero de 2027.** Preparar envío y confirmación a las 15:00 con semilla 42. Avanzar una vez y verificar que el envío queda registrado en pausa, con la confirmación y el corte pendientes. Comparar después el historial a 1x y 4x tras reiniciar. Terminar al registrar aceptación o ajustes del Product Owner. Sin autorización de integración ni despliegue.

#### T15 — Demostración técnica HU-06

Prueba puntual de componentes con Vitest, jsdom y temporizadores simulados sobre el producto de 3d82f87. Con semilla 42 y criterio de confirmación positiva se avanzó un evento por paso. A las 15:00 se procesaron sucesivamente envío, confirmación y corte. Tras los dos primeros pasos el dictamen permaneció pendiente. El tercero informó cumplimiento. El cuarto procesó la conciliación de las 15:10. Se verificó la pausa entre pasos, el historial vacío al reiniciar y la igualdad de los cuatro registros al reproducir a 1x y 4x. Una prueba temporal aprobada, separada de las 112 de T14. La decisión se registra al cierre de T15.

#### T15 — Seguimiento de HU-06

Se registraron [cinco mejoras para futuras iteraciones](backlog_completo.md#mejoras-posteriores-a-hu-06). Las variantes y la comparación se vinculan a HU-12 y HU-09. El 2 de enero de 2027 el Product Owner aceptó HU-06 con su alcance actual. T15 completada. Ver [cierre funcional del Sprint 2](sprint2_cierre.md).

### T15 — Revisión previa a integración, corrección del intervalo de HU-06

RF-02-AC-5 y AC-6. El analista debe poder pausar o cambiar velocidad sin repetir tiempo de presentación ya transcurrido. T13 disponible. Caso sintético con envío a las 14:55 y confirmación a las 15:00. Tras dos segundos a 1x, pausar y reanudar a 4x debe consumir solo los tres segundos restantes a velocidad normal, equivalentes a 750 ms. Un reinicio descarta el avance parcial. El paso manual descarta el resto del evento consumido. Validar con temporizadores simulados, sin cambiar el orden, los saldos ni los tiempos de negocio. Repetir controles antes de integrar.

**Resultado del 2 de enero de 2027.** Dos pruebas reprodujeron la espera excesiva al acelerar con y sin pausa. Con la corrección se conserva el tiempo de presentación consumido en unidades de 1x. Otra prueba valida el descarte al reiniciar y avanzar manualmente. Pasaron las 105 pruebas de Vitest, TypeScript y Vite. El producto difiere de la evidencia anterior de Edge. Repetir la validación aislada antes de integrar.

La [validación final](../09-testing/t14-validacion.md) incluyó 10 pruebas de Edge. Se integró en el [PR #26](https://github.com/iplatamx/fallback-ai-resilience/pull/26).

## Sprint 3

Responsable propuesto para T16–T20, desarrollador individual con asistencia de IA. El Product Owner realiza T21. Cada caso corresponde a la [demostración](sprint3_planning.md#demostración).

| Tarea | Origen | Depende de | Horas | Evidencia de término |
|---|---|---|---:|---|
| T16 Automatizar controles de PR | M5-L | PR #26 | 2 | Resultado en GitHub Actions para compilación, pruebas, cobertura y auditoría |
| T17 Evaluar permisos por identidad | HU-17 | HU-01 | 3 | Pruebas RF-09-AC-1, 2 y 4 y rechazo fuera de ámbito |
| T18 Activar versión autorizada | HU-17 | T17 | 2 | RF-09-AC-3 con vínculo anterior y registro de decisión |
| T19 Validar separación de funciones | HU-02 | T17 | 2 | RF-01-AC-3 bloquea el inicio en el editor |
| T20 Detener y reanudar la tarea | HU-02 | T18 y T19 | 3 | RF-01-AC-4 en ejecución y prueba de regresión en pausa |
| T21 Revisar y aceptar | Ambas | T16 a T20 | 2 | Seis resultados, evidencia L2 y decisión humana por historia |

### T16 · Revisión DoR

Identificación, origen, dependencias y salida en la tabla. La rama integrada aporta lockfile y scripts. Evitar retrabajo detectando errores antes de integrar. Entrada por PR a main, Node 24 y permisos de lectura, sin credenciales persistentes ni despliegue. Una compilación fallida, una prueba fallida, menos de 80 % de líneas o 75 % de ramas o una vulnerabilidad alta o crítica deben fallar el control. Una revisión limpia debe pasar. DoR verificada para preparar el flujo. Comprobar la ejecución remota antes de cerrar T16. Edge aislado, análisis estático, secretos y aprobación humana siguen como controles separados.

### T16 · Resultado

Ejecución verificada en [Actions](https://github.com/iplatamx/fallback-ai-resilience/actions/runs/53262133440/job/164943347564) sobre 9e5514e. El responsable del proyecto aprobó el [PR #27](https://github.com/iplatamx/fallback-ai-resilience/pull/27) el 2 de enero de 2027. Integrado en 63cd161.

### T17 · Revisión DoR

Preparada para evaluación en memoria. HU-01 integrada. Aplicar [RF-09 y §4.1](../01-requirements/SRS_final.md) a identidad y rol sintéticos, ámbito, proceso, versión, acción, autoría y autorización específica de Dirección. Devolver permiso y motivo sin cambiar el modelo para prevenir cambios indebidos. Probar las 35 combinaciones, denegar por defecto y fuera de ámbito, bloquear al autor incluso con otro rol y rechazar una delegación para otro recurso o administrador. Termina al verificar estos resultados en Vitest y compilar. T18 aplicará la decisión y registrará los intentos. Sin credenciales reales.

**Evidencia local T17.** El 2 de enero de 2027 pasaron la compilación y 143 pruebas unitarias, incluidas 38 de [permisos](../../../tests/unit/permisos.test.ts) para el [evaluador](../../../src/models/permisos.ts). Cobertura global de líneas 95.47 % y ramas 90.81 %. La integración en el escenario y la aceptación funcional quedan pendientes.

### T18 · Revisión DoR

Preparada sobre T17 (aaf99aa) y HU-01. HU-17, RF-09-AC-1 a 3 y §4.1. Evitar que una modificación sustituya el proceso sin revisión independiente. Entrada de proceso, flujo validado, propuesta, perfil sintético y fecha simulada. Salida de decisión motivada, versión vigente y registro consultable en memoria. Solo una propuesta válida sobre la base vigente puede activarse, por otra identidad habilitada dentro del ámbito. Verificar que el agente, el autor con otro rol y un tercero fuera del proceso no alteren la versión, que la aprobación conserve el vínculo anterior y que repetirla no genere otra versión. Termina la parte de dominio con compilación y pruebas de estas transiciones. Interfaz, filtros de auditoría y persistencia quedan fuera de esta tarea.

**Resultado local T18.** Compilación correcta y 148 pruebas unitarias aprobadas, con 95.80 % de líneas y 91.37 % de ramas globales. Las cinco [pruebas de versiones](../../../tests/unit/versiones.test.ts) verifican el vínculo anterior, los rechazos, la consulta por copia y la repetición de intentos. Si otra propuesta ya sustituyó la base, se exige proponer de nuevo sobre la vigente. El historial vive en memoria. Pendientes la demostración en interfaz y la aceptación humana.

### T19 · Revisión DoR

Preparada sobre HU-01 y T17. HU-02, RF-01-AC-3 y RD-03. Evitar que una persona ejecute y autorice la misma operación del piloto. El editor usa dos identificadores humanos sintéticos por operación con separación de funciones. La tarea Autorizar pago comienza con perfiles distintos. Una asignación incompleta o repetida debe señalar la tarea y bloquear la preparación incluso tras cambiar de selección. Corregir el conflicto debe habilitar de nuevo la simulación si el flujo es válido. Validar también al entregar el flujo al motor. Sin pagos reales ni cambios de permisos de versiones. Termina con pruebas del validador y del editor, compilación y evidencia local. T20 cubre la espera durante la ejecución.

**Resultado local T19.** El 2 de enero de 2027 pasaron TypeScript, Vite y 151 pruebas Vitest. Cobertura global de líneas 95.91 % y ramas 91.60 %. El [caso T19 de Edge](../../../tests/editor.spec.mjs) figura entre las 11 pruebas detectadas por Playwright. Ejecución aislada pendiente por falta de acceso al motor Docker desde la sesión del agente.

### T20 · Revisión DoR

Preparada sobre T18 y T19. HU-02, RF-01-AC-4 y RD-03. Evitar que el agente active su propia propuesta. En una corrida local de supervisión, elegir una tarea manual del flujo validado sin autorización de pago y proponer delegarla a un agente con revisión humana obligatoria. Entrada de tarea, perfil y decisión sintéticos. Salida de estado, versión y bitácora. Al finalizar la propuesta, bloquear reloj y paso manual. Una identidad inhabilitada mantiene la espera, una aprobación habilitada permite continuar y un rechazo humano conserva la versión original y termina el intento. Reiniciar elimina la decisión de esa corrida. Comprobar estos casos, regresión en pausa y compilación. El ensayo no modifica el borrador, la capacidad manual ni las operaciones bancarias. Aceptación y Edge en T21.

**Resultado local T20.** TypeScript y Vite correctos. Pasaron 157 pruebas Vitest, con 96.33 % de líneas y 91.78 % de ramas globales. A 4× el bloqueo se conserva al avanzar el tiempo. Tras 400 ms a 1×, pausar y pasar a 4× quedan 150 ms. Playwright detectó 12 pruebas, aún sin ejecutar en Edge por falta de acceso a Docker.

**Ensayo T21.** En Preparar simulación, abrir Supervisión y avanzar la tarea Validar factura. Intentar aprobar como Agente y como Persona D. Debe conservarse v1 en el minuto 1. Aprobar como Persona B y reanudar hasta el minuto 2 con v2. Reiniciar y rechazar como Persona C para comprobar que v1 sigue vigente. Revisar los intentos antes de reiniciar o cerrar porque el historial es local a la corrida.

### T21 · Primera ejecución integral

El registro aportado para T19 y T20 muestra una compilación correcta, 157 pruebas Vitest aprobadas y 10 de 12 casos de Edge aprobados, incluidos T19 y T20. Los dos casos T13 de reproducción a 4× y pausa a 8× se detuvieron al seleccionar la velocidad. Playwright encontró dos etiquetas por coincidencia parcial. Se exige coincidencia exacta en ambas pruebas y se usa act de Testing Library para los temporizadores. Sin cambios en el producto. La repetición local de Vitest pasó las 157 pruebas sin los avisos de act. Pendientes la repetición aislada de Edge y la aceptación humana.

### T21 · Segunda ejecución integral

El 2 de enero de 2027 el responsable compartió el resultado del contenedor tras el ajuste de 1d5f8b8. Compilación correcta. Vitest completó 157 de 157 pruebas en 13 archivos (6.69 s). Cobertura global de líneas 96.33 % y ramas 91.78 %. Edge completó 12 de 12 casos en 32.6 s. Pasaron T19, T20 y las dos regresiones T13 de velocidad y pausa. Total de 169 pruebas aprobadas. La consola no imprime el hash de la revisión. La aceptación humana de HU-17 y HU-02 sigue pendiente.

### T21 · Revisión visual de RF-01-AC-3

El 2 de enero de 2027 Iván confirmó la revisión visual del caso de separación de funciones de HU-02. Con Persona A en ambos campos, el aviso aparece debajo de «Autoriza el pago» y «Preparar simulación» queda deshabilitado. Al elegir Persona B para autorizar, desaparece el aviso y se habilita la preparación. Se reprodujo el bloqueo al volver a Persona A.

Tras añadir el aviso pasaron la comprobación de TypeScript y las 157 pruebas unitarias. Las 12 pruebas de Edge registradas arriba corresponden a la versión anterior al aviso. Esta revisión se limita a RF-01-AC-3. Queda pendiente la decisión por historia.

### T21 · Aprobación de RF-01-AC-4

El 2 de enero de 2027 Iván aprobó este criterio de HU-02. En el ensayo de Validar factura, el agente propuso v2. El simulador rechazó la autoaprobación y mantuvo v1 en el minuto 1 incluso a 4×, con el avance manual bloqueado. Al aprobar con el perfil simulado Persona B, dueño del proceso, entró en vigor v2. Tras reanudar, el ensayo finalizó en el minuto 2. La bitácora mostró la propuesta y ambas decisiones. La aprobación se limita al criterio.

### T21 · Aprobación de RF-09-AC-1

El 2 de enero de 2027 Iván aprobó RF-09-AC-1 de HU-17. El agente no pudo aprobar su propuesta. La bitácora registró el rechazo, v1 permaneció vigente y v2 quedó pendiente.

### T21 · Aprobación de RF-09-AC-2

El 2 de enero de 2027 Iván aprobó RF-09-AC-2 de HU-17. Persona A propuso v2 como analista. Al intentar aprobarla como dueño del proceso, conservó su identidad de autor y el simulador rechazó la autoaprobación.

### T21 · Aprobación de RF-09-AC-3

El 2 de enero de 2027 Iván aprobó RF-09-AC-3 de HU-17. El simulador rechazó el primer intento de Persona B fuera de su ámbito. Dentro del ámbito autorizado, B activó v2 con vínculo a v1. La bitácora conservó ambos intentos.

### T21 · Aprobación de RF-09-AC-4

El 2 de enero de 2027 el Product Owner aprobó RF-09-AC-4 de HU-17. La solicitud del administrador sin autorización específica de Dirección quedó rechazada y registrada. La versión vigente y las propuestas pendientes se conservaron en memoria. El ensayo solo evalúa solicitudes. Véase la [revisión de cierre](sprint3_cierre.md).
