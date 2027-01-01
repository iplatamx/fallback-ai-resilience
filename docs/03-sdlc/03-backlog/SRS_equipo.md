# FALLBACK · Especificación de requisitos de software

**M2-A · 3.2–3.4 · Línea base v1.2 · 31 de diciembre de 2026**
Estructura simplificada de IEEE 830-1998. E6 acordada en la [CR-002](../01-requirements/CR-002.md). Los 54 criterios fueron aprobados el 31 de diciembre de 2026. La [CR-001](../01-requirements/CR-001.md) sigue vigente. Los criterios describen el comportamiento esperado de un producto aún sin implementar.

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

#### Escenarios configurables

El usuario puede partir de una plantilla, modificar sus valores, combinar eventos y estrategias, guardar variantes y comparar ejecuciones. Cada variante identifica el proceso de referencia, las plantillas utilizadas, los cambios, los controles y los supuestos. Los valores de los ejemplos son datos sintéticos editables.

| Dimensión | Parámetros | Uso en el piloto |
|---|---|---|
| Demanda | Volumen, frecuencia y picos por intervalo | Generar las llegadas por proceso. |
| Tiempo | Horizonte, turnos y plazos | Distinguir el corte del final de la simulación. |
| Recursos humanos | Dotación, disponibilidad, experiencia, habilidades y productividad por rol | Compartir capacidad sin duplicarla. |
| Tecnología | Capacidad, disponibilidad y tiempo de recuperación por sistema | Identificar tareas bloqueadas y duración del bloqueo. |
| Inteligencia artificial | Proporción automatizada, precisión supuesta, tareas dependientes y supervisión | Distinguir casos correctos, errores y revisiones humanas. |
| Pérdida de habilidades | Tiempo sin práctica, tasa manual y capacitación requerida | Comparar referencias manuales sin inferir deterioro automático. |
| Finanzas | Operación, inversión, mantenimiento y pérdidas por interrupción | Comparar costos en la misma moneda y período sin duplicar partidas. |
| Contingencias | Tipo, inicio, duración, alcance, rutas y recursos alternativos | Probar fallas individuales o simultáneas y respuestas autorizadas. |

| Plantilla | Condición o estrategia | Resultado que debe observarse |
|---|---|---|
| ESC-01 | Operación normal | Referencia de cierres, costos y pendientes sin perturbaciones añadidas. |
| ESC-02 | Pico de demanda | Etapas saturadas y cambio en la cola frente a la referencia. |
| ESC-03 | Falla de sistema convencional | Tareas afectadas por ERP o canal de transmisión y tareas independientes disponibles. |
| ESC-04 | Indisponibilidad de IA o agentes | Capacidad restante en las tareas dependientes y carga transferida a revisión. |
| ESC-05 | Retorno a operación humana | Trabajo manual viable y actividades que deben suspenderse si dependen de un sistema obligatorio. |
| ESC-06 | Recuperación híbrida | Reparto entre personas y sistemas disponibles, incluidos los puntos de supervisión. |
| ESC-07 | Pérdida de práctica | Diferencia frente a la referencia manual al variar explícitamente la capacidad por rol. |
| ESC-08 | Fallas simultáneas en procesos con recursos compartidos | Horas asignadas y pendientes por proceso, además del saldo agregado. |

Para ensayar un pico durante una caída de IA, combinar ESC-02 y ESC-04 y guardar dos variantes con ESC-05 y ESC-06 por separado. Conservar las mismas llegadas y la misma interrupción. Si dos estrategias exigen asignaciones incompatibles para la misma tarea e intervalo, solicitar una elección antes de ejecutar. La operación normal se conserva como referencia independiente.

#### Ejecución y conservación de escenarios

El motor avanza de evento en evento. El usuario puede iniciar, pausar, avanzar un evento, acelerar, reanudar y reiniciar. La velocidad afecta solo la reproducción. El historial registra tiempo simulado, secuencia, proceso, caso, intento, decisión y resultado. El usuario puede configurar la semilla de los eventos aleatorios y consultarla en el historial.

