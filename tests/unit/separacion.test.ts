import { expect, it, vi } from "vitest";
import { prepararSimulacion } from "../../src/models/prepararSimulacion";
import { validarFlujo } from "../../src/models/validarFlujo";
import type { Funciones } from "../../src/models/flujo";

const pago = (funciones?: Funciones) => ({
  tareas: [{ id: "autorizar", metodo: "manual" as const, revisionHumana: true,
    rutas: [], ...(funciones ? { funciones } : {}) }],
});

it("RD-03 · revalidar antes de entregar al motor", () => {
  const funciones = { ejecuta: "Persona A", autoriza: "Persona B" };
  const actual = pago(funciones);
  expect(validarFlujo(actual).valido).toBe(true);
  funciones.autoriza = funciones.ejecuta;
  const entregar = vi.fn();
  expect(prepararSimulacion(actual, validarFlujo, entregar).valido).toBe(false);
  expect(entregar).not.toHaveBeenCalled();
});

it("RD-03 · bloquea asignaciones ausentes o ajenas al piloto", () => {
  expect(validarFlujo(pago()).valido).toBe(false);
  expect(validarFlujo(pago({ ejecuta: "Persona A", autoriza: "IA" })).valido).toBe(false);
});
