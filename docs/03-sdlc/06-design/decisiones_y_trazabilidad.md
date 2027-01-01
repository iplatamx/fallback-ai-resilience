# M4-B · Cobertura de diseño

## A. Cobertura de criterios

Cada fila muestra la operación principal. Las asociaciones adicionales están en el contrato. La cobertura es parcial hasta precisar las reglas y campos indicados y comprobar los resultados. Los escenarios completos están en el [SRS](../01-requirements/SRS_final.md).

| ID | Resultado esperado | Ruta | Método | Cobertura | Verificación pendiente |
|---|---|---|---|---|---|
| RF-01-AC-1 | el editor permite simularlo. | /procesos | POST | Parcial | Validación y persistencia en el navegador |
| RF-01-AC-2 | el editor identifica la rama y bloquea la ejecución. | /procesos | POST | Parcial | Validación y persistencia en el navegador |
| RF-01-AC-3 | el editor señala el conflicto e impide ejecutar esa configuración. | /procesos | POST | Parcial | Validación y persistencia en el navegador |
| RF-01-AC-4 | la tarea queda pendiente de revisión y no avanza sin la decisión humana requerida. | /ejecuciones | POST | Parcial | Validación y persistencia en el navegador |
| RF-01-AC-5 | ambos están disponibles con sus controles y parámetros. | /procesos/{version} | GET | Parcial | Validación y persistencia en el navegador |
| RF-01-AC-6 | se obtienen los mismos saldos e hitos. | /procesos/{version} | GET | Parcial | Validación y persistencia en el navegador |
| RF-01-AC-7 | se informa el motivo y se conserva el modelo original. | /procesos | POST | Parcial | Validación y persistencia en el navegador |
| RF-02-AC-1 | hay 80 validadas y 20 pendientes. | /ejecuciones | POST | Parcial | Reloj, saldos y corte |
| RF-02-AC-2 | se identifica la tarea y se omite su estimación. | /ejecuciones | POST | Parcial | Reloj, saldos y corte |
| RF-02-AC-3 | se cumple por envío y por confirmación, y se incumple por conciliación. Sin selección explícita en el piloto, se aplica confirmación positiva. | /ejecuciones | POST | Parcial | Reloj, saldos y corte |
| RF-02-AC-4 | el informe muestra envío puntual y confirmación pendiente. Con el criterio inicial, el caso no cumple al corte. En ambos casos RD-02 impide el reenvío automático. | /ejecuciones | POST | Parcial | Reloj, saldos y corte |
| RF-02-AC-5 | el historial añade solo el primero según el orden documentado y la ejecución continúa en pausa. | /ejecuciones/{id}/pasos | POST | Parcial | Reloj, saldos y corte |
| RF-02-AC-6 | coinciden el orden de eventos, los saldos y los tiempos simulados. | /ejecuciones | POST | Parcial | Reloj, saldos y corte |
| RF-02-AC-7 | quedan asociados el modelo, la demanda, los turnos, el corte, la semilla y los indicadores. | /escenarios | POST | Parcial | Reloj, saldos y corte |
| RF-02-AC-8 | los valores originales permanecen intactos. | /procesos/{version} | GET | Parcial | Reloj, saldos y corte |
| RF-03-AC-1 | se ofrece una regla determinista y se permite mantener el método actual. | /recomendaciones | POST | Parcial | Control humano y variantes |
| RF-03-AC-2 | se indica la revisión humana y se excluyen autorización y transmisión de fondos. | /recomendaciones | POST | Parcial | Control humano y variantes |
| RF-03-AC-3 | la variante identifica su origen y las tareas modificadas. | /procesos | POST | Parcial | Contrastar propuesta, aprobación, origen y cambios aplicados |
| RF-03-AC-4 | se señala la ruta y se bloquea la corrida hasta corregirla. | /procesos | POST | Parcial | Control humano y variantes |
| RF-03-AC-5 | se conservan las excepciones y su revisión humana con capacidad explícita. | /procesos | POST | Parcial | Control humano y variantes |
| RF-03-AC-6 | se rechaza el cambio y se explica la regla. | /procesos | POST | Parcial | Control humano y variantes |
| RF-03-AC-7 | se validan 80 y 100 respectivamente y se conserva la versión TO-BE utilizada. | /ejecuciones | POST | Parcial | Control humano y variantes |
| RF-03-AC-8 | se indica la diferencia y se evita atribuir el resultado a la transformación. | /comparaciones | POST | Parcial | Control humano y variantes |
| RF-04-AC-1 | cierra 80 y deja 70 pendientes. | /ejecuciones | POST | Parcial | Inyección y orden de eventos |
| RF-04-AC-2 | se validan 50 y quedan 50 pendientes. | /ejecuciones | POST | Parcial | Inyección y orden de eventos |
| RF-04-AC-3 | la ejecución refleja el pico y la interrupción durante los intervalos elegidos sin modificar las plantillas. | /escenarios | POST | Parcial | Validar referencia normal y comprobar intervalos sin alterar plantillas |
| RF-04-AC-4 | se recuperan el rol, la tasa manual, la referencia y los eventos guardados. | /escenarios | POST | Parcial | Inyección y orden de eventos |
| RF-04-AC-5 | ambas ramas parten con iguales saldos, recursos y eventos futuros, y la variante identifica su origen. | /escenarios | POST | Parcial | Inyección y orden de eventos |
| RF-04-AC-6 | el historial registra la decisión y solo la variante aplica el cambio desde ese instante. | /escenarios | POST | Parcial | Inyección y orden de eventos |
| RF-05-AC-1 | al cabo de una hora quedan 0 urgentes y 6 ordinarios. | /ejecuciones | POST | Parcial | Restricciones de capacidad y reenvío |
| RF-05-AC-2 | se rechaza por competencia faltante y quedan 4 urgentes y 0 ordinarios tras una hora. | /ejecuciones | POST | Parcial | Restricciones de capacidad y reenvío |
| RF-05-AC-3 | se suspenden los envíos, se identifica el motivo y continúan las tareas independientes viables. | /ejecuciones | POST | Parcial | Restricciones de capacidad y reenvío |
| RF-05-AC-4 | el pago queda apartado y no se genera otra transmisión. | /ejecuciones | POST | Parcial | Restricciones de capacidad y reenvío |
| RF-05-AC-5 | se atiende primero la de vencimiento más próximo. | /ejecuciones | POST | Parcial | Restricciones de capacidad y reenvío |
| RF-05-AC-6 | el segundo recibe como máximo 15 y se muestran al menos 30 minutos de demanda sin cubrir en esa cola. | /ejecuciones | POST | Parcial | Restricciones de capacidad y reenvío |
| RF-06-AC-1 | los pendientes pasan de 0 a 19. | /ejecuciones | POST | Parcial | Curva de práctica |
| RF-06-AC-2 | siguen quedando 0 pendientes. | /ejecuciones | POST | Parcial | Curva de práctica |
| RF-07-AC-1 | se muestran ambos hitos y 40 minutos entre ellos. | /ejecuciones | POST | Parcial | Separación de hitos |
| RF-07-AC-2 | se muestran los 3 casos y la recuperación operativa pendiente sin inventar una hora de cierre. | /ejecuciones | POST | Parcial | Separación de hitos |
| RF-08-AC-1 | ambos muestran 2 unidades por pago. | /comparaciones | POST | Parcial | Fórmulas y evidencia del informe |
| RF-08-AC-2 | el costo unitario figura como no calculable, se omite el beneficio neto y se muestran los pendientes. | /comparaciones | POST | Parcial | Fórmulas y evidencia del informe |
| RF-08-AC-3 | se identifica cada estrategia y se muestran sus cierres, pendientes, costos disponibles y capacidad de reversión. | /comparaciones | POST | Parcial | Fórmulas y evidencia del informe |
| RF-08-AC-4 | se muestran simultáneamente sus cuatro dimensiones de resultado y se identifican los datos faltantes. | /comparaciones | POST | Parcial | Fórmulas y evidencia del informe |
| RF-08-AC-5 | se ven la fórmula, la moneda, los costos incluidos, los cierres y el origen de las entradas. | /comparaciones | POST | Parcial | Fórmulas y evidencia del informe |
| RF-08-AC-6 | se señala el incumplimiento aunque exista beneficio económico. | /comparaciones | POST | Parcial | Fórmulas y evidencia del informe |
| RF-08-AC-7 | la conclusión queda pendiente y se enumeran los datos faltantes. | /comparaciones | POST | Parcial | Fórmulas y evidencia del informe |
| RF-08-AC-8 | se identifican las versiones AS-IS y TO-BE, falla, respaldo, resultados, supuestos y motivos de la recomendación. | /comparaciones | POST | Parcial | Fórmulas y evidencia del informe |
| RF-08-AC-9 | se muestran los límites de evidencia y se omite la recomendación de implementar. | /comparaciones | POST | Parcial | Fórmulas y evidencia del informe |
| RF-09-AC-1 | se rechaza la aprobación y la versión vigente permanece intacta. | /decisiones | POST | Parcial | Autorización efectiva |
| RF-09-AC-2 | se bloquea la autoaprobación incluso tras cambiar de rol. | /decisiones | POST | Parcial | Autorización efectiva |
| RF-09-AC-3 | se activa la versión aprobada en el escenario y se conserva el vínculo con la anterior. | /decisiones | POST | Parcial | Autorización efectiva |
| RF-09-AC-4 | se rechaza la solicitud y se conserva el modelo. | /procesos/{version} | DELETE | Parcial | Autorización efectiva |
| RF-10-AC-1 | aparecen las dos acciones en orden con su fecha simulada, responsables sintéticos, versiones, decisión y motivo. | /decisiones | POST | Parcial | Inmutabilidad y consulta del historial |
| RF-10-AC-2 | ve el intento y su regla sin poder editar la evidencia ni el modelo. | /decisiones | POST | Parcial | Inmutabilidad y consulta del historial |

