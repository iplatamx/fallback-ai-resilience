# Sprint 2 · Evaluar el corte bancario y reproducir eventos sin alterar el resultado

Borrador para integrar `m5-i/t15-aceptacion` en `main`. Base revisada `5b9f478`. Código de producto `e4f19ee`. Relacionado con #3 y #4.

## Alcance

- HU-05 permite elegir el hito de cumplimiento. La confirmación positiva recibida exactamente al corte cumple. Si hay incertidumbre, el simulador mantiene el bloqueo de reenvío incluso al restablecer el canal.
- HU-06 ordena los empates por secuencia de creación, conserva la pausa después de un paso y restaura la instantánea y la semilla al reiniciar.
- Las pruebas de navegador se ejecutan en un contenedor local aislado. La preparación inicial de la imagen requiere descargas. El ejemplo usa datos sintéticos de un mismo día y no ejecuta pagos.

## Revisión técnica

Hallazgo corregido en `e4f19ee`. Tras consumir dos de cinco segundos a 1x, cambiar a 4x reiniciaba el intervalo. La espera era 1250 ms en lugar de 750 ms. El ajuste conserva la fracción consumida y la descarta al cambiar de evento o reiniciar. Se reprodujo el fallo antes del cambio tanto al pausar como al acelerar directamente.

TypeScript y Vite correctos. Vitest pasó 105 de 105, con 95.31 % de líneas y 89.97 % de ramas. ESLint detectó 13 advertencias previas sin errores. Secretlint no encontró coincidencias. La revisión no cambió dependencias.

## Antes de integrar

- [x] Aceptación funcional de las dos historias en T15. Véase docs/03-sdlc/03-backlog/sprint2_cierre.md.
- [x] Trazabilidad RF-02-AC-3 a AC-6 en docs/03-sdlc/04-traceability/matriz.md.
- [ ] Repetir en copia limpia de `e4f19ee` con `node scripts/editor-aislado.mjs --integral`. Los diez casos de Edge documentados en T14 corresponden a `3d82f87`.
- [ ] Registrar la decisión humana de integración sobre la revisión final.

Sin despliegue ni cambios de infraestructura AWS. Si se requiere revertir tras integrar, revertir el cambio de integración y verificar las regresiones del Sprint 1.