En pausa, el supervisor puede modificar una decisión futura dentro de los controles autorizados o crear una variante desde un punto ya alcanzado. La variante conserva el estado de ambas colas, recursos, reloj, eventos pendientes y estado aleatorio del punto elegido. Guarda la referencia al escenario de origen y al evento de separación. Los cambios no alteran el pasado ni la rama original. Para comparar estrategias con la misma demanda se reutilizan las llegadas y fallas externas programadas.

El usuario puede guardar procesos y escenarios entre sesiones en el mismo navegador, perfil y sitio mientras se conserven los datos locales. Puede exportar e importar JSON con versión de formato, modelo, controles, parámetros, semilla y decisiones necesarias para reproducir el escenario. Validar el archivo antes de incorporarlo. Ante una incompatibilidad, explicar el problema y conservar los datos existentes. El almacenamiento local no sincroniza dispositivos.

#### Ciclo de transformación y recuperación

Fijar el AS-IS y generar el TO-BE antes de evaluar la resiliencia de la transformación. Conservar el resultado normal de esa versión TO-BE. Para cada falla, derivar de ella una ejecución sin respaldo y ramas de recuperación humana, tecnológica o híbrida. En cada rama identificar el modelo de origen, el evento y la estrategia. El retorno al trabajo manual conserva la dotación y las capacidades disponibles tras el cambio. No se restaura automáticamente la plantilla original.

Comparar AS-IS normal con TO-BE normal para medir la mejora. Comparar TO-BE normal con TO-BE interrumpido para medir exposición. Comparar la misma interrupción con y sin respaldo para medir recuperación. El AS-IS puede someterse también a una falla equivalente cuando la dependencia existe en ambos modelos. La evaluación final presenta productividad, rentabilidad, riesgo y reversibilidad sin aprobar ni desplegar cambios de forma automática.

### 2.3 Usuarios

| Rol | Decisión | Casos de uso |
|---|---|---|
| Analista de procesos | Cómo representar la operación y medir su capacidad inicial | CU-01, CU-02, CU-09 |
| Responsable de transformación | Qué alternativa conviene evaluar y conservar | CU-03, CU-08, CU-10 |
| Supervisor de continuidad | Qué trabajo puede continuar, con qué recursos y hasta cuándo | CU-04 a CU-07 |

Son responsabilidades del simulador. Las autorizaciones del proceso de pagos se modelan por separado. Véase el [diagrama UML](../01-requirements/casos_de_uso.svg).

### 2.4 Restricciones y supuestos

El [alcance](../01-requirements/proyecto_base.md) respalda los tres pilares. La [clasificación](../01-requirements/requisitos.md) conserva el origen y las dudas de cada requisito. Los [ensayos](../01-requirements/contraste_entrevistas.md) aportan ejemplos sintéticos. La [entrevista de apertura](../01-requirements/transcript_entrevista.md) motivó distinguir tecnologías. La [validación externa](../01-requirements/validacion_externa.md) sigue abierta.

Las cifras de prueba son editables y no constituyen metas de negocio. La duración de cada actividad, los turnos, los plazos y los costos pertenecen al escenario. Deben utilizar unidades compatibles y un reloj común. Las decisiones aún abiertas se detallan en la [revisión](../01-requirements/revision_SRS.md).

## 3. Requerimientos específicos

### 3.1 Requerimientos funcionales y criterios propuestos

#### RF-01 · Modelar el proceso · CU-01

El editor debe permitir configurar por proceso los siete controles de la sección 3.3 y mostrar los valores aplicados en cada simulación. Debe permitir crear o editar una plantilla, conectar tareas y decisiones, mover o retirar nodos y asignar roles, competencias, sistemas, tiempos, costos, plazos y rutas alternativas. Debe señalar nodos desconectados, decisiones sin salida y ciclos sin límite.

- **RF-01-AC-1** Dado que existe una ruta completa con una excepción y un límite de reintentos, cuando el analista valida el flujo, entonces el editor permite simularlo.
- **RF-01-AC-2** Dado que una rama carece de destino, cuando se intenta ejecutar el flujo, entonces el editor identifica la rama y bloquea la ejecución.

