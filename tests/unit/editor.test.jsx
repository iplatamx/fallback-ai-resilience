// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { createElement } from "react";
import { act, render, screen, fireEvent, cleanup } from "@testing-library/react";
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

test("T20 · pausar y acelerar conserva la fracción transcurrida", () => {
  vi.useFakeTimers();
  try {
    click(preparar);
    click("Supervisión");
    click("Iniciar ensayo");
    act(() => vi.advanceTimersByTime(400));
    click("Pausar ensayo");
    act(() => vi.advanceTimersByTime(2000));
    cambiar(screen.getByLabelText("Velocidad del ensayo"), "4");
    click("Iniciar ensayo");
    act(() => vi.advanceTimersByTime(149));
    expect(screen.getByText("Minuto 0 · Vigente v1")).toBeTruthy();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByText("Pendiente de revisión")).toBeTruthy();
  } finally {
    vi.useRealTimers();
  }
});

test("T20 · la espera humana bloquea el reloj a 4x y el avance manual", () => {
  vi.useFakeTimers();
  try {
    click(preparar);
    click("Supervisión");
    cambiar(screen.getByLabelText("Velocidad del ensayo"), "4");
    click("Iniciar ensayo");
    act(() => vi.advanceTimersByTime(250));
    expect(screen.getByText("Pendiente de revisión")).toBeTruthy();
    click("Aprobar propuesta");
    expect(screen.getByLabelText("Decisiones del ensayo").textContent).toContain("Autoaprobación prohibida");
    expect(screen.getByRole("button", { name: "Avanzar tarea" }).disabled).toBe(true);
    act(() => vi.advanceTimersByTime(60000));
    expect(screen.getByText("Minuto 1 · Vigente v1")).toBeTruthy();
    cambiar(screen.getByLabelText(/^Perfil simulado/), "Persona B");
    click("Aprobar propuesta");
    expect(screen.getByText("Minuto 1 · Vigente v2")).toBeTruthy();
    click("Reanudar ensayo");
    act(() => vi.advanceTimersByTime(250));
    expect(screen.getByText("Minuto 2 · Vigente v2")).toBeTruthy();
    click("Reiniciar ensayo");
    expect(screen.getByText("Minuto 0 · Vigente v1")).toBeTruthy();
    expect(screen.getByLabelText("Decisiones del ensayo").children).toHaveLength(0);
  } finally {
    vi.useRealTimers();
  }
});

test("T20 · cambiar de vista mantiene la propuesta y el rechazo conserva v1", () => {
  click(preparar);
  click("Supervisión");
  click("Avanzar tarea");
  click("Capacidad");
  click("Supervisión");
  cambiar(screen.getByLabelText(/^Perfil simulado/), "Persona C");
  click("Rechazar propuesta");
  expect(screen.getByText("Rechazada")).toBeTruthy();
  expect(screen.getByText("Minuto 1 · Vigente v1")).toBeTruthy();
});

test("RF-01-AC-3 · el conflicto persiste al cambiar de tarea y se puede corregir", () => {
  const tarea = screen.getByLabelText(/^Tarea seleccionada/);
  const inicio = screen.getByRole("button", { name: preparar });
  cambiar(tarea, "autorizar");
  cambiar(screen.getByLabelText(/^Autoriza el pago/), "Persona A");
  expect(document.getElementById("aviso-pago")?.textContent).toContain("Elige personas distintas");
  expect(inicio.disabled).toBe(true);
  cambiar(tarea, "validar");
  expect(screen.getByText(/Autorizar pago · Quien ejecuta/)).toBeTruthy();
  expect(inicio.disabled).toBe(true);
  cambiar(tarea, "autorizar");
  const ejecuta = screen.getByLabelText(/^Ejecuta el pago/);
  cambiar(ejecuta, "");
  expect(inicio.disabled).toBe(true);
  cambiar(ejecuta, "Persona C");
  expect(document.getElementById("aviso-pago")).toBeNull();
  expect(inicio.disabled).toBe(false);
  click(preparar);
  expect(screen.getByRole("dialog")).toBeTruthy();
});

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

