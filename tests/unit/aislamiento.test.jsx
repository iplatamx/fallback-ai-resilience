import { expect, test, vi } from "vitest";
import {
  ejecutarLocal,
  verificarRed,
  ejecutarEtapas,
} from "../../scripts/editor-aislado.mjs";
const lo = [{ address: "127.0.0.1", internal: true }];
test("solo acepta la interfaz local", () => {
  expect(() => verificarRed({ lo })).not.toThrow();
  for (const red of [
    {},
    { lo: [] },
    { lo, eth0: [] },
    { lo: [...lo, { address: "192.0.2.1", internal: false }] },
  ])
    expect(() => verificarRed(red)).toThrow(/Aislamiento/);
});
test("sin Docker no intenta arrancar un navegador", () => {
  const run = vi.fn(() => ({ status: 1 }));
  expect(() => ejecutarLocal(run)).toThrow(/Docker/);
  expect(run).toHaveBeenCalledTimes(1);
});
test("el contenedor exige aislamiento y no descarga imágenes", () => {
  const run = vi.fn(() => ({ status: 0 }));
  expect(ejecutarLocal(run)).toBe(0);
  const args = run.mock.calls[1][1];
  expect(args).toEqual(
    expect.arrayContaining([
      "--network=none",
      "--pull=never",
      "--cap-drop=ALL",
    ]),
  );
  expect(
    args
      .filter((s) => s.startsWith("type=bind"))
      .every((s) => s.endsWith(",readonly")),
  ).toBe(true);
});

test("prepara la base y después construye y ejecuta sin red", () => {
  const run = vi.fn(() => ({ status: 0 }));
  expect(ejecutarLocal(run, true)).toBe(0);
  const [, base, editor, prueba] = run.mock.calls.map((c) => c[1]);
  expect(base).toContain("scripts/base.Dockerfile");
  expect(editor).toEqual(
    expect.arrayContaining([
      "--network=none",
      "--pull=false",
      "scripts/editor.Dockerfile",
    ]),
  );
  expect(prueba).toEqual(
    expect.arrayContaining(["run", "--network=none", "--pull=never"]),
  );
});
test.each([2, 3])(
  "si falla la construcción en llamada %i no lanza Edge",
  (n) => {
    let i = 0;
    const run = vi.fn(() => ({ status: ++i === n ? 9 : 0 }));
    expect(ejecutarLocal(run, true)).toBe(9);
    expect(run).toHaveBeenCalledTimes(n);
  },
);

test("T14 usa la imagen existente y conserva la red aislada", () => {
  const run = vi.fn(() => ({ status: 0 }));
  expect(ejecutarLocal(run, false, true)).toBe(0);
  expect(run).toHaveBeenCalledTimes(2);
  expect(run.mock.calls[1][1]).toEqual(
    expect.arrayContaining([
      "run",
      "--network=none",
      "--pull=never",
      "--interno",
      "--integral",
    ]),
  );
});
test("T14 ejecuta los controles en orden y mantiene el modo de T13", () => {
  const run = vi.fn(() => ({ status: 0 }));
  expect(ejecutarEtapas(run, true)).toBe(0);
  expect(ejecutarEtapas(run, false)).toBe(0);
  expect(run.mock.calls.map((c) => c[1].at(-1))).toEqual([
    "build",
    "test:l2",
    "test:editor",
    "test:editor",
  ]);
  expect(run.mock.calls.every((c) => c[1].includes("--offline"))).toBe(true);
});
test.each([2, null])(
  "T14 se detiene al fallar Vitest con estado %s",
  (status) => {
    const run = vi
      .fn()
      .mockReturnValueOnce({ status: 0 })
      .mockReturnValue({ status });
    expect(ejecutarEtapas(run, true)).toBe(status ?? 1);
    expect(run).toHaveBeenCalledTimes(2);
  },
);
