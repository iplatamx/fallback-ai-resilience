# Sprint 1 · Definición de terminado propuesta

Una tarea cumple su resultado en la [tabla técnica](tareas_tecnicas.md). Cada historia requiere además sus dos [criterios de aceptación](sprint1_planning.md). El incremento requiere todas las comprobaciones siguientes.

- [ ] Compilar TypeScript desde una copia limpia con las versiones y comandos documentados. Conservar el resultado de la compilación y la revisión del cambio.
- [ ] Ejecutar pruebas locales del validador, del contrato del adaptador y del flujo integrado. Registrar versión del código, entradas, resultado esperado y observado para los cuatro criterios. Ninguna prueba obligatoria falla.
- [ ] Verificar manualmente el saldo de referencia. El mínimo entre 100 y 80 es 80. Restar 80 de 100 deja 20. Al quitar la tasa y la duración, el informe identifica la etapa sin calcular un saldo ficticio.
- [ ] Repetir la demostración en navegador con datos sintéticos. Comprobar que una ruta inválida impide el cálculo y que la corrección permite ejecutarlo. Revisar que no haya secretos, datos personales ni conexiones bancarias.
- [ ] Enlazar requisito, historia, prueba y evidencia en el registro de entrega. Documentar uso de Amplify Skill, limitaciones y pasos de reproducción. El Product Owner revisa los resultados antes de mover las tarjetas a Done.

La validación local permite comprobar el primer incremento sin depender del despliegue previsto en 3.14. Un resultado pendiente queda abierto aun cuando la implementación haya terminado.
