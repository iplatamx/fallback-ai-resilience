import { expect, it, vi } from "vitest";
import { prepararSimulacion } from "../../src/models/prepararSimulacion";
import { validarFlujo } from "../../src/models/validarFlujo";
import { conReintentos, sinDestino } from "./flujo.types";

it("T04 · la entrada directa rechaza un borrador inválido tras un inicio válido", () => {
  const recibir = vi.fn();
  expect(prepararSimulacion(conReintentos, validarFlujo, recibir).valido).toBe(
    true,
  );
  expect(recibir).toHaveBeenCalledWith(conReintentos);
  expect(recibir.mock.calls[0]?.[0]).not.toBe(conReintentos);
  expect(prepararSimulacion(sinDestino, validarFlujo, recibir).valido).toBe(
    false,
  );
  expect(recibir).toHaveBeenCalledTimes(1);
});
