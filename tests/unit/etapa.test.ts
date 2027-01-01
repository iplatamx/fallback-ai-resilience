import { describe, it, expect } from "vitest";
import { validarFlujo } from "../../src/models/validarFlujo";
import {
  simularEtapaLocal,
  type SolicitudEtapa,
} from "../../src/simulation/etapa";
import { conReintentos } from "./flujo.types";

function caso(tasa?: number, minutos?: number): SolicitudEtapa {
  const [{ tasaHora: _original, ...validar }, fin] = conReintentos.tareas;
  const resultado = validarFlujo({
    tareas: [
      {
        ...validar,
        ...(tasa === undefined ? {} : { tasaHora: tasa }),
        ...(minutos === undefined ? {} : { minutos }),
      },
      fin,
    ],
  });
  if (!resultado.valido) throw new Error("Ejemplo inválido");
  return {
    flujo: resultado.flujo,
    version: "AS-IS-1",
    tarea: "validar",
    lote: 100,
    corteMinuto: 60,
  };
}

describe("HU-04 · T05 · RF-02-AC-1", () => {
  it.each([
    [80, 60, 100, 80, 20],
    [120, 60, 100, 100, 0],
    [0, 60, 100, 0, 100],
    [80, 0, 100, 0, 100],
    [80, 60, 0, 0, 0],
    [81, 30, 100, 40, 60],
    [0.5, 120, 100, 1, 99],
    [0.29, 6000, 100, 29, 71],
    [1e-7, 60, 100, 0, 100],
    [1e22, 60, 100, 100, 0],
  ])(
    "tasa %s, minutos %s, lote %s → %s salidas y %s pendientes",
    async (tasaHora, corteMinuto, lote, salidas, pendientes) => {
      const r = await simularEtapaLocal({
        ...caso(tasaHora),
        lote,
        corteMinuto,
      });
      expect(r).toEqual({
        estado: "calculada",
        version: "AS-IS-1",
        tarea: "validar",
        corteMinuto,
        tasaHora,
        inicial: 0,
        entradas: lote,
        salidas,
        pendientes,
      });
      if (r.estado === "calculada")
        expect(r.inicial + r.entradas).toBe(r.salidas + r.pendientes);
    },
  );
  it("no sustituye la ausencia de tasa por cero", async () => {
    expect(await simularEtapaLocal(caso())).toEqual({
      estado: "sinEstimacion",
      motivo: "faltaTasa",
      version: "AS-IS-1",
      tarea: "validar",
      corteMinuto: 60,
    });
  });
  it("reproduce el resultado sin modificar la entrada", async () => {
    const entrada = caso(80);
    const original = structuredClone(entrada);
    expect(await simularEtapaLocal(entrada)).toEqual(
      await simularEtapaLocal(entrada),
    );
    expect(entrada).toEqual(original);
  });
  it.each([-1, NaN, Infinity])("rechaza tasa %s", async (tasa) => {
    await expect(simularEtapaLocal(caso(tasa))).rejects.toThrow(/tasa/);
  });
  it.each([
    [{ lote: -1 }, /lote/],
    [{ lote: 1.5 }, /lote/],
    [{ corteMinuto: -1 }, /corteMinuto/],
    [{ corteMinuto: NaN }, /corteMinuto/],
    [{ version: " " }, /versión/],
    [{ tarea: "otra" }, /inexistente/],
    [{ tarea: "fin" }, /manual/],
  ] as const)("rechaza parámetros incompatibles %o", async (datos, motivo) => {
    await expect(simularEtapaLocal({ ...caso(80), ...datos })).rejects.toThrow(
      motivo,
    );
  });
});

describe("HU-04 · T06 · RF-02-AC-2", () => {
  it.each([
    [0.75, 60, 80],
    [7, 7, 1],
    [7, 60, 8],
    [0.1, 1, 10],
    [0.25, 60, 100],
    [2, 0, 0],
  ])(
    "duración %s, corte %s → %s validadas",
    async (minutos, corteMinuto, salidas) => {
      expect(
        await simularEtapaLocal({ ...caso(undefined, minutos), corteMinuto }),
      ).toEqual({
        estado: "calculada",
        version: "AS-IS-1",
        tarea: "validar",
        corteMinuto,
        inicial: 0,
        entradas: 100,
        tasaHora: 60 / minutos,
        minutosPorFactura: minutos,
        salidas,
        pendientes: 100 - salidas,
      });
    },
  );
  it.each([0, 50])(
    "respeta la tasa explícita %s aunque exista duración",
    async (tasaHora) => {
      expect(await simularEtapaLocal(caso(tasaHora, 0.75))).toMatchObject({
        estado: "calculada",
        tasaHora,
        salidas: tasaHora,
        pendientes: 100 - tasaHora,
      });
    },
  );
  it("identifica una duración cero sin inventar saldos", async () => {
    expect(await simularEtapaLocal(caso(undefined, 0))).toEqual({
      estado: "sinEstimacion",
      motivo: "duracionCero",
      version: "AS-IS-1",
      tarea: "validar",
      corteMinuto: 60,
    });
  });
  it.each([-1, NaN, Infinity, Number.MIN_VALUE])(
    "rechaza duración no utilizable %s",
    async (m) => {
      await expect(simularEtapaLocal(caso(undefined, m))).rejects.toThrow(
        RangeError,
      );
    },
  );
});
