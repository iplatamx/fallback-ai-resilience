# FALLBACK · Especificación de requisitos de software

**M2-A · 3.2–3.4 · Borrador 0.3 · 31 de diciembre de 2026**
Estructura simplificada de IEEE 830-1998. Pendiente de decisión del responsable. Los criterios describen el comportamiento esperado de un producto aún sin implementar.

## 1. Introducción

### 1.1 Propósito

Ayudar a responsables de operaciones, transformación y continuidad a decidir qué tareas cambiar y qué capacidad de respaldo conservar. En el piloto, la decisión consiste en elegir cómo revisar facturas sin comprometer el cumplimiento del corte de pagos a proveedores.

### 1.2 Alcance y exclusiones

El usuario modela un proceso, compara cambios y ensaya contingencias antes de modificar la operación. Puede conservar el proceso actual. El piloto incluye una segunda cola que comparte personal para hacer visible el costo de reasignarlo.

Quedan fuera la conexión con bancos o sistemas productivos, la ejecución de pagos, el entrenamiento de modelos, la evaluación individual de trabajadores y la predicción de pérdida de habilidades. Las capacidades de agentes se simulan mediante parámetros. El producto no necesita un agente real para ejecutar los escenarios.

### 1.3 Definiciones y acrónimos

| Término | Significado en FALLBACK |
|---|---|
| AS-IS | Proceso de referencia, con o sin inteligencia artificial (IA). |
| TO-BE | Variante propuesta del proceso. |
| WHAT-IF | Ensayo de un evento bajo condiciones definidas. |
| ERP | Sistema de planificación de recursos empresariales representado en el flujo. |
| Acuse | Mensaje simulado del banco. Un acuse de recepción por sí solo no confirma el pago. |
| Corte | Instante límite de cumplimiento. El horizonte de simulación puede terminar después del corte. |
| Fallback | Ruta autorizada para continuar total o parcialmente durante una interrupción. |
| Atraso | Casos pendientes cuyo plazo ya venció. Un caso pendiente aún en plazo no forma parte del atraso. |
| RF, RNF, RD, CU, AC | Requisito funcional, requisito no funcional, regla de dominio, caso de uso y criterio de aceptación. |

## 2. Descripción general

### 2.1 Perspectiva del producto

Aplicación web con React y TypeScript, prevista para publicación en AWS Amplify. El [gemelo operativo](../gemelos.md) registra entradas, decisiones, colas y plazos. El gemelo de capacidades humanas devuelve las tareas que cada rol puede realizar y sus horas disponibles. Ambos comparten reloj y eventos sintéticos. La intervención del supervisor queda registrada en el escenario.

### 2.2 Funciones

El [piloto](../procesos.md) recorre recepción, validación, registro en ERP, autorización, generación del lote, transmisión, confirmación y conciliación. Un usuario puede simular el flujo actual, introducir un cambio y ensayar la misma falla en ambas versiones. La comparación separa las facturas validadas de los pagos confirmados y muestra si el atraso se desplaza a otra cola.

### 2.3 Usuarios

| Rol | Decisión | Casos de uso |
|---|---|---|
| Analista de procesos | Cómo representar la operación y medir su capacidad inicial | CU-01, CU-02 |
| Responsable de transformación | Qué alternativa conviene evaluar y conservar | CU-03, CU-08 |
| Supervisor de continuidad | Qué trabajo puede continuar, con qué recursos y hasta cuándo | CU-04 a CU-07 |

Son responsabilidades del simulador. Las autorizaciones del proceso de pagos se modelan por separado. Véase el [diagrama UML](casos_de_uso.svg).

### 2.4 Restricciones y supuestos

El [alcance](proyecto_base.md) respalda los tres pilares. La [clasificación](requisitos.md) conserva el origen y las dudas de cada requisito. Los [ensayos](contraste_entrevistas.md) aportan ejemplos sintéticos. La [entrevista de apertura](transcript_entrevista.md) motivó distinguir tecnologías. La [validación externa](validacion_externa.md) sigue abierta.

