import { test, expect } from "vitest";
import { iniciarCorrida } from "../../src/simulation/corrida";

const base = {
  proceso: "Pagos",
  caso: "P1",
  intento: 1,
  decision: "autorizar",
  resultado: "registrado",
  entradas: 0,
  salidas: 0,
};
const eventos = [
  { ...base, id: "A", minuto: 60, salidas: 60 },
  { ...base, id: "B", minuto: 60, salidas: 20 },
  { ...base, id: "C", minuto: 55, entradas: 100 },
];
test("RF-02-AC-6 reproduce tiempos, decisiones y saldos a 1x y 4x", () => {
  const r = iniciarCorrida(eventos, 0, 42);
  function reproducir(v: number) {
    const esperas: number[] = [];
    while (r.esperaMs(v) !== undefined) {
      esperas.push(r.esperaMs(v)!);
      r.avanzar();
    }
    return { esperas, historial: r.historial };
  }
  const normal = reproducir(1);
  expect(normal.esperas).toEqual([55000, 5000, 0]);
  expect(normal.historial.map((e) => [e.id, e.minuto, e.saldo])).toEqual([
    ["C", 55, 100],
    ["A", 60, 40],
    ["B", 60, 20],
  ]);
  r.reiniciar();
  expect(r.historial).toEqual([]);
  expect(r.saldo).toBe(0);
  const rapida = reproducir(4);
  expect(rapida.esperas).toEqual([13750, 1250, 0]);
  expect(rapida.historial).toEqual(normal.historial);
  expect(r.saldo).toBe(20);
  expect(r.avanzar()).toBeUndefined();
});
test("reinicio parcial restaura la instantánea y la cola sin compartir datos", () => {
  const entrada = eventos.map((e) => ({ ...e }));
  const r = iniciarCorrida(entrada, 5, 0);
  entrada[2]!.decision = "alterada";
  r.pausar();
  expect(r.esperaMs(1)).toBeUndefined();
  expect(r.avanzar()).toBeUndefined();
  expect(r.paso()?.saldo).toBe(105);
  r.reiniciar();
  expect([r.minuto, r.pausado, r.saldo, r.pendientes.length]).toEqual([
    0,
    false,
    5,
    3,
  ]);
  expect(r.quedanEventosHasta(55)).toBe(true);
  expect(r.avanzar()?.decision).toBe("autorizar");
  r.pausar();
  r.reanudar();
  expect(r.avanzar()?.saldo).toBe(45);
});
test("las demoras sintéticas se regeneran con la semilla inicial", () => {
  const lista = ["X", "Y", "Z"].map((id) => ({
    ...base,
    id,
    minuto: 0,
    demoraMaxima: 99,
  }));
  const r = iniciarCorrida(lista, 0, 42);
  expect(r.semilla).toBe(42);
  const cola = r.pendientes;
  expect(cola.map((e) => e.minuto)).toEqual([8, 25, 57]);
  r.avanzar();
  r.reiniciar();
  expect(r.pendientes).toEqual(cola);
  expect(r.avanzar()?.semilla).toBe(42);
  expect(iniciarCorrida(lista, 0, 43).pendientes).not.toEqual(cola);
});
test("rechaza semillas, saldos, instantes y velocidades inválidos", () => {
  expect(() => iniciarCorrida([], 0, 2 ** 32)).toThrow(RangeError);
  expect(() => iniciarCorrida([eventos[0]!], 0, 1)).toThrow(RangeError);
  expect(() =>
    iniciarCorrida([{ ...eventos[0]!, minuto: -1 }], 100, 1),
  ).toThrow(RangeError);
  expect(() => iniciarCorrida([], 0, 1).esperaMs(0)).toThrow(RangeError);
});
