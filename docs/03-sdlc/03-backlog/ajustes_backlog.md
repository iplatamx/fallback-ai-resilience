# M3-A · Decisiones de desglose

| Decisión propuesta | Justificación |
|---|---|
| Separar el editor, la revisión humana y la persistencia de RF-01 | Un flujo puede ser válido y aun así requerir aprobación o fallar al importarse. |
| Separar capacidad, cumplimiento y reloj de RF-02 | Los saldos no demuestran que el pago haya cumplido su plazo. |
| Dividir RF-04 en perturbación, plantillas y ramas | Guardar una plantilla y bifurcar una ejecución requieren estados diferentes. |
| Distinguir reasignación y suspensión en RF-05 | Más personal no habilita un canal de pago caído. |
| Separar cálculo de costos del tablero en RF-08 | Un cálculo unitario puede probarse antes de integrar la comparación visual. |
| Mantener permisos y auditoría en historias distintas | Rechazar una acción y reconstruir el rechazo son resultados independientes. |

Se conservaron los 42 criterios originales y se aprobaron 12 adicionales en la [CR-002](../01-requirements/CR-002.md). Los 10 RF quedan cubiertos. Las estimaciones son iniciales. Como referencia, 3 puntos corresponden a reglas acotadas, 5 a integración de varios estados y 8 a coordinación de componentes o incertidumbre mayor.

## Controles transversales

| Restricción | Historias de comprobación |
|---|---|
| RNF-01 · Reproducibilidad | HU-03, HU-06, HU-12 |
| RNF-02 · Explicabilidad | HU-07, HU-08, HU-09, HU-18 |
| RNF-03 · Datos sintéticos y aislamiento | Todas, especialmente HU-03, HU-17 y HU-18 |
| RNF-04 · Saldos y unicidad | HU-04, HU-12, HU-13, HU-14 |
| RD-01 · Corte | HU-05, HU-16 |
| RD-02 · Reintentos | HU-14 |
| RD-03 · Canal y autorizaciones | HU-02, HU-07, HU-14 |
| RD-04 · Capacidad compartida | HU-13, HU-15 |
| RD-05 · Costos | HU-08, HU-09 |

Se registró el orden humano de épicas en la [comparación](priorizacion_comparada.md). Se aprobaron las 24 historias y sus estimaciones. Ninguna estimación representa un compromiso de sprint.


HU-19 a HU-24 heredan RNF-01 a RNF-04. HU-21 respeta RD-03 y RD-04. HU-23 y HU-24 respetan RD-05. La revisión suma 26 puntos relativos al cálculo inicial de 98.