Las cifras de prueba son editables y no constituyen metas de negocio. La duración de cada actividad, los turnos, los plazos y los costos pertenecen al escenario. Deben utilizar unidades compatibles y un reloj común. Las decisiones aún abiertas se detallan en la [revisión](revision_SRS.md).

## 3. Requerimientos específicos

### 3.1 Requerimientos funcionales y criterios propuestos

#### RF-01 · Modelar el proceso · CU-01

El editor debe permitir configurar por proceso los siete controles de la sección 3.3 y mostrar los valores aplicados en cada simulación. Debe permitir crear o editar una plantilla, conectar tareas y decisiones, mover o retirar nodos y asignar roles, competencias, sistemas, tiempos, costos, plazos y rutas alternativas. Debe señalar nodos desconectados, decisiones sin salida y ciclos sin límite.

- **RF-01-AC-1** Dado que existe una ruta completa con una excepción y un límite de reintentos, cuando el analista valida el flujo, entonces el editor permite simularlo.
- **RF-01-AC-2** Dado que una rama carece de destino, cuando se intenta ejecutar el flujo, entonces el editor identifica la rama y bloquea la ejecución.

- **RF-01-AC-3** Dado que el piloto separa ejecución y autorización, cuando se asigna el mismo perfil individual a ambas funciones en una operación, entonces el editor señala el conflicto e impide ejecutar esa configuración.
- **RF-01-AC-4** Dado que una tarea exige supervisión humana, cuando el agente termina su propuesta, entonces la tarea queda pendiente de revisión y no avanza sin la decisión humana requerida.

#### RF-02 · Simular la operación actual · CU-02

El simulador debe calcular entradas, cierres correctos, horas utilizadas y pendientes por etapa al corte y al final. Antes de ejecutar, el analista podrá elegir el hito de cumplimiento por proceso. El informe mostrará el hito, el corte y los tres tiempos registrados, indicando los eventos pendientes. Debe admitir una línea base sin IA e identificar tasas faltantes.

- **RF-02-AC-1** Dado que llegan 100 facturas juntas a una etapa sin IA con capacidad de 80 por hora, cuando transcurre una hora sin bloqueos, entonces hay 80 validadas y 20 pendientes.
- **RF-02-AC-2** Dado que falta la tasa de validación y no hay duración equivalente, cuando se inicia el cálculo, entonces se identifica la tarea y se omite su estimación.

- **RF-02-AC-3** Dado que el envío ocurre a las 14:55, la confirmación positiva a las 15:00 y la conciliación a las 15:10, cuando se evalúa el corte de las 15:00, entonces se cumple por envío y por confirmación, y se incumple por conciliación. Sin selección explícita en el piloto, se aplica confirmación positiva.
- **RF-02-AC-4** Dado que solo hay envío al corte, cuando se selecciona envío, entonces el informe muestra envío puntual y confirmación pendiente. Con el criterio inicial, el caso no cumple al corte. En ambos casos RD-02 impide el reenvío automático.

#### RF-03 · Proponer alternativas por tarea · CU-03

El sistema debe analizar esperas, repetición, excepciones y retrabajo. Debe explicar cuándo usar captura digital, reglas exactas, asistencia de IA o agentes acotados, qué revisa la persona y qué datos faltan. El usuario elige la variante.

- **RF-03-AC-1** Dado que una tarea solo compara dos identificadores completos por igualdad, cuando se generan alternativas, entonces se ofrece una regla determinista y se permite mantener el método actual.
- **RF-03-AC-2** Dado que se propone un agente para recopilar evidencias, cuando se consulta su alcance, entonces se indica la revisión humana y se excluyen autorización y transmisión de fondos.

#### RF-04 · Simular perturbaciones · CU-04

El usuario debe poder definir picos, interrupciones de sistemas o de IA, su inicio y duración. El sistema debe mostrar etapas activas y bloqueadas para la referencia y sus variantes.

- **RF-04-AC-1** Dado que una etapa procesa 80 facturas por hora, cuando recibe 150 al inicio de una hora sin otras restricciones, entonces cierra 80 y deja 70 pendientes.
- **RF-04-AC-2** Dado que hay 100 facturas y capacidad asistida de 120 por hora, cuando la IA falla durante toda la primera hora y el respaldo autorizado procesa 50 por hora, entonces se validan 50 y quedan 50 pendientes.

