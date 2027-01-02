import { test, expect } from "@playwright/test";

import { createServer } from "vite";

let server;
test.beforeAll(async () => {
  server = await createServer({ server: { host: "127.0.0.1", port: 5192 } });
  await server.listen();
});
test.afterAll(async () => {
  await server?.close();
});

test.use({ channel: "msedge", viewport: { width: 1320, height: 820 } });
test("T20 · el agente espera una decisión humana antes de continuar", async ({ page }) => {
  await page.goto(server.resolvedUrls.local[0]);
  const boton = (name) => page.getByRole("button", { name, exact: true });
  await boton("Preparar simulación").click();
  await boton("Supervisión").click();
  await boton("Iniciar ensayo").click();
  await expect(page.getByText("Pendiente de revisión", { exact: true })).toBeVisible();
  await boton("Aprobar propuesta").click();
  await expect(page.getByLabel("Decisiones del ensayo")).toContainText("Autoaprobación prohibida");
  await expect(boton("Avanzar tarea")).toBeDisabled();
  await page.getByLabel("Perfil simulado").selectOption("Persona B");
  await boton("Aprobar propuesta").click();
  await boton("Reanudar ensayo").click();
  await expect(page.getByText("Minuto 2 · Vigente v2")).toBeVisible();
});

test("T19 · separar ejecución y autorización del pago", async ({ page }) => {
  await page.goto(server.resolvedUrls.local[0]);
  const tarea = page.getByLabel("Tarea seleccionada");
  const preparar = page.getByRole("button", { name: "Preparar simulación" });
  await tarea.selectOption("autorizar");
  await page.getByLabel("Autoriza el pago").selectOption({ label: "Persona A" });
  await expect(preparar).toBeDisabled();
  await tarea.selectOption("validar");
  await expect(page.locator("#estado-flujo")).toContainText("Autorizar pago · Quien ejecuta no puede autorizar");
  await expect(preparar).toBeDisabled();
  await tarea.selectOption("autorizar");
  await page.getByLabel("Ejecuta el pago").selectOption({ label: "Persona C" });
  await preparar.click();
  await expect(page.getByRole("dialog", { name: "Flujo preparado" })).toBeVisible();
});

test("T02 · editar excepción y entregar borrador sin estado visual", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  // Sustituir la entrada solo durante la prueba para inyectar el doble de T03.
  await page.route("**/src/main.tsx", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: `
      import '/tests/editor.fixture.mjs';
    `,
    }),
  );
  await page.goto(server.resolvedUrls.local[0]);
  await expect(page.locator(".tarjeta")).toHaveCount(4);
  await expect(page.locator(".react-flow__edge")).toHaveCount(4);
  const route = page.locator("fieldset").nth(1);
  const send = page.getByText("Validar flujo", { exact: true });
  await send.click();
  const read = () => page.evaluate(() => window.recibido.tareas[1].rutas[1]);
  expect(await read()).toEqual({
    condicion: "Corregir",
    destino: "corregir",
    maxReintentos: 2,
  });
  await route.getByRole("spinbutton").fill("3");
  await route.locator("select").selectOption("");
  await send.click();
  expect(await read()).toEqual({ condicion: "Corregir", maxReintentos: 3 });
  await route.locator("select").selectOption("corregir");
  await send.click();
  expect(await read()).toEqual({
    condicion: "Corregir",
    destino: "corregir",
    maxReintentos: 3,
  });
  await page.getByText("Nueva tarea").click();
  await page.getByLabel("Nombre visible").fill("Auditar");
  await page.getByText("Añadir ruta").click();
  await page.locator("fieldset select").selectOption("validar");
  await page.getByLabel("Tarea seleccionada").selectOption("validar");
  await page.getByLabel("Eliminar tarea").click();
  await send.click();
  const b = await page.evaluate(() => window.recibido);
  expect(b.tareas).toHaveLength(4);
  expect(b.tareas[0].rutas[0]).toEqual({ condicion: "Recibida" });
  expect(JSON.stringify(b)).not.toContain("position");
  expect(errors).toEqual([]);
});

