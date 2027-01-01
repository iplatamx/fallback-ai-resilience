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

Se verificaron la lectura JSON compatible con YAML, las referencias de esquemas, los campos obligatorios, los parámetros de ruta, la unicidad de las 12 operaciones y la correspondencia con los 54 identificadores del SRS. Se añadieron costos, cierres y procedencia de los indicadores para poder contrastar el costo por cierre. La validación formal en Swagger Editor permanece pendiente. No se ha desplegado ni probado un servidor.

## Contraste de secuencias

Se cotejaron 14 llamadas descritas en UML (9 y 5, contando el cuerpo del bucle una vez) y 15 respuestas con los métodos, rutas y códigos de OpenAPI. Cada POST declara cuerpo y parámetro de idempotencia. El cotejo es estático y deja pendiente la validación formal.

## M4-B.4 · Contrato 0.2.0

Se corrigieron tres omisiones. Las alternativas ya tienen identificador, la aplicación asistida exige decisión y propuesta, y la contingencia exige ejecución normal. Los clientes deben declarar fuentePropuesta y modo en los respectivos objetos.

La segunda revisión cotejó 54 filas con 12 operaciones en ambos sentidos, resolvió referencias internas y verificó 16 respuestas de los dos diagramas. Una comprobación local de las ramas oneOf cubrió variantes válidas, referencias omitidas, referencias fuera de contexto y una propuesta IA sobre AS_IS. No valida el documento completo. Swagger Editor y las pruebas de integridad entre registros en la aplicación siguen pendientes.
