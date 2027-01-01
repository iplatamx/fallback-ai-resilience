import type { FlujoEjecutable } from "../models/flujo";

export type SolicitudEtapa = Readonly<{
  flujo: FlujoEjecutable;
  version: string;
  tarea: string;
  lote: number;
  corteMinuto: number;
}>;

export type ResultadoEtapa = Readonly<{
  version: string;
  tarea: string;
  corteMinuto: number;
}> &
  (
    | {
        readonly estado: "calculada";
        readonly tasaHora: number;
        readonly inicial: 0;
        readonly entradas: number;
        readonly salidas: number;
        readonly pendientes: number;
      }
    | { readonly estado: "sinEstimacion"; readonly motivo: "faltaTasa" }
  );

export type SimularEtapa = (entrada: SolicitudEtapa) => Promise<ResultadoEtapa>;

// Trabajar con la representación decimal de la tasa evita perder la última
// factura por redondeo binario. Dividir una sola vez al final del horizonte.
function capacidad(tasa: number, minutos: number): bigint {
  const [decimal, exponente = "0"] = tasa.toString().split("e");
  const [entera, fraccion = ""] = decimal!.split(".");
  const escala = fraccion.length - Number(exponente);
  const unidades = BigInt(entera! + fraccion) * BigInt(minutos);
  return escala < 0
    ? (unidades * 10n ** BigInt(-escala)) / 60n
    : unidades / (60n * 10n ** BigInt(escala));
}

// RF-02-AC-1: un lote al inicio, una etapa manual sin bloqueos ni saldo previo.
export const simularEtapaLocal: SimularEtapa = async ({
  flujo,
  version,
  tarea,
  lote,
  corteMinuto,
}) => {
  if (!version.trim()) throw new Error("Indica la versión del proceso.");
  for (const [nombre, valor] of [
    ["lote", lote],
    ["corteMinuto", corteMinuto],
  ] as const) {
    if (!Number.isSafeInteger(valor) || valor < 0)
      throw new RangeError(nombre + " debe ser un entero no negativo.");
  }
  const etapa = flujo.tareas.find((t) => t.id === tarea);
  if (!etapa) throw new Error("Tarea inexistente: " + tarea);
  if (etapa.metodo !== "manual")
    throw new Error("Se requiere una etapa manual.");
  const referencia = { version, tarea, corteMinuto };
  const { tasaHora } = etapa;
  if (tasaHora === undefined)
    return { ...referencia, estado: "sinEstimacion", motivo: "faltaTasa" };
  if (!Number.isFinite(tasaHora) || tasaHora < 0)
    throw new RangeError("La tasa por hora debe ser finita y no negativa.");
  const disponibles = capacidad(tasaHora, corteMinuto);
  const salidas = disponibles >= BigInt(lote) ? lote : Number(disponibles);
  return {
    ...referencia,
    estado: "calculada",
    tasaHora,
    inicial: 0,
    entradas: lote,
    salidas,
    pendientes: lote - salidas,
  };
};
