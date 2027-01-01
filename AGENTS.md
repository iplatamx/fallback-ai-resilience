# FALLBACK-AI

Lee PROJECT-PLAN.md y revisa el estado de Git. Identifica la primera actividad pendiente con dependencias satisfechas. Respeta el alcance pedido y conserva cambios ajenos.

- Ejecuta íntegras las actividades de Emprendimiento y SDLC v1. Coteja cada fase con la metodología original antes de iniciarla. Si falta la referencia, señala la dependencia y evita inventar pasos oficiales.
- Omite referencias a la institución educativa en toda documentación pública, incluidos diagramas y PDF. Si hay dudas sobre el contenido, consulta al usuario antes de redactarlo.
- Guarda solo entregables de FALLBACK en este repositorio. Mantén intactos los repositorios de metodologías.
- Usa los identificadores del plan en los entregables. Enlaza evidencia al marcar una actividad. Distingue hipótesis, simulaciones y resultados reales.
- Especificaciones y pseudocódigo van en docs/03-sdlc. Implementación en src, infraestructura en amplify y pruebas en tests. Mantén trazabilidad de requisito a prueba.
- Usa datos sintéticos. Excluye secretos, datos personales, materiales privados y evidencias sin anonimizar. Usa texto blanco dentro de las cajas de diagramas.
- Al iniciar el desarrollo utiliza Amplify Skill con AWS Agent Toolkit y conserva evidencia. Verifica cálculos con casos manuales y ejecuta las pruebas aplicables antes de cerrar cada cambio.
- Al terminar informa resultados, pruebas, pendientes y siguiente actividad. Solicita autorización para enviar la candidatura.

## Definition of Ready (DoR) de FALLBACK

Antes de generar código para una tarea, el agente debe verificar los siguientes elementos en la tarea o sus referencias y registrar el resultado en ella.

- [ ] Identificador único.
- [ ] Requerimiento de origen.
- [ ] Valor de negocio esperado.
- [ ] Descripción funcional y alcance.
- [ ] Dependencias identificadas y bloqueos resueltos.
- [ ] Entradas y salidas.
- [ ] Reglas de negocio.
- [ ] Restricciones técnicas.
- [ ] Criterios de aceptación verificables.
- [ ] Casos de prueba con resultados esperados.
- [ ] Condición de terminación observable.

Si falta información o hay contradicciones, marcar la tarea como bloqueada e indicar el motivo. Consultar los artefactos aprobados y escalar a revisión humana las decisiones pendientes. Repetir la verificación antes de implementar. Si un campo no aplica, justificarlo. La presencia de texto por sí sola no demuestra que la tarea esté lista.

## Desarrollo supervisado L2

Aplicar los [controles de calidad L2](docs/03-sdlc/09-testing/controles_l2.md). Dentro de una tarea autorizada y preparada se permite implementar, probar y corregir. Exigir aprobación humana antes de integrar y autorización humana específica antes de desplegar. No considerar aprobado un control sin evidencia.