- **RF-01-AC-3** Dado que el piloto separa ejecución y autorización, cuando se asigna el mismo perfil individual a ambas funciones en una operación, entonces el editor señala el conflicto e impide ejecutar esa configuración.
- **RF-01-AC-4** Dado que una tarea exige supervisión humana, cuando el agente termina su propuesta, entonces la tarea queda pendiente de revisión y no avanza sin la decisión humana requerida.

- **RF-01-AC-5** Dado que se guardaron un proceso y su variante, cuando se reabre el sitio en el mismo perfil con datos locales intactos, entonces ambos están disponibles con sus controles y parámetros.
- **RF-01-AC-6** Dado que se exportó un escenario, cuando se importa el JSON en un perfil vacío con la misma versión del motor y se reproduce, entonces se obtienen los mismos saldos e hitos.
- **RF-01-AC-7** Dado que existe un modelo guardado, cuando se intenta importar un JSON incompatible, entonces se informa el motivo y se conserva el modelo original.

#### RF-02 · Controlar la simulación · CU-02

El simulador debe calcular entradas, cierres correctos, horas utilizadas y pendientes por etapa al corte y al final. Antes de ejecutar, el analista podrá elegir el hito de cumplimiento por proceso. El informe mostrará el hito, el corte y los tres tiempos registrados, indicando los eventos pendientes. Debe admitir una línea base sin IA e identificar tasas faltantes.

- **RF-02-AC-1** Dado que llegan 100 facturas juntas a una etapa sin IA con capacidad de 80 por hora, cuando transcurre una hora sin bloqueos, entonces hay 80 validadas y 20 pendientes.
- **RF-02-AC-2** Dado que falta la tasa de validación y no hay duración equivalente, cuando se inicia el cálculo, entonces se identifica la tarea y se omite su estimación.

- **RF-02-AC-3** Dado que el envío ocurre a las 14:55, la confirmación positiva a las 15:00 y la conciliación a las 15:10, cuando se evalúa el corte de las 15:00, entonces se cumple por envío y por confirmación, y se incumple por conciliación. Sin selección explícita en el piloto, se aplica confirmación positiva.
- **RF-02-AC-4** Dado que solo hay envío al corte, cuando se selecciona envío, entonces el informe muestra envío puntual y confirmación pendiente. Con el criterio inicial, el caso no cumple al corte. En ambos casos RD-02 impide el reenvío automático.

- **RF-02-AC-5** Dado que la ejecución iniciada está en pausa con dos eventos simultáneos pendientes, cuando se avanza un evento, entonces el historial añade solo el primero según el orden documentado y la ejecución continúa en pausa.
- **RF-02-AC-6** Dado que una corrida tiene semilla fija, cuando se reinicia desde su estado inicial y se reproduce acelerada con las mismas decisiones, entonces coinciden el orden de eventos, los saldos y los tiempos simulados.

**Fijar la línea base.**

- **RF-02-AC-7** Dado que una corrida AS-IS termina, cuando se fija como referencia, entonces quedan asociados el modelo, la demanda, los turnos, el corte, la semilla y los indicadores.
- **RF-02-AC-8** Dado que una referencia está guardada, cuando se edita una variante, entonces los valores originales permanecen intactos.

#### RF-03 · Proponer alternativas por tarea · CU-03

El sistema debe analizar esperas, repetición, excepciones y retrabajo. Debe explicar cuándo usar captura digital, reglas exactas, asistencia de IA o agentes acotados, qué revisa la persona y qué datos faltan. El usuario elige la variante.

- **RF-03-AC-1** Dado que una tarea solo compara dos identificadores completos por igualdad, cuando se generan alternativas, entonces se ofrece una regla determinista y se permite mantener el método actual.
- **RF-03-AC-2** Dado que se propone un agente para recopilar evidencias, cuando se consulta su alcance, entonces se indica la revisión humana y se excluyen autorización y transmisión de fondos.