## B. Decisiones de diseño

La versión /v1 separa el contrato de una futura revisión incompatible. Los recursos representan versiones, alternativas, escenarios, corridas, pasos, decisiones, registros y comparaciones. Los gemelos son vistas internas de la corrida. El MVP no envía información por HTTP. El dominio de ejemplo es deliberadamente inválido.

Las lecturas se hacen por identificador, sin listados generales ni filtros. Para historiales grandes queda pendiente separar eventos por ejecución con paginación por secuencia. El acceso autenticado futuro no debe confiar en el rol sintético declarado en una decisión. No existen operaciones de pagos reales ni de edición de registros.

## Secuencias de referencia

1. [Transformación del proceso](imagenes/secuencia_flujo1.png) · [Fuente UML](secuencia_flujo1.puml). Se conserva el AS-IS y se revisa la propuesta antes de generar el TO-BE. Una regla incumplida devuelve 422 e interrumpe esa rama.
2. [Recuperación del TO-BE](imagenes/secuencia_flujo2.png) · [Fuente UML](secuencia_flujo2.puml). La ejecución normal del proceso transformado sirve de referencia para comparar la contingencia humana y la híbrida. Solo se comparan ejecuciones finalizadas. Si faltan costos se indica el faltante y se omite el cálculo afectado.

