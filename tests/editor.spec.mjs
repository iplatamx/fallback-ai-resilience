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
