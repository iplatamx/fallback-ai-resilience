# FALLBACK · Business Process Digital Twin & Operational Resilience Simulator

¿Cómo anticipar disrupciones y transformar procesos sin perder continuidad?

El [alcance empresarial aprobado](docs/03-sdlc/01-requirements/proyecto_base.md) guía los requisitos, el diseño y las pruebas de los tres pilares. El MVP permitirá dibujar un proceso con personas y sistemas, con o sin IA. Los gemelos operacional y humano servirán para ensayar aumentos de demanda, caídas y estrategias de recuperación. El sistema propondrá por actividad mejoras de digitalización, automatización convencional, IA o agentes y comparará beneficios y riesgos. Ver [alcance del piloto](docs/03-sdlc/procesos.md) y [fundamento](docs/02-entrepreneurship/2.3-fundamento.md).

## Plan de ejecución v1 · 26 de diciembre de 2026

[Amplify Your Ideas](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas) · Categoría propuesta **Workplace Efficiency** · Meta interna **13 de enero de 2027**.

El plan agrupa el trabajo en cinco fases. Se conservan todas las actividades, plantillas, dependencias y criterios de Emprendimiento y SDLC v1. Al iniciar cada metodología, cotejar esta lista con su fuente y registrar los pasos adicionales. Guardar aquí solo entregables de FALLBACK. Marcar cada tarea al contar con evidencia y enlazarla desde este documento.

## 1. Planeación · 26–27 dic

- [x] [1.1](docs/01-planning/README.md) Confirmar registro y elegibilidad.
- [x] [1.2](docs/01-planning/README.md) Consolidar requisitos y preparar la lista de cumplimiento de AWS.
- [x] [1.3](docs/01-planning/README.md) Confirmar calendario y responsables.
- [x] [1.4](docs/01-planning/README.md) Registrar riesgos, restricciones, presupuesto y alertas de costo.
- [x] [1.5](docs/01-planning/README.md) Definir estructura del repositorio y estrategia de trabajo con agentes de IA.

## 2. Emprendimiento · 27–30 dic

- [x] [2.1](docs/02-entrepreneurship/2.1-perfil.md) Completar Changemaker Index y documentar el perfil emprendedor.
- [x] [2.2](docs/02-entrepreneurship/2.2-equipo.md) Definir equipo, roles y responsabilidades.
- [x] [2.3](docs/02-entrepreneurship/A3_FALLBACK_v4.pdf) Formular el problema, sus causas y las personas afectadas. [Informe](docs/02-entrepreneurship/2.3-investigacion.md) · [Fundamento y validación](docs/02-entrepreneurship/2.3-fundamento.md)
- [x] [2.4](docs/02-entrepreneurship/2.4-mercado-global.md) Consolidar la investigación preliminar de mercado y competencia. [Matriz competitiva y pruebas propuestas](docs/02-entrepreneurship/2.4-matriz-competitiva.md)
- [ ] [2.5](docs/02-entrepreneurship/2.5-entrevistas.md) Aplicar Design Thinking y Jobs to Be Done. Priorizar necesidades con al menos diez usuarios.
- [ ] [2.6](docs/02-entrepreneurship/2.6-experimento.md) Diseñar el experimento, probar el prototipo, documentar cambios y buscar cinco respuestas de intención de compra. Registrar también respuestas negativas.
- [x] [2.7](docs/02-entrepreneurship/2.7-propuesta-de-valor.md) Completar Value Proposition Canvas y redactar la propuesta en una frase. Hipótesis pendiente de validación.
- [x] [2.8](docs/02-entrepreneurship/2.8-modelo-de-negocio.md) Construir el Business Model Canvas. Modelo inicial pendiente de validación comercial.
- [x] [2.9](docs/02-entrepreneurship/2.9-evaluacion-critica.md) Realizar la dinámica ChatGPT y documentar decisiones. Validación con usuarios pendiente en 2.5 y 2.6.
- [x] [2.10](docs/02-entrepreneurship/2.10-viabilidad.md) Estimar costos, ingresos y sostenibilidad financiera. Supuestos pendientes de validación.
- [ ] 2.11 Definir indicadores, línea base y método de medición del impacto.
- [ ] 2.12 Preparar el pitch deck y actualizarlo con la demostración funcional.
- [ ] 2.13 Completar la reflexión individual y las lecciones aprendidas al cierre.

**Resultado esperado.** Alcance del MVP sustentado en evidencia. Continuar la validación durante el desarrollo. Las metas de entrevistas pertenecen al curso.

## 3. SDLC v1 · 29 dic–10 ene

La secuencia definitiva se toma del repositorio de la metodología. Las siguientes agrupaciones facilitan el seguimiento.