**Generar el modelo TO-BE.**

- **RF-03-AC-3** Dado que existe una referencia, cuando se aplica una propuesta a una copia, entonces la variante identifica su origen y las tareas modificadas.
- **RF-03-AC-4** Dado que una modificación deja una ruta sin salida, cuando se valida el TO-BE, entonces se señala la ruta y se bloquea la corrida hasta corregirla.

**Redistribuir el trabajo.**

- **RF-03-AC-5** Dado que la revisión se automatiza, cuando se asigna la extracción a un agente, entonces se conservan las excepciones y su revisión humana con capacidad explícita.
- **RF-03-AC-6** Dado que el piloto exige autorización humana, cuando se intenta transferirla al agente, entonces se rechaza el cambio y se explica la regla.

**Simular el TO-BE sin fallas.**

- **RF-03-AC-7** Dado que hay 100 facturas y capacidad de 80 por hora en AS-IS y 120 en TO-BE, cuando se simula una hora sin otros límites, entonces se validan 80 y 100 respectivamente y se conserva la versión TO-BE utilizada.
- **RF-03-AC-8** Dado que la carga de la variante difiere de la referencia, cuando se solicita comparar el efecto del cambio, entonces se indica la diferencia y se evita atribuir el resultado a la transformación.

#### RF-04 · Simular perturbaciones · CU-04

El usuario debe poder definir picos, interrupciones de sistemas o de IA, su inicio y duración. El sistema debe mostrar etapas activas y bloqueadas para la referencia y sus variantes.

- **RF-04-AC-1** Dado que una etapa procesa 80 facturas por hora, cuando recibe 150 al inicio de una hora sin otras restricciones, entonces cierra 80 y deja 70 pendientes.
- **RF-04-AC-2** Dado que hay 100 facturas y capacidad asistida de 120 por hora, cuando la IA falla durante toda la primera hora y el respaldo autorizado procesa 50 por hora, entonces se validan 50 y quedan 50 pendientes.

- **RF-04-AC-3** Dado que están disponibles ESC-01 a ESC-08, cuando el usuario combina ESC-02 con ESC-04 y modifica la duración de la falla, entonces la ejecución refleja el pico y la interrupción durante los intervalos elegidos sin modificar las plantillas.
- **RF-04-AC-4** Dado que se guardó una variante con ESC-07, cuando se abre en la misma sesión tras modificar la copia de trabajo, entonces se recuperan el rol, la tasa manual, la referencia y los eventos guardados.

- **RF-04-AC-5** Dado que una falla deja dos colas pendientes, cuando se crea una variante en ese punto, entonces ambas ramas parten con iguales saldos, recursos y eventos futuros, y la variante identifica su origen.
- **RF-04-AC-6** Dado que la variante está en pausa, cuando el supervisor elige una reasignación permitida y reanuda, entonces el historial registra la decisión y solo la variante aplica el cambio desde ese instante.

#### RF-05 · Ensayar la contingencia · CU-05

El supervisor debe poder suspender tareas, elegir respaldo manual o híbrido y reasignar perfiles disponibles. El sistema debe explicar los rechazos y mostrar el efecto en ambas colas.

- **RF-05-AC-1** Dado que hay 12 urgentes y 30 ordinarios con capacidad de 8 y 30 por hora, cuando se traslada un perfil habilitado que aporta 4 urgentes a cambio de 6 ordinarios, entonces al cabo de una hora quedan 0 urgentes y 6 ordinarios.
- **RF-05-AC-2** Dado que se repite el caso anterior sin habilitación para urgentes, cuando se solicita el traslado, entonces se rechaza por competencia faltante y quedan 4 urgentes y 0 ordinarios tras una hora.

- **RF-05-AC-3** Dado que falla el canal principal y el único alternativo carece de autorización, cuando se activa la contingencia, entonces se suspenden los envíos, se identifica el motivo y continúan las tareas independientes viables.
- **RF-05-AC-4** Dado que un pago tiene resultado incierto, cuando se restablece el canal sin conciliación y autorización de reintento, entonces el pago queda apartado y no se genera otra transmisión.
- **RF-05-AC-5** Dado que dos tareas habilitadas de igual criticidad compiten por el mismo recurso, cuando una vence antes, entonces se atiende primero la de vencimiento más próximo.