HTTP describe el contrato de referencia. El prototipo opera localmente y la autenticación Bearer corresponde a una futura API. Cada intención de escritura recibe una clave de idempotencia distinta que se conserva al reintentar la misma solicitud.

### Controles acordados para M4-B.4

- Para aplicar una propuesta de IA, unir Alternativa.propuestaId con Registro.decision.propuestaId y Proceso.propuestaId. Proceso.decisionId apunta a Registro.id. Exigir resultado aprobado, revisor humano autorizado, versión de origen y contenido coincidentes. Si se edita la propuesta después de revisarla, emitir otro identificador y solicitar nueva aprobación.
- Para simular contingencias, resolver Escenario.ejecucionNormalId y su escenario. Exigir ejecución finalizada sin perturbaciones sobre las mismas versiones TO_BE. Una corrida AS_IS, activa o de otra versión queda excluida.
- Verificar la procedencia y los eventos desde el modelo guardado para impedir que una etiqueta manual o normal omita los controles. Revalidar antes de ejecutar. Ante una referencia incompatible, devolver 422 y no guardar ni iniciar la variante.

### Índice inverso de operaciones y criterios

La asociación documenta alcance de diseño. Cada criterio requiere todavía evidencia funcional.

- POST /procesos — RF-01-AC-1, RF-01-AC-2, RF-01-AC-3, RF-01-AC-5, RF-01-AC-7, RF-03-AC-3, RF-03-AC-4, RF-03-AC-5, RF-03-AC-6
- GET /procesos/{version} — RF-01-AC-5, RF-01-AC-6, RF-02-AC-8
- DELETE /procesos/{version} — RF-09-AC-4
- POST /recomendaciones — RF-03-AC-1, RF-03-AC-2, RF-03-AC-5, RF-03-AC-6
- POST /escenarios — RF-01-AC-5, RF-01-AC-7, RF-02-AC-7, RF-02-AC-8, RF-04-AC-3, RF-04-AC-4, RF-04-AC-5, RF-04-AC-6
- GET /escenarios/{id} — RF-01-AC-5, RF-01-AC-6, RF-04-AC-4, RF-04-AC-5
- POST /ejecuciones — RF-01-AC-4, RF-01-AC-6, RF-02-AC-1, RF-02-AC-2, RF-02-AC-3, RF-02-AC-4, RF-02-AC-6, RF-03-AC-4, RF-03-AC-7, RF-04-AC-1, RF-04-AC-2, RF-04-AC-3, RF-04-AC-6, RF-05-AC-1, RF-05-AC-2, RF-05-AC-3, RF-05-AC-4, RF-05-AC-5, RF-05-AC-6, RF-06-AC-1, RF-06-AC-2, RF-07-AC-1, RF-07-AC-2
- GET /ejecuciones/{id} — RF-02-AC-1, RF-02-AC-2, RF-02-AC-3, RF-02-AC-4, RF-02-AC-6, RF-02-AC-7, RF-07-AC-1, RF-07-AC-2
- POST /ejecuciones/{id}/pasos — RF-02-AC-5, RF-02-AC-6
- POST /comparaciones — RF-03-AC-7, RF-03-AC-8, RF-06-AC-1, RF-06-AC-2, RF-07-AC-1, RF-07-AC-2, RF-08-AC-1, RF-08-AC-2, RF-08-AC-3, RF-08-AC-4, RF-08-AC-5, RF-08-AC-6, RF-08-AC-7, RF-08-AC-8, RF-08-AC-9
- POST /decisiones — RF-01-AC-4, RF-03-AC-6, RF-09-AC-1, RF-09-AC-2, RF-09-AC-3, RF-10-AC-1, RF-10-AC-2
- GET /registros/{id} — RF-10-AC-1, RF-10-AC-2