#### RF-05 · Ensayar la contingencia · CU-05

El supervisor debe poder suspender tareas, elegir respaldo manual o híbrido y reasignar perfiles disponibles. El sistema debe explicar los rechazos y mostrar el efecto en ambas colas.

- **RF-05-AC-1** Dado que hay 12 urgentes y 30 ordinarios con capacidad de 8 y 30 por hora, cuando se traslada un perfil habilitado que aporta 4 urgentes a cambio de 6 ordinarios, entonces al cabo de una hora quedan 0 urgentes y 6 ordinarios.
- **RF-05-AC-2** Dado que se repite el caso anterior sin habilitación para urgentes, cuando se solicita el traslado, entonces se rechaza por competencia faltante y quedan 4 urgentes y 0 ordinarios tras una hora.

- **RF-05-AC-3** Dado que falla el canal principal y el único alternativo carece de autorización, cuando se activa la contingencia, entonces se suspenden los envíos, se identifica el motivo y continúan las tareas independientes viables.
- **RF-05-AC-4** Dado que un pago tiene resultado incierto, cuando se restablece el canal sin conciliación y autorización de reintento, entonces el pago queda apartado y no se genera otra transmisión.
- **RF-05-AC-5** Dado que dos tareas habilitadas de igual criticidad compiten por el mismo recurso, cuando una vence antes, entonces se atiende primero la de vencimiento más próximo.

#### RF-06 · Explorar pérdida de práctica · CU-06

Al calcular el respaldo, el supervisor debe poder variar los minutos manuales por caso y rol respecto de una referencia manual. Debe registrar el período sin práctica y separar la variación de velocidad de una reducción de personal habilitado.

- **RF-06-AC-1** Dado que se dispone de 915 minutos-persona agrupados para 120 excepciones sin otros bloqueos, cuando la duración pasa de 6 a 9 minutos por caso, entonces los pendientes pasan de 0 a 19.
- **RF-06-AC-2** Dado que la duración sigue en 6 minutos con la misma carga y capacidad, cuando solo cambia el tiempo sin práctica, entonces siguen quedando 0 pendientes.

#### RF-07 · Medir la recuperación · CU-07

El sistema debe registrar el retorno del servicio y, por separado, el primer instante posterior o simultáneo en que se elimina el atraso del episodio. Debe conservar la cola al restablecerse la tecnología.

- **RF-07-AC-1** Dado que el servicio vuelve a las 11:00 con 20 vencidos y no hay nuevos vencimientos, cuando se resuelve el último a las 11:40, entonces se muestran ambos hitos y 40 minutos entre ellos.
- **RF-07-AC-2** Dado que el horizonte termina con 3 vencidos tras el restablecimiento, cuando se consulta el informe, entonces se muestran los 3 casos y la recuperación operativa pendiente sin inventar una hora de cierre.

#### RF-08 · Comparar resultados · CU-08

El sistema debe comparar productividad, rentabilidad, riesgo y reversibilidad con iguales entradas, turnos, evento y horizonte. Para comparar cumplimiento, debe usar el mismo hito y corte en ambas variantes o indicar que los resultados no son comparables. Debe identificar diferencias de configuración y separar costo de preparación, supervisión y retrasos.

- **RF-08-AC-1** Dado que dos escenarios comparables cuestan 200 y 180 unidades monetarias y cierran correctamente 100 y 90 pagos, cuando se calcula el costo por cierre, entonces ambos muestran 2 unidades por pago.
- **RF-08-AC-2** Dado que una variante no tiene cierres y carece de costos de preparación, cuando se compara, entonces el costo unitario figura como no calculable, se omite el beneficio neto y se muestran los pendientes.

#### Indicadores de comparación

