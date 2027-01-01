import type { Borrador, FlujoEjecutable, ValidarFlujo } from "./flujo";

// Volver a validar al inicio. No aceptar un resultado de una revisión anterior.
export function prepararSimulacion(
  actual: Borrador,
  validar: ValidarFlujo,
  entregar: (flujo: FlujoEjecutable) => void,
) {
  const resultado = validar(actual);
  if (resultado.valido) entregar(resultado.flujo);
  return resultado;
}
