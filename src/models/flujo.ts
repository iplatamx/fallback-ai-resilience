// HU-01 · Proyección de Tarea y Ruta de OpenAPI 0.3.0, sin estado de la interfaz.
export type Ruta = {
  readonly condicion: string;
  readonly destino: string;
  /** Ausente si no se fija un límite. Cero impide el reintento. */
  readonly maxReintentos?: number;
};

export type RutaEditable = Omit<Ruta, "destino"> & { readonly destino?: string };

// RD-03 · Identidades humanas del piloto, independientes de los roles del modelo.
export const personasPiloto = ["Persona A", "Persona B", "Persona C"] as const;
export type Funciones = { readonly ejecuta: string; readonly autoriza: string };
export function errorFunciones(funciones?: Funciones) {
  if (!funciones || !personasPiloto.some(p => p === funciones.ejecuta) ||
      !personasPiloto.some(p => p === funciones.autoriza))
    return "Selecciona quién ejecuta y quién autoriza.";
  if (funciones.ejecuta === funciones.autoriza)
    return "Quien ejecuta no puede autorizar. Elige personas distintas.";
}

export type Tarea<R extends RutaEditable = Ruta> = {
  readonly id: string;
  readonly metodo: "manual" | "regla" | "ia" | "agente";
  readonly revisionHumana: boolean;
  readonly funciones?: Funciones;
  readonly rutas: readonly R[];
  readonly tasaHora?: number;
  readonly minutos?: number;
};

type Flujo<R extends RutaEditable> = {
  readonly tareas: readonly Tarea<R>[];
};

export type Borrador = Flujo<RutaEditable>;
export type FlujoCompleto = Flujo<Ruta>;

// T03 otorgará esta marca solo después de comprobar destinos, límites y ciclos.
// Tener todos los campos no basta para habilitar el motor.
declare const validado: unique symbol;
export type FlujoEjecutable = FlujoCompleto & { readonly [validado]: true };

export type Problema = {
  readonly tarea: string;
  readonly indiceRuta?: number;
  readonly motivo: string;
};

export type ResultadoValidacion =
  | { readonly valido: true; readonly flujo: FlujoEjecutable }
  | { readonly valido: false; readonly problemas: readonly [Problema, ...Problema[]] };

export type ValidarFlujo = (borrador: Borrador) => ResultadoValidacion;