| Dimensión | Cálculo e interpretación |
|---|---|
| Productividad | Cierres correctos por intervalo y etapa. Mostrar la diferencia con la referencia para el mismo intervalo. |
| Rentabilidad | Costo por cierre = costo total del escenario / cierres correctos. Beneficio neto incremental = beneficio adicional monetizado + costos evitables − costos adicionales, sin duplicar partidas. |
| Riesgo | Casos que incumplieron el corte y casos pendientes al horizonte. Separar vencidos y pendientes aún en plazo. |
| Reversibilidad | Tiempo desde la falla hasta activar el respaldo y capacidad manual o híbrida en casos por hora. Si no se activa, informar esa condición. |

### 3.2 Requerimientos no funcionales

| ID | Categoría | Condición verificable |
|---|---|---|
| RNF-01 | Reproducibilidad | Con los mismos eventos, prioridades, parámetros y orden de ejecución, dos corridas deben producir los mismos saldos e hitos. |
| RNF-02 | Explicabilidad | Cada indicador debe exponer fórmula, unidad y entradas. Distinguir supuestos, cálculos y observaciones. Una cifra faltante no se convierte en cero. |
| RNF-03 | Privacidad y aislamiento | Ejecutar el cálculo en el navegador con roles sintéticos. Ninguna simulación debe enviar instrucciones a bancos ni requerir datos personales. |
| RNF-04 | Integridad | Para cada cola y evento, saldo final = saldo inicial + entradas − salidas. Impedir saldos negativos y cierres duplicados. Un traslado se registra en ambas colas. |

### 3.3 Reglas de dominio

#### Controles configurables por proceso

El modelador conserva la configuración de cada escenario. Los valores iniciales del piloto se aplican también durante las contingencias.

| Control | Parámetro y comportamiento inicial | Referencia |
|---|---|---|
| Autorizaciones | Definir roles incompatibles. Quien ejecuta un pago no puede autorizarlo. | RD-03 |
| Reintentos | Definir condiciones para reanudar. Ante incertidumbre exigir conciliación y autorización antes de retransmitir. | RD-02 |
| Canales alternativos | Elegir únicamente entre canales previamente autorizados y disponibles. | RD-03 |
| Prioridades | Considerar criticidad y proximidad al vencimiento. A igual criticidad se atiende primero el vencimiento más próximo. | RF-05 |
| Reasignación | Evaluar disponibilidad, conocimientos, habilidades y permisos antes de trasladar capacidad. | RD-04 |
| Supervisión humana | Configurar puntos de revisión, rol y decisión requerida por tarea. La autorización de pagos sigue siendo humana en el piloto. | RF-01, RF-03 |
| Suspensión | Detener las tareas sin ruta viable y autorizada. Si ninguna puede continuar, suspender el proceso. Mostrar el motivo. | RF-05, RD-03 |

#### Reglas del piloto

| ID | Regla del piloto | Aplicación |
|---|---|---|
| RD-01 | Cada proceso define su hito de cumplimiento. El piloto ofrece envío, confirmación bancaria positiva (predeterminada) o conciliación completada. Se cumple si el hito ocurrió antes del corte o exactamente al corte. Un evento posterior no corrige el incumplimiento histórico. Registrar los tres eventos por separado. Cumplir el plazo de envío no acredita el pago. | RF-02, RF-07, RF-08 |
| RD-02 | Un envío con resultado incierto, incluido un acuse ausente, queda apartado hasta conciliar y autorizar el reintento. El retorno del canal no autoriza el reenvío. | RF-01, RF-05 |
| RD-03 | Sin canal autorizado se suspende la transmisión. Pueden continuar tareas con insumos disponibles. Separar ejecución y revisión de la autorización humana. Solo se admiten alternativas previamente autorizadas y viables. | RF-01, RF-03, RF-04, RF-05 |
| RD-04 | Asignar perfiles disponibles con conocimientos, habilidades y permisos para la tarea dentro de su turno y contabilizar cada minuto una sola vez entre procesos. | RF-02, RF-05, RF-06 |
| RD-05 | Sin costos suficientes se omite rentabilidad. Sin cierres no se divide. Las horas liberadas solo se monetizan como ahorro si se acredita gasto evitable. | RF-08 |