test("T02 · aplicación real, arrastre y vista del modelo", async ({ page }) => {
  await page.goto(server.resolvedUrls.local[0]);
  await expect(page.locator(".react-flow__edge")).toHaveCount(4);
  if (process.env.EDITOR_CAPTURE)
    await page.screenshot({ path: process.env.EDITOR_CAPTURE });
  await page.getByText("Nueva tarea").click();
  await expect(page.locator(".tarjeta")).toHaveCount(5);
  const salida = page.locator(
    '[data-id="tarea-1"] .source[data-handleid="salida"]',
  );
  const entrada = page.locator(
    '[data-id="corregir"] .target[data-handleid="entrada"]',
  );
  await salida.dragTo(entrada);
  await expect(page.locator(".react-flow__edge")).toHaveCount(5);
  await page.getByText("Ver modelo").click();
  const modelo = JSON.parse(await page.locator("pre").innerText());
  expect(modelo.tareas.at(-1).rutas[0].destino).toBe("corregir");
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
});
test("T03 · corregir ruta incompleta y ciclo ilimitado sin recargar", async ({
  page,
}) => {
  await page.goto(server.resolvedUrls.local[0]);
  const validar = page.getByRole("button", { name: "Validar flujo" });
  const salida = page.locator("output");
  const ruta = page.locator("fieldset").nth(1);
  await validar.click();
  await expect(salida).toHaveText("Flujo válido");
  await ruta.locator("select").selectOption("");
  await validar.click();
  await expect(salida).toContainText(
    "Validar factura · Ruta 2 · Selecciona un destino",
  );
  await ruta.locator("select").selectOption("corregir");
  await ruta.getByRole("spinbutton").fill("");
  await validar.click();
  await expect(salida).toContainText("Ciclo sin límite");
  await ruta.getByRole("spinbutton").fill("2");
  await validar.click();
  await expect(salida).toHaveText("Flujo válido");
});
test("T04 · bloqueo inmediato y recuperación sin recargar", async ({
  page,
}) => {
  await page.goto(server.resolvedUrls.local[0]);
  const boton = page.getByRole("button", { name: "Preparar simulación" });
  const estado = page.locator("#estado-flujo");
  const ruta = page.locator("fieldset").nth(1);
  const destino = ruta.locator("select");
  const limite = ruta.getByRole("spinbutton");
  const previo = page.getByRole("dialog", { name: "Flujo preparado" });
  await boton.click();
  await expect(previo).toContainText("4 tareas");
  await page.getByText("Volver al editor").click();
  await destino.selectOption("");
  await expect(boton).toBeDisabled();
  await expect(estado).toContainText(
    "Validar factura · Ruta 2 · Selecciona un destino",
  );
  await boton.evaluate((b) => b.click());
  await expect(previo).not.toBeVisible();
  if (process.env.BLOCK_CAPTURE)
    await page.screenshot({ path: process.env.BLOCK_CAPTURE });
  await destino.selectOption("corregir");
  await expect(boton).toBeEnabled();
  await limite.fill("");
  await expect(boton).toBeDisabled();
  await expect(estado).toContainText("Ciclo sin límite");
  await limite.fill("2");
  await expect(boton).toBeEnabled();
  await boton.click();
  await expect(previo).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByLabel("Eliminar tarea").click();
  await expect(boton).toBeDisabled();
});
test("T07 · lote, tasa cero, datos ausentes y duración equivalente", async ({
  page,
}) => {
  await page.goto(server.resolvedUrls.local[0]);
  const preparar = page.getByRole("button", { name: "Preparar simulación" });
  await preparar.click();
  const simular = page.getByRole("button", { name: "Simular", exact: true });
  const tasa = page.getByLabel("Tasa de Validar factura");
  const minutos = page.getByLabel("Duración de Validar factura");
  const saldos = page.locator("article dd");
  await simular.click();
  await expect(saldos).toHaveText(["100", "80", "20"]);
  if (process.env.T07_CAPTURE)
    await page.screenshot({ path: process.env.T07_CAPTURE });
  await page.getByText("Ver cálculo y balance").click();
  await expect(page.locator("details")).toContainText("0 + 100 = 80 + 20");
  await tasa.fill("0");
  await expect(saldos).toHaveCount(0);
  await simular.click();
  await expect(saldos).toHaveText(["100", "0", "100"]);
  await tasa.fill("");
  await simular.click();
  await expect(saldos).toHaveCount(0);
  await expect(page.locator("article")).toContainText("Sin estimación");
  await minutos.fill("0.75");
  await page.getByLabel("Facturas de Recibir factura").fill("30");
  await simular.click();
  await expect(page.locator("article").first()).toContainText(
    "Recibir factura",
  );
  await expect(page.locator("article").first()).toContainText("Sin estimación");
  await expect(saldos).toHaveText(["100", "80", "20"]);
  await page.getByText("Volver al editor").click();
  await preparar.click();
  await expect(minutos).toHaveValue("0.75");
  await expect(tasa).toHaveValue("");
  await page.getByLabel("Corte en minutos").fill("30");
  await simular.click();
  await expect(saldos).toHaveText(["100", "40", "60"]);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page
      .locator("dialog[open]")
      .evaluate((d) => d.scrollWidth <= d.clientWidth),
  ).toBe(true);
});

