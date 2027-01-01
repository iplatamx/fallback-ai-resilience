import { expect, it } from "vitest";
import { simularLotes } from "../../src/simulation/lotes";
import { validarFlujo } from "../../src/models/validarFlujo";
import { conReintentos } from "./flujo.types";

const r = validarFlujo(conReintentos);
if (!r.valido) throw new Error("Flujo de prueba inválido");
const flujo = r.flujo;
const lotes = new Map([["validar", 100]]);
it("T07 · exige al menos un lote", async () => {
  await expect(simularLotes(flujo, new Map(), 60)).rejects.toThrow(/lote/);
});
it("T07 · distingue un lote cero de una omisión", async () => {
  await expect(
    simularLotes(flujo, new Map([["validar", 0]]), 60),
  ).resolves.toMatchObject([{ entradas: 0, salidas: 0, pendientes: 0 }]);
});
it.each([
  { pendientes: 21 },
  { pendientes: -1, salidas: 101 },
  { entradas: 99, salidas: 79 },
  { salidas: 80.5, pendientes: 19.5 },
  { version: "otra" },
  { tarea: "otra" },
  { corteMinuto: 45 },
])("RNF-04 · rechaza una respuesta inconsistente %o", async (cambio) => {
  await expect(
    simularLotes(flujo, lotes, 60, async (s) => ({
      version: s.version,
      tarea: s.tarea,
      corteMinuto: s.corteMinuto,
      estado: "calculada",
      tasaHora: 80,
      inicial: 0,
      entradas: 100,
      salidas: 80,
      pendientes: 20,
      ...cambio,
    })),
  ).rejects.toThrow(/Saldo|ajeno/);
});
