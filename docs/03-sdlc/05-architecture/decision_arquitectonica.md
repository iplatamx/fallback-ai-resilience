# ADR-001 · Arquitectura del simulador FALLBACK

31 de diciembre de 2026 · Aceptado por el Product Owner

## Contexto

Un desarrollador con apoyo de IA debe entregar un piloto estático en Amplify. El [SRS v1.2](../01-requirements/SRS_final.md) coincide con su copia de planificación salvo los enlaces. RNF-03 determina dónde calcular. La simulación opera en el navegador con datos sintéticos y sin conexiones bancarias. La [decisión tecnológica](../S01_A2/stack_decision.md) establece TypeScript y un motor sustituible.

## Alternativas

| Criterio | A · Aplicación modular con motor local en el hilo principal | B · Aplicación modular con motor local en un Web Worker |
|---|---|---|
| Escala | Cada equipo procesa sus escenarios. Una corrida larga puede congelar el editor. | El cálculo usa otro hilo y permite interactuar con el editor. Copiar escenarios grandes consume memoria. |
| Mantenimiento | El adaptador llama directamente al motor. Depuración sencilla. | Hay que versionar mensajes y gestionar cancelaciones, errores y respuestas obsoletas. |
| Integridad y repetibilidad | Un motor ordena eventos y confirma ambos lados de cada transferencia. | El Worker mantiene la misma autoridad sobre los saldos y entrega resultados por corrida. |
| Esfuerzo individual | Permite probar el contrato y los cuatro criterios del primer sprint sin coordinar hilos. | Exige además pruebas del canal de mensajes y del ciclo de vida del Worker. |

## Decisión y consecuencias

Se adopta A para el primer incremento. La opción B queda condicionada a las mediciones de rendimiento. Separar presentación, coordinación de escenarios y motor de dominio. Exponer un contrato asíncrono que reciba modelo, versión, semilla, parámetros y eventos ordenados. Devolver saldos, hitos, diagnósticos y el detalle de cada indicador. El motor no consulta el reloj del navegador ni depende de la interfaz.

El editor puede perder respuesta durante una ejecución extensa. Medir la interacción durante el lote de referencia y escenarios crecientes. Si el usuario no puede interrumpir la simulación o editar con fluidez, probar B y comparar los mismos resultados y el uso de memoria antes de migrar. Un motor remoto requeriría revisar RNF-03.

## Aplicación al diseño

- La fábrica crea escenarios independientes para que una falla en el TO-BE no altere la línea base.
- El adaptador permite cambiar de ejecución directa a Worker sin modificar el editor.
- El observador actualiza el tablero tras confirmar cada evento. Solo el motor escribe los saldos.
- La vista lógica mostrará responsabilidades y contratos. La vista de despliegue distinguirá el alojamiento estático en Amplify del cálculo local. El navegador descarga la aplicación por HTTPS. El paso de mensajes a un Worker sería local.

## Comprobaciones propuestas

Repetir la misma corrida y comparar hitos y saldos (RNF-01). Mostrar la fórmula y las entradas de las 20 facturas pendientes (RNF-02). Verificar que la corrida no envía datos fuera del navegador (RNF-03). Comprobar que 100 entradas equivalen a 80 salidas y 20 pendientes, sin duplicados (RNF-04).