- [x] [3.1](docs/03-sdlc/3.1-entorno.md) Preparar el entorno y completar el primer módulo de SDLC v1.
  - [x] Verificar GitHub, Agent Toolkit, conexión MCP y uso inicial de [Amplify Skill](docs/03-sdlc/3.1-entorno.md#prueba-de-integración-del-30-de-diciembre).
  - [x] Registrar la [elección personal del agente](docs/03-sdlc/S01_A2/herramientas_agentes.md#elección-personal) en M1-C.
  - [x] Aprobar [M1-C](docs/03-sdlc/3.1-entorno.md#cotejo-con-sdlc-v1).
  - [x] [M1-R](docs/03-sdlc/3.1-entorno.md#cierre-del-módulo-1) Completar la reflexión y aprobar el cierre del módulo.
- [x] 3.2 Elaborar la especificación de requerimientos (SRS) a partir del [alcance aprobado](docs/03-sdlc/01-requirements/proyecto_base.md).
  - [x] Acordar el problema, la arquitectura inicial y el plazo del [MVP](docs/03-sdlc/01-requirements/proyecto_base.md).
  - [x] Documentar el [ensayo simulado](docs/03-sdlc/01-requirements/transcript_entrevista.md#ensayo-simulado) y sus hipótesis.
  - [x] [Comparar las dos simulaciones](docs/03-sdlc/01-requirements/contraste_entrevistas.md) y preparar preguntas de validación.
  - [x] Cerrar la elicitación inicial con las fuentes separadas en el [registro](docs/03-sdlc/01-requirements/transcript_entrevista.md).
  - [x] Modelar los [casos de uso](docs/03-sdlc/01-requirements/casos_de_uso.md) de los diez RF.
  - [x] Actualizar la línea base mediante [CR-001](docs/03-sdlc/01-requirements/CR-001.md) y registrar el SRS v1.1 (60fd7ba).
  - [x] Resolver la [revisión del SRS](docs/03-sdlc/01-requirements/revision_SRS.md) y aprobar la especificación.
- [ ] En paralelo, [contrastar las hipótesis con participantes reales](docs/03-sdlc/01-requirements/validacion_externa.md). La recopilación continúa sin bloquear el análisis.
- [x] 3.3 Usar como base de modelado la [clasificación de requisitos y reglas](docs/03-sdlc/01-requirements/requisitos.md).
- [x] 3.4 Definir [42 criterios de aceptación originales](docs/03-sdlc/01-requirements/SRS_final.md#31-requerimientos-funcionales-y-criterios-propuestos).
- [x] M2-R · Reflexión individual realizada el 31 de diciembre de 2026.
- [x] Revisar la [CR-002](docs/03-sdlc/01-requirements/CR-002.md) y los 12 criterios adicionales del [SRS v1.2](docs/03-sdlc/01-requirements/SRS_final.md).
- [x] 3.5 Priorizar épicas e historias en el backlog.
  - [x] M3-L · Registrar las [responsabilidades aprobadas](docs/03-sdlc/03-backlog/responsabilidades.md).
  - [x] M3-A.0 · Conservar el [SRS de planificación](docs/03-sdlc/03-backlog/SRS_equipo.md) y documentar la [consolidación individual](docs/03-sdlc/03-backlog/diferencias_SRS.md).
  - [x] M3-A.1 · Preparar el [backlog](docs/03-sdlc/03-backlog/backlog_completo.md) y justificar el [desglose](docs/03-sdlc/03-backlog/ajustes_backlog.md).
  - [x] Aprobar 24 historias y 124 puntos. Preparar las [fichas locales](docs/03-sdlc/03-backlog/issues_github.json).
  - [x] M3-A.2 — Vincular 24 historias al [tablero](https://github.com/users/iplatamx/projects/4) y guardar la [captura](docs/03-sdlc/03-backlog/backlog_screenshot.png).
  - [x] M3-A.3 — Confirmar la [secuencia comparada](docs/03-sdlc/03-backlog/priorizacion_comparada.md).
  - [x] M3-A.4 — Registrar la [reflexión del Product Owner](docs/03-sdlc/03-backlog/reflexion.md) sobre IA y calidad del SRS.
- [x] M3-B — Aprobados el [Sprint 1](docs/03-sdlc/03-backlog/sprint1_planning.md), las [ocho tareas](docs/03-sdlc/03-backlog/tareas_tecnicas.md) registradas en el README del [tablero](https://github.com/users/iplatamx/projects/4) y la [definición de terminado](docs/03-sdlc/03-backlog/definition_of_done.md).
- [x] M3-B · [Cierre funcional del Sprint 2](docs/03-sdlc/03-backlog/sprint2_cierre.md). HU-05 y HU-06 integradas en [PR #26](https://github.com/iplatamx/fallback-ai-resilience/pull/26).
- [ ] M3-B · [Sprint 3](docs/03-sdlc/03-backlog/sprint3_planning.md). Permisos y supervisión humana.
- [ ] 3.6 Trazar requisitos, historias, criterios, código y pruebas.
  - [x] [Matriz inicial](docs/03-sdlc/04-traceability/matriz.md) de requisitos, historias y pruebas previstas. Código y ejecución pendientes.
- [ ] 3.7 Documentar arquitectura, diagramas y decisiones (SAD y ADR). Arquitectura local aprobada en [ADR-001](docs/03-sdlc/05-architecture/decision_arquitectonica.md). [Revisión tecnológica del MVP](docs/03-sdlc/05-architecture/stack_mvp.md) y adaptación M5-I aprobadas el 1 de enero de 2027.
  - [x] M4-A — [Arquitectura y modelo de dominio aprobados](docs/03-sdlc/05-architecture/decision_arquitectonica.md).
  - [x] M4-B — [Contrato de referencia](docs/03-sdlc/06-design/openapi.yaml), [revisión](docs/03-sdlc/06-design/revision_rest.md) y [trazabilidad](docs/03-sdlc/06-design/decisiones_y_trazabilidad.md). [Transformación](docs/03-sdlc/06-design/imagenes/secuencia_flujo1.png) y [recuperación](docs/03-sdlc/06-design/imagenes/secuencia_flujo2.png). 54 criterios vinculados con 12 operaciones. Contrato validado en Swagger Editor y Swagger Parser. Actividad aprobada el 31 de diciembre de 2026.
- [ ] 3.8 Diseñar interfaces, datos y diagramas UML. [Persistencia local](docs/03-sdlc/06-design/persistencia_local.md) aprobada en M5-L. Contrato 0.3.0 validado. Diseño físico pendiente.
- [ ] 3.9 Validar navegación, wireframes y diseño visual.
- [ ] 3.10 Especificar colas, capacidades, dependencias, tiempos y optimización. Separar restauración del proveedor y eliminación del atraso.
- [ ] 3.11 Registrar el uso de Amplify Skill desde la primera construcción según [3.1](docs/03-sdlc/3.1-entorno.md). Implementar [editor visual y recomendaciones automáticas](docs/03-sdlc/procesos.md) sobre los [dos gemelos](docs/03-sdlc/gemelos.md). Probar operación normal, picos, fallas, mejoras y reversión.
- [ ] 3.12 Ejecutar pruebas unitarias, de integración y de extremo a extremo. Contrastar resultados con cálculos manuales.
- [ ] 3.13 Revisar código, seguridad, dependencias y calidad.
- [ ] 3.14 Integrar y desplegar en el nivel gratuito de AWS Amplify.
- [ ] 3.15 Validar con usuarios, corregir defectos, repetir pruebas y liberar el MVP funcional. Fecha objetivo aprobada para el 10 de enero de 2027.
- [ ] 3.16 Documentar instalación, operación, límites y recuperación.

## 4. Entregables AWS · 10–12 ene

- [ ] 4.1 Completar el README en inglés con instrucciones reproducibles.
- [ ] 4.2 Preparar artículo de 500 palabras o más para AWS Builder Center con problema, solución, hallazgo, recurso, aprendizajes, cambios futuros, costo, categoría y enlaces.
- [ ] 4.3 Adaptar el pitch a un video de menos de tres minutos. Mencionar verbalmente el concurso e iniciar la descripción con #AWSAmplifyCompetition.
- [ ] 4.4 Consolidar evidencias de uso de Amplify Skill sin exponer secretos.
- [ ] 4.5 Documentar costos de operación y supuestos.
- [ ] 4.6 Evaluar innovación, ejecución, utilidad y narrativa con ponderación de 25% cada una.
- [ ] 4.7 Corregir hallazgos y comprobar todos los enlaces.

## 5. Entrega y seguimiento · 13 ene–12 feb

- [ ] 5.1 Comprobar acceso público a la demo en Amplify para jueces y evaluación automatizada.
- [ ] 5.2 Verificar repositorio público, código, README y licencia aprobada por OSI.
- [ ] 5.3 Publicar el video y verificar visibilidad pública.
- [ ] 5.4 Publicar el artículo en AWS Builder Center.
- [ ] 5.5 Registrar una categoría, su etiqueta y enlaces a demo, código y video.
- [ ] 5.6 Enviar el proyecto. Reservar el 14 y 15 de enero para contingencias.
- [ ] 5.7 Conservar la confirmación de recepción.
- [ ] 5.8 Monitorear disponibilidad y costos durante la evaluación.
- [ ] 5.9 Si el proyecto llega a la final, aplicar las mejoras permitidas y repetir pruebas.

**Cierre oficial.** 15 de enero de 2027 a las 23:59 PST, equivalente al 16 de enero a la 01:59 en Ciudad de México.
