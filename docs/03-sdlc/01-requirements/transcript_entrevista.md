# 3.2 | Entrevista sobre pagos a proveedores

## Ensayo simulado

**30 de diciembre de 2026 · M2-A.1**. Respuestas generadas en una sola ronda a petición del responsable, siguiendo el [guion](guion_entrevista.md). El interlocutor ficticio dirige Operaciones y Transformación Digital. El flujo, las cifras y los controles son supuestos para discusión. No representan resultados medidos ni requisitos aprobados.

### 1. ¿Cómo evalúas hoy si tu equipo podrá completar los pagos a proveedores antes del corte bancario?

Cruzo el reporte del ERP con los acuses del banco y pregunto al supervisor cuántos operadores quedan disponibles. Quiero saber cuántos pagos podremos confirmar antes del corte. Si faltan 30 minutos y quedan 60 por enviar, necesitamos dos envíos por minuto. Aun a ese ritmo, el banco podría confirmar algunos después del corte.

### 2. En la etapa que acabas de describir, ¿cómo se reparten el trabajo las personas y los sistemas?

El ERP coteja facturas y órdenes de compra. Un analista revisa diferencias, otra persona autoriza el lote y el sistema lo transmite. Tesorería concilia los acuses. Hoy esa revisión se hace sin IA. Necesito ver qué pasos comparten personal con otros procesos para no contar dos veces al mismo analista.

### 3. ¿Cómo cambia ese reparto cuando aumenta el volumen o falla una herramienta?

Si se duplica el volumen, priorizamos vencimientos y reasignamos personal. Si falla el ERP, podemos revisar documentos ya disponibles. Si cae el canal bancario y no tenemos una vía alterna autorizada, suspendemos los envíos. Si en el futuro falla un agente de IA, quiero comparar cuántos casos puede absorber el equipo y cuánto atraso queda tras restablecer el servicio.

### 4. ¿Qué resultado medible te convencería de digitalizar una tarea, automatizarla o incorporar IA frente a mantener el proceso actual?

Compararía el flujo actual con tres alternativas para validar facturas. Primero, capturar los datos en un formulario digital. Después, aplicar reglas de cotejo. Por último, usar IA para extraer campos variables y señalar discrepancias. Con el mismo lote y personal, ensayaría reducir de 10 a 8 minutos el tiempo medio de revisión sin aumentar errores ni reducir los pagos confirmados a tiempo. También pediría el costo por pago confirmado, incluida la supervisión, para saber si el ahorro compensa la inversión.

### 5. ¿Qué controles deben mantenerse al pasar a una operación manual o híbrida durante una contingencia?

Mantendría separadas la preparación y la autorización, con registro de quién intervino. Si enviamos 100 órdenes y llegan 90 acuses de éxito, las otras 10 quedan pendientes de conciliación. No las reenviaría automáticamente. Exigiría evidencia de que no se ejecutaron y autorización humana antes de reintentar.

**Resumen del entrevistador para validar.** El gemelo representaría el flujo actual, compararía alternativas de digitalización, reglas e IA y mediría la continuidad durante una falla. El equipo conservaría el control de los reintentos.

### 6. Tras escuchar el resumen del flujo, las alternativas y los criterios de recuperación, ¿qué corregirías o dejarías fuera del piloto?

Corregiría la definición de recuperación. Si el sistema vuelve a las 15:00 y el atraso se elimina a las 16:30, quiero ver los dos hitos y esos 90 minutos adicionales. Para el piloto me basta comparar escenarios con datos sintéticos. Dejaría fuera las conexiones bancarias reales y la autorización autónoma de pagos.

## Hipótesis por validar

| Tipo | Necesidad o restricción | Origen |
|---|---|---|
| Explícita | Estimar pagos confirmados antes del corte. | 1 |
| Explícita | Comparar tiempo, calidad y costo de las alternativas bajo la misma carga. | 4 |
| Explícita | Medir capacidad humana de respaldo y tiempo para eliminar el atraso. | 3 y 6 |
| Implícita | Descontar del proceso de origen las horas cedidas a otro proceso. | 2 y 3 |
| Implícita | Registrar por separado el momento de envío y el de confirmación. | 1 y 5 |
| Restricción de negocio propuesta | Bloquear el reenvío de órdenes sin acuse hasta conciliar y autorizar el reintento. | 5 |

La mejora del 20 % es un ejemplo para la revisión de facturas. Conviene preguntar por el umbral real antes de mostrar el ejemplo para evitar influir en la respuesta.

## Entrevista real

### Apertura sobre adopción tecnológica

**Pregunta inicial fuera del guion.** Desde tu experiencia profesional, ¿qué problemas enfrentan actualmente las organizaciones al digitalizar y automatizar sus procesos de negocio, especialmente cuando incorporan inteligencia artificial y agentes autónomos?

**Respuesta textual.** Pienso que incertidumbre porque es una tecnologia que cada dia se torna mas madura y por lo tanto se vuelve predecible. Adicional que hay muchas veces confusion en la tecnología... estamos llegando incluso a decir que todo lo nuevo que se implemente es IA, cuando no es asi.

### Piloto de pagos a proveedores

Pendientes las seis preguntas del guion. La apertura aporta contexto para la pregunta 4.