- **RF-05-AC-6** Dado que en ESC-08 dos procesos interrumpidos solicitan 45 minutos cada uno del mismo perfil habilitado con 60 minutos disponibles, cuando se asignan 45 al primero, entonces el segundo recibe como máximo 15 y se muestran al menos 30 minutos de demanda sin cubrir en esa cola.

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

- **RF-08-AC-3** Dado que se guardaron dos variantes del mismo pico y caída de IA, una con ESC-05 y otra con ESC-06, cuando se comparan con igual carga, turnos, horizonte y corte, entonces se identifica cada estrategia y se muestran sus cierres, pendientes, costos disponibles y capacidad de reversión.

- **RF-08-AC-4** Dado que hay dos variantes comparables, cuando se abre el tablero, entonces se muestran simultáneamente sus cuatro dimensiones de resultado y se identifican los datos faltantes.
- **RF-08-AC-5** Dado que el tablero muestra un costo unitario, cuando se abre su detalle, entonces se ven la fórmula, la moneda, los costos incluidos, los cierres y el origen de las entradas.

#### RF-09 · Simular permisos y separación de funciones · CU-09

El analista debe poder elegir un perfil sintético, un proceso, una versión y una acción. Antes de cambiar el estado, el simulador debe mostrar si la política del capítulo 4 permite la acción y por qué. Ante denegación conserva la versión anterior y registra el intento. Las credenciales y los roles reales del operador quedan fuera del escenario.

- **RF-09-AC-1** Dado que el agente propone una modificación sobre un proceso autorizado, cuando intenta aprobarla, entonces se rechaza la aprobación y la versión vigente permanece intacta.
- **RF-09-AC-2** Dado que un responsable creó una versión como analista, cuando intenta aprobarla como dueño del proceso con el mismo identificador, entonces se bloquea la autoaprobación incluso tras cambiar de rol.
- **RF-09-AC-3** Dado que una propuesta espera revisión, cuando otro perfil humano habilitado la aprueba dentro de su ámbito, entonces se activa la versión aprobada en el escenario y se conserva el vínculo con la anterior.
- **RF-09-AC-4** Dado que un administrador carece de autorización específica de eliminación, cuando intenta borrar el modelo, entonces se rechaza la solicitud y se conserva el modelo.

#### RF-10 · Auditar decisiones · CU-10

El responsable de transformación debe poder reconstruir para el comité el historial de un proceso y filtrar por versión, perfil y resultado. Las entradas deben distinguir propuestas, aprobaciones, rechazos y eliminaciones. La revisión es de solo lectura.

- **RF-10-AC-1** Dado que un agente propuso un cambio y una persona lo aprobó, cuando se consulta esa versión, entonces aparecen las dos acciones en orden con su fecha simulada, responsables sintéticos, versiones, decisión y motivo.
- **RF-10-AC-2** Dado que se rechazó una autoaprobación, cuando el auditor filtra los rechazos, entonces ve el intento y su regla sin poder editar la evidencia ni el modelo.

**Evaluar la viabilidad integral.**

- **RF-08-AC-6** Dado que el responsable fijó un máximo de 10 vencimientos, cuando una alternativa rentable produce 12, entonces se señala el incumplimiento aunque exista beneficio económico.
- **RF-08-AC-7** Dado que faltan costos o límites requeridos, cuando se evalúa la alternativa, entonces la conclusión queda pendiente y se enumeran los datos faltantes.

**Generar el reporte ejecutivo.**

