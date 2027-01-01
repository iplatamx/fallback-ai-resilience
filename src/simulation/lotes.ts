import type { FlujoEjecutable } from "../models/flujo";
import { simularEtapaLocal, type SimularEtapa } from "./etapa";

export async function simularLotes(
  flujo: FlujoEjecutable,
  lotes: ReadonlyMap<string, number>,
  corteMinuto: number,
  motor: SimularEtapa = simularEtapaLocal,
) {
  if (!lotes.size) throw new Error("Indica el lote de al menos una tarea.");
  const version = "AS-IS-borrador";
  return Promise.all(
    Array.from(lotes, async ([tarea, lote]) => {
      const r = await motor({ flujo, version, tarea, lote, corteMinuto });
      if (
        r.tarea !== tarea ||
        r.version !== version ||
        r.corteMinuto !== corteMinuto
      )
        throw new Error("Resultado ajeno a la etapa solicitada.");
      if (
        r.estado === "calculada" &&
        (r.inicial !== 0 ||
          r.entradas !== lote ||
          ![r.salidas, r.pendientes].every(
            (n) => Number.isSafeInteger(n) && n >= 0,
          ) ||
          r.inicial + r.entradas !== r.salidas + r.pendientes)
      )
        throw new Error(
          "Saldo inconsistente en " + tarea + ". Revisa la corrida.",
        );
      return r;
    }),
  );
}
