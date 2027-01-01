import type { Borrador, FlujoCompleto, FlujoEjecutable, RutaEditable } from "../../src/models/flujo";

const validar = {
  id: "validar", metodo: "manual", revisionHumana: true, tasaHora: 80,
} as const;
const salida = { condicion: "aceptada", destino: "fin" } as const;
const fin = { id: "fin", metodo: "regla", revisionHumana: false, rutas: [] } as const;
const excepcion = { condicion: "corregir", maxReintentos: 2 } as const;

// RF-01-AC-1: el ciclo acotado conserva una salida.
export const conReintentos = {
  tareas: [
    { ...validar, rutas: [salida, { ...excepcion, destino: "validar" }] },
    fin,
  ],
} as const satisfies Borrador;
const completo: FlujoCompleto = conReintentos;

// RF-01-AC-2: solo se retira el destino de la segunda rama.
export const sinDestino = {
  tareas: [{ ...validar, rutas: [salida, excepcion] }, fin],
} as const satisfies Borrador;

// Si el contrato admite por accidente alguno de estos casos, tsc debe fallar.
// @ts-expect-error La segunda rama sigue incompleta.
const incompleto: FlujoCompleto = sinDestino;
// @ts-expect-error El motor no acepta borradores incompletos.
const pendiente: FlujoEjecutable = sinDestino;
// @ts-expect-error Un flujo completo aún requiere validación de referencias y ciclos.
const sinRevisar: FlujoEjecutable = completo;
// @ts-expect-error Un límite textual no es un número.
const limiteTextual: RutaEditable = { ...salida, maxReintentos: "2" };