- **RF-08-AC-8** Dado que existen ejecuciones comparables, cuando se genera el reporte, entonces se identifican las versiones AS-IS y TO-BE, falla, respaldo, resultados, supuestos y motivos de la recomendación.
- **RF-08-AC-9** Dado que la evaluación está incompleta, cuando se genera el reporte, entonces se muestran los límites de evidencia y se omite la recomendación de implementar.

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
| RNF-01 | Reproducibilidad | Con la misma versión del motor, semilla, eventos, decisiones, prioridades, parámetros y orden de ejecución, dos corridas deben producir los mismos saldos e hitos. |
| RNF-02 | Explicabilidad | El tablero presenta primero un resumen ejecutivo. Al consultar el detalle, cada indicador debe exponer fórmula, unidad y entradas. Distinguir supuestos, cálculos y observaciones. Una cifra faltante no se convierte en cero. |
| RNF-03 | Privacidad y aislamiento | Ejecutar el cálculo en el navegador con roles sintéticos. Ninguna simulación debe enviar instrucciones a bancos ni requerir datos personales. |
| RNF-04 | Integridad | Para cada cola y evento, saldo final = saldo inicial + entradas − salidas. Impedir saldos negativos y cierres duplicados. Un traslado se registra en ambas colas. |

#### Orden determinista propuesto para el piloto

Ordenar por instante simulado y, a igual instante, procesar primero los resultados y acuses ya emitidos, luego los cambios de disponibilidad, las llegadas, las decisiones y asignaciones y finalmente la evaluación del corte. Dentro de cada grupo usar una secuencia estable registrada. Un evento generado durante otro nunca lo precede. Evaluar el corte una vez agotados los eventos operativos de ese instante para incluir la confirmación exacta al corte. Mantener un identificador del caso y otro por intento para evitar duplicar cierres. Esta secuencia concreta es una propuesta técnica pendiente de prueba.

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

## 4. Gobierno, seguridad y control de agentes de IA

### 4.1 Política del escenario

La Dirección de Tecnología define y autoriza la política de acceso. Se aplica control de acceso basado en roles (RBAC), mínimo privilegio y denegación por defecto. Los permisos se limitan al proceso asignado. La matriz regula cambios del modelo y no concede facultades para operar pagos.

| Perfil simulado | Consultar | Modelar | Simular | Aprobar | Eliminar |
|---|---|---|---|---|---|
| Dirección de Tecnología | Sí | No | Sí | Sí | Sí |
| Administrador | Sí | Sí | Sí | No | Con autorización específica |
| Dueño del proceso | Sí | Sí | Sí | Sí | No |
| Analista de procesos | Sí | Sí | Sí | No | No |
| Supervisor de continuidad | Sí | No | Sí | No | No |
| Auditor | Sí | No | No | No | No |
| Agente de IA | Sí | Solo proponer | Sí | No | No |

Una modificación crea una propuesta separada de la versión aprobada. Nadie puede aprobar su propio cambio. La comparación se hace por identidad sintética, incluso si una persona desempeña varios roles. La Dirección debe autorizar previamente cada eliminación delegada al administrador. Eliminar un modelo del escenario conserva el registro de la acción.

### 4.2 Límites del agente

El agente puede analizar procesos autorizados, detectar oportunidades, proponer digitalización o automatización, ensayar variantes y generar recomendaciones e informes. No puede aprobar, asignar permisos, borrar información, sustituir la versión vigente por sí mismo ni intervenir en producción. La revisión de un cambio de modelo no sustituye la autorización de pagos de RD-03.

### 4.3 Supervisión y alcance empresarial

El Comité de Gobierno de Tecnología e Inteligencia Artificial reúne a Dirección de Tecnología, Seguridad de la Información, Riesgo Operacional, Auditoría, responsables de procesos y especialistas en IA. Revisa la trazabilidad de cambios y excepciones. Para cada intento se registra proceso, instante simulado, identidad sintética, rol, acción, versión de origen, versión resultante si existe, decisión y motivo.

El MVP reproduce estas reglas con perfiles sintéticos y un historial local. La persona que controla el navegador puede alterar el almacenamiento local. Una implantación empresarial requeriría autenticación, autorización en el servidor para cada operación, gestión de identidades y evidencia de auditoría protegida e independiente del navegador. Esas garantías quedan fuera del MVP.