test("T13 · valida semilla y restaura parámetros y pausa", () => {
  click(preparar);
  click("Corte bancario");
  cambiar(screen.getByLabelText("Semilla"), "-1");
  expect(screen.getByRole("alert").textContent).toMatch(/entero/);
  cambiar(screen.getByLabelText("Semilla"), "7");
  click("Preparar reproducción");
  click("Avanzar un evento");
  expect(screen.getByText(/Saldo 1/)).toBeTruthy();
  click("Reanudar");
  click("Capacidad");
  click("Corte bancario");
  expect(screen.getByText(/En pausa/)).toBeTruthy();
  click("Reiniciar");
  expect(screen.getByText(/Historial · 0/)).toBeTruthy();
  click("Volver a parámetros");
  expect(screen.getByLabelText("Semilla").value).toBe("7");
});

test("T13 · al corte se procesan ambos hitos antes del dictamen", () => {
  click(preparar);
  click("Corte bancario");
  cambiar(screen.getByLabelText("Hora de Envío"), "15:00");
  click("Preparar reproducción");
  for (const n of [1, 2]) {
    click("Avanzar un evento");
    expect(screen.getByLabelText("Historial de eventos").children).toHaveLength(
      n,
    );
    expect(screen.getByText(/15:00 · En pausa/)).toBeTruthy();
    expect(screen.getByText(/Dictamen pendiente/)).toBeTruthy();
  }
  click("Avanzar un evento");
  expect(screen.getByText(/Cumple al corte/)).toBeTruthy();
});
test("T13 · reproducción automática y reinicio a 4x", () => {
  vi.useFakeTimers();
  try {
    click(preparar);
    click("Corte bancario");
    click("Preparar reproducción");
    const historial = () =>
      screen.getByLabelText("Historial de eventos").textContent;
    const avanzar = (ms) =>
      act(() => {
        vi.advanceTimersByTime(ms);
      });
    click("Iniciar");
    click("Pausar");
    avanzar(20000);
    expect(historial()).toBe("");
    click("Iniciar");
    for (const ms of [1000, 5000, 0, 10000]) avanzar(ms);
    const original = historial();
    expect(original).toMatch(/Conciliación/);
    click("Reiniciar");
    expect(historial()).toBe("");
    cambiar(screen.getByLabelText("Velocidad"), "4");
    click("Iniciar");
    for (const ms of [250, 1250, 0, 2500]) avanzar(ms);
    expect(historial()).toBe(original);
  } finally {
    vi.useRealTimers();
  }
});
test("T13 · reiniciar también limpia la restauración del canal", () => {
  click(preparar);
  click("Corte bancario");
  click("Solo envío");
  click("Preparar reproducción");
  for (const vuelta of [1, 2]) {
    click("Avanzar un evento");
    click("Avanzar un evento");
    expect(screen.getByText(/Reenvío automático bloqueado/)).toBeTruthy();
    const canal = screen.getByRole("checkbox", {
      name: /Simular restablecimiento/,
    });
    expect(canal.checked).toBe(false);
    fireEvent.click(canal);
    click("Reiniciar");
  }
});

test.each([true, false])(
  "HU-06 conserva el avance parcial al acelerar, pausa=%s",
  (pausa) => {
    vi.useFakeTimers();
    try {
      click(preparar);
      click("Corte bancario");
      click("Preparar reproducción");
      click("Iniciar");
      const avanzar = (ms) =>
        act(() => {
          vi.advanceTimersByTime(ms);
        });
      const total = () =>
        screen.getByLabelText("Historial de eventos").children.length;
      avanzar(1000);
      avanzar(2000);
      if (pausa) {
        click("Pausar");
        avanzar(9000);
      }
      cambiar(screen.getByLabelText("Velocidad"), "4");
      if (pausa) click("Reanudar");
      avanzar(749);
      expect(total()).toBe(1);
      avanzar(1);
      expect(total()).toBe(2);
    } finally {
      vi.useRealTimers();
    }
  },
);
test("HU-06 reiniciar y avanzar manualmente descartan esperas parciales", () => {
  vi.useFakeTimers();
  try {
    click(preparar);
    click("Corte bancario");
    click("Preparar reproducción");
    const avanzar = (ms) =>
      act(() => {
        vi.advanceTimersByTime(ms);
      });
    const total = () =>
      screen.getByLabelText("Historial de eventos").children.length;
    click("Iniciar");
    avanzar(800);
    click("Reiniciar");
    click("Iniciar");
    avanzar(999);
    expect(total()).toBe(0);
    click("Pausar");
    click("Avanzar un evento");
    click("Reanudar");
    avanzar(4999);
    expect(total()).toBe(1);
    avanzar(1);
    expect(total()).toBe(2);
  } finally {
    vi.useRealTimers();
  }
});
