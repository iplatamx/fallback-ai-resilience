import { describe, it, expect } from "vitest";
import type { RutaEditable } from "../../src/models/flujo";
import { validarFlujo } from "../../src/models/validarFlujo";
import { conReintentos, sinDestino } from "./flujo.types";

const tarea = (id: string, ...rutas: RutaEditable[]) => ({
  id,
  metodo: "manual" as const,
  revisionHumana: true,
  rutas,
});
const a = (destino: string) => ({ destino, condicion: "continuar" });
const fin = tarea("fin");

describe("HU-01 · T03", () => {
  it("RF-01-AC-1 admite excepción acotada y conserva una copia", () => {
    const resultado = validarFlujo(conReintentos);
    expect(resultado.valido).toBe(true);
    if (resultado.valido) {
      expect(resultado.flujo).toEqual(conReintentos);
      expect(resultado.flujo.tareas).not.toBe(conReintentos.tareas);
    }
  });
  it("RF-01-AC-2 señala la rama sin destino", () => {
    expect(validarFlujo(sinDestino)).toMatchObject({
      valido: false,
      problemas: [
        { tarea: "validar", indiceRuta: 1, motivo: "Selecciona un destino." },
      ],
    });
  });
  it.each([-1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])(
    "rechaza límite %s",
    (maxReintentos) => {
      expect(
        validarFlujo({
          tareas: [tarea("a", { ...a("fin"), maxReintentos }), fin],
        }),
      ).toMatchObject({
        valido: false,
        problemas: [{ motivo: expect.stringContaining("entero") }],
      });
    },
  );
  it("detecta el ciclo paralelo sin límite aun con salida y otro acotado", () => {
    expect(
      validarFlujo({
        tareas: [
          tarea("a", a("b"), a("fin")),
          tarea("b", { ...a("a"), maxReintentos: 2 }, a("c")),
          tarea("c", a("a")),
          fin,
        ],
      }),
    ).toMatchObject({
      valido: false,
      problemas: [
        { tarea: "c", indiceRuta: 0, motivo: expect.stringContaining("Ciclo") },
      ],
    });
  });
  it("cero desactiva solo el reintento", () => {
    expect(
      validarFlujo({
        tareas: [tarea("a", { ...a("a"), maxReintentos: 0 }, a("fin")), fin],
      }).valido,
    ).toBe(true);
  });
  it("un límite sin salida no es suficiente", () => {
    expect(
      validarFlujo({ tareas: [tarea("a", { ...a("a"), maxReintentos: 1 })] }),
    ).toMatchObject({
      valido: false,
      problemas: [{ tarea: "a", motivo: expect.stringContaining("final") }],
    });
  });
  it("acepta dos ramas convergentes", () => {
    expect(
      validarFlujo({
        tareas: [tarea("a", a("b"), a("fin")), tarea("b", a("fin")), fin],
      }).valido,
    ).toBe(true);
  });
  it("detecta destino inexistente y condición vacía", () => {
    expect(
      validarFlujo({ tareas: [tarea("a", { condicion: " ", destino: "x" })] }),
    ).toMatchObject({
      valido: false,
      problemas: [{ indiceRuta: 0 }, { indiceRuta: 0 }],
    });
  });
  it("rechaza borradores vacíos e identidades ambiguas", () => {
    for (const tareas of [[], [fin, fin], [tarea(" ")]])
      expect(validarFlujo({ tareas }).valido).toBe(false);
  });
  it("no agota la pila con 12000 etapas", () => {
    const tareas = Array.from({ length: 12000 }, (_, i) =>
      tarea(String(i), a(i === 11999 ? "fin" : String(i + 1))),
    );
    expect(validarFlujo({ tareas: [...tareas, fin] }).valido).toBe(true);
  });
});

it("CR-01 · separa dos componentes completos incluso con un enlace desactivado", () => {
  const tareas = [tarea("a", a("b")), tarea("b"), tarea("c", a("fin")), fin];
  expect(validarFlujo({ tareas })).toMatchObject({
    valido: false,
    problemas: [{ tarea: "c" }, { tarea: "fin" }],
  });
  expect(
    validarFlujo({
      tareas: [
        tarea("a", a("b"), { ...a("c"), maxReintentos: 0 }),
        ...tareas.slice(1),
      ],
    }).valido,
  ).toBe(false);
  expect(validarFlujo({ tareas: [fin] }).valido).toBe(true);
});
