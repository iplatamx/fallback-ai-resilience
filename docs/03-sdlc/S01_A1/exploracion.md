# Prompts y respuestas

M1-B · FALLBACK · Codex en modalidad individual, con consulta de fuentes públicas. Versión exacta del cliente sin verificar. Se distinguieron las referencias generales de las decisiones del piloto.

## Prompt 01

Explica qué es SWEBOK y qué propósito cumple en la práctica profesional.

### Respuesta

SWEBOK reúne el conocimiento aceptado de la ingeniería de software. La guía de IEEE Computer Society lo organiza para que los equipos compartan vocabulario, identifiquen competencias y revisen decisiones a lo largo del ciclo de vida.

En FALLBACK, una decisión como separar un pago enviado de uno confirmado afecta requisitos, diseño, pruebas y operación. La guía ayuda a identificar esas responsabilidades. El equipo sigue siendo responsable de elegir su proceso y validar la regla con Tesorería.

**Contraste.** La [introducción de IEEE](https://www.computer.org/education/bodies-of-knowledge/software-engineering) describe un cuerpo de conocimiento basado en consenso. La regla bancaria es una decisión del piloto. Para mejorar la pregunta, pediría separar expresamente principios generales de reglas del negocio.

## Prompt 02

Resume las 18 áreas de conocimiento de SWEBOK v4.0a en una oración por área.

### Respuesta

1. **Requisitos.** Determina qué necesita el usuario y cómo verificarlo, por ejemplo contar pagos confirmados al corte.
2. **Arquitectura.** Define cómo colaboran los gemelos operacional y humano mediante un reloj compartido.
3. **Diseño.** Especifica estados y transiciones como el paso de enviado a pendiente de conciliación.
4. **Construcción.** Convierte esas reglas en componentes ejecutables y revisables.
5. **Pruebas.** Contrasta el simulador con casos calculados de forma independiente.
6. **Operaciones de ingeniería de software.** Abarca despliegue, supervisión y recuperación de la propia aplicación.
7. **Mantenimiento.** Permite corregir y evolucionar reglas sin alterar inadvertidamente escenarios previos.
8. **Gestión de configuración.** Identifica las versiones del código, los datos y los parámetros de cada ensayo.
9. **Gestión de ingeniería de software.** Coordina alcance, esfuerzo, recursos y riesgos del proyecto.
10. **Proceso de ingeniería de software.** Define y mejora la forma de convertir una necesidad en un incremento comprobado.
11. **Modelos y métodos.** Selecciona representaciones y técnicas para analizar colas, eventos y dependencias.
12. **Calidad.** Establece cómo evaluar atributos como la exactitud y reproducibilidad de los resultados.
13. **Seguridad.** Protege datos y funciones frente a accesos indebidos y alteraciones de escenarios.
14. **Práctica profesional.** Exige comunicar límites y distinguir simulaciones de observaciones reales.
15. **Economía de la ingeniería de software.** Compara costos, beneficios y alternativas de inversión durante la vida del producto.
16. **Fundamentos de computación.** Sustentan la elección de algoritmos y estructuras para ordenar los eventos.
17. **Fundamentos matemáticos.** Permiten razonar sobre tasas, restricciones e incertidumbre.
18. **Fundamentos de ingeniería.** Orientan la experimentación y el análisis de las causas de una desviación.

**Contraste.** El [índice de IEEE](https://www.computer.org/education/bodies-of-knowledge/software-engineering/topics) identifica 18 áreas en la versión 4.0. Los ejemplos son aplicaciones propias. Pediría identificar la edición consultada, pues no se verificaron por separado las correcciones editoriales de 4.0a.

## Prompt 03

Compara en una tabla cascada, desarrollo iterativo y Scrum según flexibilidad, visibilidad del progreso, adaptación a cambios y documentación requerida.

### Respuesta

| Criterio | Cascada | Desarrollo iterativo | Scrum |
|---|---|---|---|
| Flexibilidad | Las fases se planifican de forma secuencial. | Se revisa la solución en ciclos. | Se trabaja en Sprints con un objetivo. |
| Progreso visible | Hitos y entregables por fase. | Resultados que se revisan en cada ciclo. | Incrementos utilizables que cumplen la definición de terminado. |
| Cambios | Reabrir una fase puede implicar retrabajo. | La evidencia orienta la próxima iteración. | Se reordena el Product Backlog y se negocia el alcance sin poner en riesgo el objetivo del Sprint. |
| Documentación | Suele formalizarse por fase según el proyecto. | Se actualiza con cada revisión. | Define artefactos y compromisos, sin imponer una plantilla de especificación. |

**Contraste.** El capítulo 10 de SWEBOK distingue la definición del proceso y los ciclos de vida. La [Guía Scrum](https://scrumguides.org/scrum-guide.html) establece que Scrum usa un enfoque iterativo e incremental. Para evitar confundir un marco de trabajo con un ciclo de vida, preguntaría qué prácticas de Scrum aportan valor al proyecto individual.

En FALLBACK se propone comprobar primero el flujo sin IA y agregar después fallas y recuperación. Conservar la trazabilidad de cada cambio permite revisar el cálculo que sustentó cada decisión.
