# M1-C · Decisión tecnológica de FALLBACK

**29 de diciembre de 2026 · Alternativa D aprobada**

## Contexto

El piloto de pagos debe funcionar desde una URL pública en AWS Amplify con datos sintéticos. El equipo trabaja en Windows con Node.js 24.22.1. La primera entrega compara la operación actual, la transformación tecnológica y las estrategias de recuperación. No ejecuta pagos ni requiere acceso a bancos.

| Alternativa | Despliegue | Cálculo y evolución | Verificación necesaria |
|---|---|---|---|
| A · TypeScript integral | Aplicación estática | Un solo lenguaje, sin prever el reemplazo del motor | Rendimiento local y separación entre cálculo e interfaz |
| B · TypeScript y Python remoto | Sitio y API independientes | Bibliotecas científicas en servidor | Disponibilidad, latencia, protección de la API y costo |
| C · Pyodide | Sitio con intérprete en navegador | Python sujeto a compatibilidad de paquetes | Descarga inicial, memoria y compatibilidad |
| D · TypeScript con motor sustituible | Sitio estático para el MVP | Interfaz estable y adaptador local. Posible adaptador remoto posterior | Pruebas de contrato y capacidad del navegador |

## Frontend y ejecución elegidos

React y TypeScript para la interfaz. El simulador en TypeScript se ejecutará en el navegador, sin servidor propio durante el hackathon. Se evita una dependencia de red para cada cálculo y se mantiene el supuesto del [modelo financiero](../../02-entrepreneurship/2.10-viabilidad.md). A cambio, el rendimiento dependerá del dispositivo y habrá que mantener un contrato versionado.

## Contrato propuesto para el motor

La interfaz solicitará una simulación mediante una operación asíncrona. El código de presentación no calculará los resultados ni importará directamente algoritmos del motor. Un adaptador traducirá las solicitudes al motor local. Los datos intercambiados serán serializables en JSON y se validarán antes de ejecutar.

- **Entrada.** Versión del contrato, horizonte y eventos en segundos, tareas, dependencias, volúmenes, turnos, permisos, disponibilidad de sistemas e IA y estrategia de asignación. Los costos son opcionales y deben identificar moneda y unidad.
- **Salida.** Identificador de escenario, versión del motor, supuestos, confirmados, pendientes, casos sin acuse, tiempos de recuperación técnica y operativa, asignaciones y motivos de bloqueo. Si no hay recuperación en el horizonte, indicarlo explícitamente. Si faltan costos, no inferir ahorros.
- **Invariantes.** Distinguir validación, transmisión y confirmación. No duplicar horas entre tareas, reasignar sin permiso ni reenviar operaciones sin conciliar. Preservar la cola al restablecer el servicio.

## Evidencia y condiciones de evolución

Una prueba exploratoria local en Node.js y Python reprodujo los 18 resultados deterministas previstos en ambos lenguajes. Se ejecutó fuera del producto. No mide rendimiento en navegador ni constituye una suite automatizada.

Como primera prueba de contrato, usar el [caso de Tesorería](../../02-entrepreneurship/2.9-evaluacion-critica.md). Con 60 pagos sin enviar y 30 minutos disponibles, esperar 20 minutos permite confirmar 40. El alterno permite 50, o 35 si un operador desvía 15 minutos a conciliación. Los diez casos sin acuse permanecen separados.

Medir tiempos, memoria y respuesta de la interfaz con cargas crecientes. Evaluar un Web Worker si el cálculo bloquea la interacción. Considerar Python únicamente si una medición o una necesidad de optimización lo justifica. Antes de sustituir el motor, ejecutar los mismos escenarios en ambos adaptadores, comparar resultados y controles, y revisar costos y disponibilidad.
