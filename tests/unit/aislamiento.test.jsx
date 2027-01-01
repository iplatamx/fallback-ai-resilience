import { expect, test, vi } from "vitest";
import { ejecutarLocal, verificarRed } from "../../scripts/editor-aislado.mjs";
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
