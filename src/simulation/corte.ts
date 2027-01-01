// RF-02 · Una operación y una misma referencia temporal para todos los hitos.
const hitos = ["envio", "confirmacion", "conciliacion"] as const;
export type Hito = (typeof hitos)[number];

export type SolicitudCorte = Readonly<{
  corteMinuto: number;
  hito?: Hito;
  // Solo una confirmación positiva aporta un tiempo de cumplimiento.
  tiempos: Readonly<Partial<Record<Hito, number>>>;
}>;

function minutoValido(minuto: number, campo: string) {
  if (!Number.isSafeInteger(minuto) || minuto < 0)
    throw new RangeError(campo + " debe ser un minuto entero no negativo.");
}

export function evaluarCorte({
  corteMinuto,
  hito = "confirmacion",
  tiempos,
}: SolicitudCorte) {
  minutoValido(corteMinuto, "Corte");
  if (!hitos.includes(hito)) throw new RangeError("Hito desconocido.");

  function evaluar(nombre: Hito) {
    const minuto = tiempos[nombre];
    if (minuto === undefined) return { estado: "pendiente" } as const;
    minutoValido(minuto, nombre);
    return minuto <= corteMinuto
      ? ({ estado: "puntual", minuto } as const)
      : ({ estado: "tardio", minuto } as const);
  }

  const detalle = {
    envio: evaluar("envio"),
    confirmacion: evaluar("confirmacion"),
    conciliacion: evaluar("conciliacion"),
  };
  return {
    corteMinuto,
    hito,
    cumple: detalle[hito].estado === "puntual",
    detalle,
  } as const;
}

// RD-02. El estado del canal no constituye una autorización de reintento.
export function informarCorte(solicitud: SolicitudCorte) {
  const resultado = evaluarCorte(solicitud);
  const { envio, confirmacion } = resultado.detalle;
  const inciertoAlCorte =
    envio.estado === "puntual" && confirmacion.estado !== "puntual";
  return { ...resultado, inciertoAlCorte, reenvioAutomatico: false } as const;
}
