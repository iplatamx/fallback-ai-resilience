import { expect, it } from "vitest";
import {
  informarCorte,
  evaluarCorte,
  type Hito,
} from "../../src/simulation/corte";

// 14:00 como origen del reloj simulado.
const piloto = {
  corteMinuto: 60,
  tiempos: { envio: 55, confirmacion: 60, conciliacion: 70 },
};

it("RF-02-AC-3 aplica la confirmación positiva por defecto y conserva los tiempos", () => {
  expect(evaluarCorte(piloto)).toEqual({
    corteMinuto: 60,
    hito: "confirmacion",
    cumple: true,
    detalle: {
      envio: { estado: "puntual", minuto: 55 },
      confirmacion: { estado: "puntual", minuto: 60 },
      conciliacion: { estado: "tardio", minuto: 70 },
    },
  });
});

for (const hito of ["envio", "confirmacion", "conciliacion"] as const) {
  it("RF-02-AC-3 compara " + hito + " antes, en y después del corte", () => {
    expect(evaluarCorte({ ...piloto, hito }).cumple).toBe(
      hito !== "conciliacion",
    );
    const minuto = piloto.tiempos[hito];
    for (const diferencia of [-1, 0, 1]) {
      expect(
        evaluarCorte({ ...piloto, hito, corteMinuto: minuto + diferencia })
          .cumple,
      ).toBe(diferencia >= 0);
    }
  });
}

it("RF-02-AC-4 distingue envío puntual y confirmación ausente", () => {
  const caso = { corteMinuto: 60, tiempos: { envio: 55 } };
  expect(evaluarCorte(caso).cumple).toBe(false);
  expect(evaluarCorte({ ...caso, hito: "envio" })).toMatchObject({
    cumple: true,
    detalle: {
      confirmacion: { estado: "pendiente" },
      conciliacion: { estado: "pendiente" },
    },
  });
});

it("distingue minuto cero de ausencia de registro", () => {
  expect(
    evaluarCorte({ corteMinuto: 0, tiempos: { confirmacion: 0 } }).cumple,
  ).toBe(true);
  expect(evaluarCorte({ corteMinuto: 0, tiempos: {} }).cumple).toBe(false);
});

it.each([-1, 0.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])(
  "rechaza minutos inválidos %s",
  (valor) => {
    expect(() => evaluarCorte({ ...piloto, corteMinuto: valor })).toThrow(
      RangeError,
    );
    expect(() =>
      evaluarCorte({ ...piloto, tiempos: { envio: valor } }),
    ).toThrow(RangeError);
  },
);

it("rechaza un hito ajeno al contrato", () => {
  expect(() => evaluarCorte({ ...piloto, hito: "otro" as Hito })).toThrow(
    /Hito/,
  );
});

it.each(["envio", "confirmacion", "conciliacion"] as const)(
  "RD-02 · no reenviar por %s",
  (hito) => {
    for (const tiempos of [{ envio: 55 }, { envio: 55, confirmacion: 61 }])
      expect(informarCorte({ tiempos, corteMinuto: 60, hito })).toMatchObject({
        inciertoAlCorte: true,
        reenvioAutomatico: false,
      });
    expect(informarCorte({ ...piloto, hito }).inciertoAlCorte).toBe(false);
  },
);