test("CR-01 y CR-02 · conectar la tarea aislada y distinguir saldos", async ({
  page,
}) => {
  await page.goto(server.resolvedUrls.local[0]);
  const preparar = page.getByRole("button", { name: "Preparar simulación" });
  await page.getByText("Nueva tarea").click();
  await expect(preparar).toBeDisabled();
  await expect(page.locator("#estado-flujo")).toContainText(
    "Tarea desconectada",
  );
  await page.getByLabel("Nombre visible").fill("Validar factura");
  await expect(page.locator("#estado-flujo")).toContainText(
    "Validar factura [tarea-1]",
  );
  await page.getByText("Añadir ruta").click();
  await page.locator("fieldset select").selectOption("validar");
  await preparar.click();
  await page
    .getByLabel("Facturas de Validar factura [tarea-1]", { exact: true })
    .fill("50");
  await page.getByRole("button", { name: "Simular", exact: true }).click();
  await expect(
    page
      .locator("article")
      .filter({ hasText: "Validar factura [validar]" })
      .locator("dd"),
  ).toHaveText(["100", "80", "20"]);
  await expect(
    page.locator("article").filter({ hasText: "Validar factura [tarea-1]" }),
  ).toContainText("Sin estimación");
});

test("T10 · RF-02-AC-3 y AC-4 con restablecimiento de canal", async ({
  page,
}) => {
  await page.goto(server.resolvedUrls.local[0]);
  await page.getByRole("button", { name: "Preparar simulación" }).click();
  await page.getByRole("button", { name: "Corte bancario" }).click();
  const criterio = page.getByLabel("Hito de cumplimiento");
  const informe = page.getByRole("region", { name: "Evaluación bancaria" });
  await expect(criterio).toHaveValue("confirmacion");
  await expect(informe).toContainText("Cumple al corte de las 15:00");
  await criterio.selectOption("conciliacion");
  await expect(informe).toContainText("No cumple al corte");
  await page.getByText("Solo envío").click();
  await criterio.selectOption("confirmacion");
  await expect(informe).toContainText("No cumple al corte");
  await criterio.selectOption("envio");
  await expect(informe).toContainText("Cumple al corte");
  await page.getByRole("checkbox", { name: /restablecimiento/ }).check();
  await expect(informe).toContainText("Reenvío automático bloqueado");
  await expect(informe).toContainText("El bloqueo continúa");
  if (process.env.T10_CAPTURE)
    await page.screenshot({ path: process.env.T10_CAPTURE });
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page
      .locator("dialog[open]")
      .evaluate((d) => d.scrollWidth <= d.clientWidth),
  ).toBe(true);
});

async function abrirReloj(page) {
  await page.goto(server.resolvedUrls.local[0]);
  const boton = (name) => page.getByRole("button", { name, exact: true });
  await boton("Preparar simulación").click();
  await boton("Corte bancario").click();
  return boton;
}
test("T13 · AC-5 separa los hitos simultáneos y evalúa después", async ({
  page,
}) => {
  const boton = await abrirReloj(page);
  await page.getByLabel("Hora de Envío").fill("15:00");
  await boton("Preparar reproducción").click();
  const lista = page
    .getByRole("list", { name: "Historial de eventos" })
    .locator("li");
  await boton("Avanzar un evento").click();
  await expect(lista).toHaveCount(1);
  await expect(page.getByText("15:00 · En pausa")).toBeVisible();
  await expect(page.getByText(/Dictamen pendiente/)).toBeVisible();
  await boton("Avanzar un evento").click();
  await expect(lista).toHaveCount(2);
  await expect(page.getByText(/Dictamen pendiente/)).toBeVisible();
  await boton("Avanzar un evento").click();
  await expect(page.getByText(/Cumple al corte/)).toBeVisible();
  await expect(lista).toHaveCount(3);
  if (process.env.T13_CAPTURE)
    await page.screenshot({ path: process.env.T13_CAPTURE });
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page
      .locator("dialog[open]")
      .evaluate((d) => d.scrollWidth <= d.clientWidth),
  ).toBe(true);
});
test("T13 · AC-6 reproduce el historial a 1x y 4x", async ({ page }) => {
  const boton = await abrirReloj(page);
  await page.getByLabel("Hora de Conciliación").fill("");
  await page.getByLabel("Hora de Envío").fill("14:59");
  await boton("Preparar reproducción").click();
  const lista = page
    .getByRole("list", { name: "Historial de eventos" })
    .locator("li");
  await boton("Iniciar").click();
  await expect(lista).toHaveCount(3);
  const normal = await lista.allTextContents();
  await boton("Reiniciar").click();
  await expect(lista).toHaveCount(0);
  await page.getByLabel("Velocidad", { exact: true }).selectOption("4");
  await boton("Iniciar").click();
  await expect(lista).toHaveText(normal);
});
test("T13 · solo envío, pausa y reanudación", async ({ page }) => {
  const boton = await abrirReloj(page);
  await boton("Solo envío").click();
  await boton("Preparar reproducción").click();
  await boton("Iniciar").click();
  await expect(page.getByText(/14:55 · En curso/)).toBeVisible();
  await boton("Pausar").click();
  await page.getByLabel("Velocidad", { exact: true }).selectOption("8");
  await boton("Reanudar").click();
  await expect(page.getByText(/Reenvío automático bloqueado/)).toBeVisible();
});
