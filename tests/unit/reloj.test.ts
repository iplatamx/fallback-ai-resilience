import { expect, test } from "vitest";
import { iniciarReloj } from "../../src/simulation/reloj";

const eventos = [
  { id: "confirmación", minuto: 60 },
  { id: "registro", minuto: 60 },
  { id: "envío", minuto: 55 },
  { id: "conciliación", minuto: 70 },
];

test("RF-02-AC-5 conserva la pausa y consume solo el primer empate", () => {
  const r = iniciarReloj(eventos);
  expect(r.minuto).toBe(0);
  expect(r.avanzar()?.id).toBe("envío");
  expect(r.minuto).toBe(55);
  r.pausar();
  expect(r.avanzar()).toBeUndefined();
  expect(r.paso()?.id).toBe("confirmación");
  expect(r.minuto).toBe(60);
  expect(r.pausado).toBe(true);
  expect(r.historial.map((e) => e.secuencia)).toEqual([2, 0]);
  expect(r.pendientes.map((e) => e.secuencia)).toEqual([1, 3]);
  expect(r.quedanEventosHasta(60)).toBe(true);
  expect(r.paso()?.id).toBe("registro");
  expect(r.minuto).toBe(60);
  expect(r.quedanEventosHasta(60)).toBe(false);
  r.reanudar();
  expect(r.avanzar()?.id).toBe("conciliación");
  expect(r.avanzar()).toBeUndefined();
  expect(r.minuto).toBe(70);
  expect(r.quedanEventosHasta(70)).toBe(false);
});
test("la cola vacía no inventa eventos", () => {
  const r = iniciarReloj([]);
  expect(() => r.paso()).toThrow(/Pausa/);
  r.pausar();
  expect(r.paso()).toBeUndefined();
  expect(r.pausado).toBe(true);
  expect(r.historial).toEqual([]);
  expect(r.minuto).toBe(0);
});
test("cada reloj conserva su propia secuencia y sus datos", () => {
  const entrada = [{ id: "A", minuto: 0 }];
  const a = iniciarReloj(entrada),
    b = iniciarReloj(entrada);
  entrada[0]!.minuto = 80;
  a.pendientes.pop();
  expect(a.avanzar()?.minuto).toBe(0);
  a.historial.pop();
  expect(a.historial).toHaveLength(1);
  expect(b.siguiente?.minuto).toBe(0);
  expect(b.historial).toEqual([]);
});
test.each([-1, NaN, Infinity])("rechaza tiempo inválido %s", (minuto) => {
  expect(() => iniciarReloj([{ id: "A", minuto }])).toThrow(RangeError);
  expect(() => iniciarReloj([]).quedanEventosHasta(minuto)).toThrow(RangeError);
});
