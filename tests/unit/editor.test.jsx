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