Referencias de preparación: [SWEBOK v4, capítulos 2, 3 y 16](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) y [caso de interfaces de Amazon](https://nordicapis.com/the-bezos-api-mandate-amazons-manifesto-for-externalization/). En FALLBACK los contratos explícitos separan módulos dentro del navegador.


## Vistas del MVP

[Componentes y contratos](imagenes/diagrama_componentes.png) · [Despliegue](imagenes/diagrama_despliegue.png) · [Clases](imagenes/diagrama_clases.png)

Las dos primeras vistas usan bloques y flechas de interacción. La tercera usa UML. Las fuentes PlantUML se conservan junto a este documento. El backend de negocio es un conjunto de módulos locales. Amplify distribuye archivos estáticos. Se aprueba IndexedDB para conservar datos en el mismo origen y perfil (RF-01). No se presupone una base remota, una API bancaria ni un servidor de inferencia. El historial local puede alterarse y solo demuestra gobierno simulado.

## Revisión del modelo de dominio

Las decisiones siguientes provienen de cambios de requisitos aprobados antes de la revisión de las clases. El Product Owner aprobó su representación UML y el modelo de 15 clases el 31 de diciembre de 2026.

| Propuesta inicial | Cambio aplicado | Motivo |
|---|---|---|
| Adelantar la prueba de fallas sobre el proceso disponible | [CR-002](../01-requirements/CR-002.md) distingue versiones AS-IS y TO-BE. El escenario de recuperación referencia la versión transformada. | Medir la recuperación con los recursos que realmente conserva el proceso transformado y comparar con su ejecución normal. |
| Tratar el gobierno como una etapa final | [CR-001](../01-requirements/CR-001.md) y CR-002 incorporan decisiones a los eventos a lo largo del ciclo. | Separar ejecución y autorización, registrar rechazos y permitir que el comité revise el cumplimiento de la política de Tecnología. |

### Reglas de lectura y validación

- RF-01. Una versión pertenece a un proceso y conserva sus propias tareas. Una tarea de origen contiene sus rutas. El destino es opcional durante la edición y obligatorio para ejecutar una ruta. Conservar las versiones que tengan corridas referenciadas.
- RF-02, RF-04 y RF-05. Un escenario reúne una o más versiones, una por proceso participante. Cada ejecución tiene sus propias colas y eventos. Los parámetros de cada corrida se congelan para reproducirla. Una comparación requiere dos o más ejecuciones compatibles (RF-08).
- RF-06 y RD-04. La asignación pertenece al escenario. El recurso se comparte entre tareas sin duplicar su capacidad por turno. Se propone diferenciar recursos por tipo y habilidades, sin herencia mientras compartan las mismas reglas de asignación.
- RF-09 y RF-10. Un evento conserva cero o más decisiones. Registrar identidad sintética, rol, instante, resultado y motivo. En pagos, rechazar la autorización del propio ejecutor aunque cambie de rol. Un acuse incierto exige conciliación y autorización antes de reintentar (RD-02).

## Módulos independientes · Revisión del 31 de diciembre de 2026

El Product Owner aprobó separar las recomendaciones y la gestión de gemelos del coordinador. Ambos módulos se ejecutan en el navegador en el MVP. Mantienen contratos propios dentro de la aplicación estática.

### Motor de recomendaciones de IA · RF-03 y RF-09

Recibe las tareas de una versión autorizada, las capacidades disponibles y las restricciones de gobierno. Devuelve por tarea alternativas justificadas, supuestos, excepciones y revisión humana necesaria. Distingue mantener el método actual, digitalizar, aplicar una regla determinista y usar IA. Para comparar dos identificadores completos por igualdad propone una regla simple. Si se pide delegar una autorización humana obligatoria, devuelve el motivo del rechazo. La selección del modelo de IA queda abierta.

### Gestor de gemelos digitales · RF-01, RF-02 y RF-04 a RF-10

Construye una instantánea por escenario con las colas y dependencias operativas, los turnos, habilidades y capacidad de los roles sintéticos. Ambos gemelos comparten un reloj y una secuencia de eventos. El coordinador pasa la instantánea al motor mediante el adaptador y devuelve al gestor los eventos confirmados. Solo el motor calcula los saldos. El gestor conserva versiones, asignaciones e historial en el repositorio local. Si dos procesos comparten un perfil, la suma de sus reservas no puede exceder su capacidad disponible.

### Recorrido de verificación propuesto

1. Conservar el AS-IS y presentar alternativas al analista. La recomendación por sí sola no modifica el proceso.
2. Tras la revisión humana, crear una copia TO-BE con origen y cambios identificables. Validar las rutas y los permisos antes de simular.
3. Para 100 facturas y una hora sin otros límites, comprobar 80 validadas en AS-IS a 80/h y 100 en TO-BE a 120/h. Si varía la carga, advertir que los resultados no son directamente atribuibles al cambio.
4. Ensayar la caída de IA y la recuperación sobre la versión TO-BE con los recursos que conserva. Comparar con su corrida normal y registrar la decisión humana.

## Despliegue aprobado · 31 de diciembre de 2026

El Product Owner aprobó Amplify Hosting, cálculo en navegador e IndexedDB para el MVP. La decisión cubre diseño y persistencia local. La selección del modelo de IA y el despliegue efectivo quedan pendientes. El almacenamiento se limita al perfil y origen del sitio. Para trasladar datos entre dispositivos se requiere exportar e importar. Borrar los datos del sitio puede eliminar los modelos guardados.

Verificación prevista para RF-01-AC-5: guardar un proceso y una variante, cerrar y reabrir el sitio en el mismo perfil y comprobar sus identificadores, el origen de la variante y los cambios. Repetir la comprobación tras exportar e importar en un perfil de prueba.

## Modelo de clases aprobado

- Cada ejecución posee un gemelo operacional y uno de capacidades humanas. Ambos son vistas del estado de la misma ejecución. Comparten reloj y eventos. El primero agrupa las colas y el segundo calcula capacidad a partir de asignaciones, turnos y habilidades. No se duplican los recursos al participar en varios procesos.
- Cada tarea admite cero o más recomendaciones. Registrar la justificación y el estado de revisión permite descartar una alternativa sin perder la explicación. Aplicar una recomendación aprobada crea una variante con referencia a la versión original. La recomendación por sí sola no autoriza el cambio.
- Una corrida de recuperación debe usar una versión TO-BE. La comparación incluye su corrida normal bajo carga equivalente. El AS-IS se conserva como referencia para medir el efecto de la transformación.
