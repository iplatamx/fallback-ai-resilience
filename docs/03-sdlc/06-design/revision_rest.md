# Revisión REST · Contrato de referencia

- Un avance repetido podía consumir dos eventos. Se modela como creación de un paso con clave de idempotencia y secuencia esperada. Un estado incompatible devuelve 409.
- Una recomendación podía confundirse con una modificación del proceso. La propuesta se genera por separado. Guardar la variante exige otra operación con origen y cambios.
- Se distinguió denegación de acceso HTTP (403) de una decisión simulada rechazada (201 con registro de rechazo). Así se conserva la evidencia sin conferir permisos reales.

La clave de cada POST se vincula a identidad, operación y contenido. Repetir una solicitud idéntica con la misma clave devuelve el resultado anterior. Cambiar el contenido con esa clave produce 409. Una nueva clave indica otra intención.

| Método y ruta | Efecto de la repetición |
|---|---|
| POST /procesos | Misma clave y contenido, sin duplicar el efecto. |
| GET /procesos/{version} | Lectura sin modificación. El estado puede cambiar entre consultas. |
| DELETE /procesos/{version} | Permanece eliminado. Una segunda consulta puede devolver 404. |
| POST /recomendaciones | Misma clave y contenido, sin duplicar el efecto. |
| POST /escenarios | Misma clave y contenido, sin duplicar el efecto. |
| GET /escenarios/{id} | Lectura sin modificación. El estado puede cambiar entre consultas. |
| POST /ejecuciones | Misma clave y contenido, sin duplicar el efecto. |
| GET /ejecuciones/{id} | Lectura sin modificación. El estado puede cambiar entre consultas. |
| POST /ejecuciones/{id}/pasos | Misma clave y contenido, sin duplicar el efecto. |
| POST /comparaciones | Misma clave y contenido, sin duplicar el efecto. |
| POST /decisiones | Misma clave y contenido, sin duplicar el efecto. |
| GET /registros/{id} | Lectura sin modificación. El estado puede cambiar entre consultas. |

## Comprobación local

Se verificaron la lectura JSON compatible con YAML, las referencias de esquemas, los campos obligatorios, los parámetros de ruta, la unicidad de las 12 operaciones y la correspondencia con los 54 identificadores del SRS. Se añadieron costos, cierres y procedencia de los indicadores para poder contrastar el costo por cierre. La validación formal se documenta al final de esta revisión. No se ha desplegado ni probado un servidor.

## Contraste de secuencias

Se cotejaron 14 llamadas descritas en UML (9 y 5, contando el cuerpo del bucle una vez) y 15 respuestas con los métodos, rutas y códigos de OpenAPI. Cada POST declara cuerpo y parámetro de idempotencia. El cotejo es estático y deja pendiente la validación formal.

## M4-B.4 · Contrato 0.2.0

Se corrigieron tres omisiones. Las alternativas ya tienen identificador, la aplicación asistida exige decisión y propuesta, y la contingencia exige ejecución normal. Los clientes deben declarar fuentePropuesta y modo en los respectivos objetos.

La segunda revisión cotejó 54 filas con 12 operaciones en ambos sentidos, resolvió referencias internas y verificó 16 respuestas de los dos diagramas. Una comprobación local de las ramas oneOf cubrió variantes válidas, referencias omitidas, referencias fuera de contexto y una propuesta IA sobre AS_IS. No valida el documento completo. Quedan pendientes las pruebas de integridad entre registros en la aplicación.

## Validación formal local del 31 de diciembre de 2026

Contrato 0.2.0, OpenAPI 3.0.3, 11 rutas y 12 operaciones. SHA-256 del archivo UTF-8 con saltos LF `82d8e7fd3516865e984d2555d829d25da82d7dc8dc426762cb43551b839d7322`.

- Swagger Parser 12.1.0 completó validate sobre el archivo sin errores.
- Swagger Editor 4.14.8 se ejecutó localmente con peticiones externas bloqueadas. Una copia en memoria sin info.title produjo el error estructural esperado. Al cargar el contrato completo, el editor reconoció el título y las 11 rutas, y la lista de errores quedó vacía. Se observaron dos fallos de carga de red durante la sesión aislada.
- Para repetir la prueba, cargar el contrato en una instalación local del editor, retirar info.title en una copia y restaurar el original. Verificar que el error aparece y desaparece.

El resultado cubre la estructura del contrato. La autorización real, la coincidencia de versiones y la persistencia requieren pruebas funcionales.

## Revisión M5-L · 0.3.0 · 1 de enero de 2027

Cambian los campos obligatorios descritos en [persistencia local](persistencia_local.md). Se conservan las 11 rutas y 12 operaciones. La validación 0.2.0 anterior es histórica.

Swagger Parser aceptó 0.3.0. Swagger Editor 4.14.8 local detectó la ausencia deliberada de info.title en una copia y mostró cero errores para el documento original. Hubo dos avisos de carga de red en el entorno aislado.

Ajv draft-04 comprobó cuatro objetos válidos y nueve omisiones individuales de campos obligatorios en Prioridad, Asignacion, Registro y Escenario. No se validaron formatos de fecha en esa prueba. Se verificó por separado el orden esperado de tres tareas con dos niveles de criticidad. Falta probar el motor y el almacenamiento real.
