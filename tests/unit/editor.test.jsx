// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { createElement } from "react";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { Editor } from "../../src/components/Editor";
import { validarFlujo } from "../../src/models/validarFlujo";

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  };
  render(createElement(Editor, { validar: validarFlujo }));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
const click = (name) => fireEvent.click(screen.getByRole("button", { name }));
const cambiar = (element, value) =>
  fireEvent.change(element, { target: { value } });
const preparar = "Preparar simulación";

test("RF-01 · bloquear excepción incompleta y recuperar", () => {
  const destino = screen.getAllByLabelText(/^Destino/)[1];
  cambiar(destino, "");
  click("Validar flujo");
  expect(screen.getByRole("button", { name: preparar }).disabled).toBe(true);
  cambiar(destino, "corregir");
  expect(screen.getByRole("button", { name: preparar }).disabled).toBe(false);
  click("Añadir ruta");
  cambiar(screen.getAllByLabelText(/^Condición/)[2], "Devuelta");
  click("Eliminar ruta 3");
  click("Ver modelo");
  click("Cerrar");
  click("Nueva tarea");
  cambiar(screen.getByLabelText("Nombre visible"), "Conciliar");
  expect(screen.getByLabelText("Nombre visible").value).toBe("Conciliar");
  click("Eliminar tarea");
  cambiar(screen.getByLabelText(/^Tarea seleccionada/), "validar");
  expect(screen.getByLabelText("Nombre visible").value).toBe("Validar factura");
});

test("RF-02 · conservar balance y omitir la estimación sin datos", async () => {
  click(preparar);
  click("Simular");
  await screen.findByText("80");
  const saldos = () =>
    Array.from(document.querySelectorAll("article dd"), (d) => d.textContent);
  expect(saldos()).toEqual(["100", "80", "20"]);
  cambiar(screen.getByLabelText("Tasa de Validar factura"), "");
  click("Simular");
  await screen.findByText(/Sin estimación/);
  expect(saldos()).toEqual([]);
  cambiar(screen.getByLabelText("Duración de Validar factura"), "0.75");
  click("Simular");
  await screen.findByText("80");
  expect(saldos()).toEqual(["100", "80", "20"]);
  click("Volver al editor");
});

test("T10 · informe al corte sin perder la simulación de capacidad", async () => {
  click(preparar);
  click("Corte bancario");
  const criterio = screen.getByLabelText(/Hito de cumplimiento/);
  expect(criterio.value).toBe("confirmacion");
  expect(screen.getByText(/Cumple al corte/)).toBeTruthy();
  cambiar(criterio, "conciliacion");
  expect(screen.getByText(/No cumple al corte/)).toBeTruthy();
  cambiar(screen.getByLabelText("Hora de Envío"), "14:42");
  click("Solo envío");
  expect(screen.getByLabelText("Hora de Envío").value).toBe("14:42");
  cambiar(criterio, "envio");
  expect(screen.getByText(/Cumple al corte/)).toBeTruthy();
  fireEvent.click(
    screen.getByRole("checkbox", { name: /Simular restablecimiento/ }),
  );
  expect(screen.getByText(/El bloqueo continúa/)).toBeTruthy();
  cambiar(screen.getByLabelText("Hora de Confirmación positiva"), "14:40");
  expect(screen.getByRole("alert").textContent).toMatch(/preceder/);
  cambiar(screen.getByLabelText("Hora de corte"), "");
  expect(screen.getByRole("alert").textContent).toMatch(/Indica/);
  click("Capacidad");
  click("Simular");
  await screen.findByText("80");
});
