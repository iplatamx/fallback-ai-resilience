# Sprint 2 · Cierre funcional

El 2 de enero de 2027 el Product Owner confirmó la aceptación de HU-06 y el cierre funcional del sprint. Se aceptaron las dos historias del [plan](sprint2_planning.md), 11 de 11 puntos. El [PR #26](https://github.com/iplatamx/fallback-ai-resilience/pull/26) integró 7946642 en main mediante 45cbdb6 tras la autorización del responsable del proyecto. La revisión final de e4f19ee registró 105 pruebas Vitest y 10 de Edge aprobadas localmente. GitHub mostró cero controles automáticos. Las dos historias quedaron cerradas en el tablero.

| Historia | Puntos | Decisión y evidencia |
|---|---:|---|
| [HU-05](https://github.com/iplatamx/fallback-ai-resilience/issues/3) | 3 | Aceptada el 1 de enero. La confirmación de las 15:00 cumple el corte inclusivo aunque la conciliación llegue a las 15:10. Sin confirmación se bloquea el reenvío automático. |
| [HU-06](https://github.com/iplatamx/fallback-ai-resilience/issues/4) | 8 | Aceptada el 2 de enero. Los eventos simultáneos se inspeccionan por separado en pausa. El dictamen espera a los hitos del corte. Tras reiniciar, el historial coincide a 1x y 4x. |

## Evidencia del incremento

La [validación de T14](../09-testing/t14-validacion.md) sobre `3d82f87` registró 102 pruebas Vitest y 10 de Edge aprobadas. Cobertura de líneas 95.21 % y de ramas 89.91 %. La prueba puntual de componentes de [T15](tareas_tecnicas.md) se registró por separado. La [matriz](../04-traceability/matriz.md) vincula RF-02-AC-3 a AC-6 con ambas historias.

La auditoría de dependencias no notificó vulnerabilidades. Se mantienen 13 advertencias de análisis estático. El aislamiento permitió repetir las pruebas sin acceso externo desde el contenedor. El origen de la conexión de telemetría previa sigue sin determinarse. Para el próximo sprint conviene registrar desde el inicio tiempo real, retrabajo y consumo de tokens. No hay mediciones suficientes para calcular el ahorro del Sprint 2.

## Seguimiento

Las [tres mejoras de HU-05](backlog_completo.md#mejoras-posteriores-a-hu-05) y las [cinco de HU-06](backlog_completo.md#mejoras-posteriores-a-hu-06) quedan fuera de los puntos aceptados. Para integrar se requiere revisar el cambio y registrar la aprobación técnica de la revisión correspondiente. El despliegue requiere una autorización independiente.
