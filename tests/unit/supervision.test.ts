import { expect, it } from "vitest";
import { validarFlujo } from "../../src/models/validarFlujo";
import { iniciarSupervision, perfiles } from "../../src/simulation/supervision";

function modelo() {
  const r = validarFlujo({ tareas: [
    { id: "validar", metodo: "manual", revisionHumana: false, rutas: [] },
  ] });
  if (!r.valido) throw new Error(r.problemas[0].motivo);
  return r.flujo;
}

it("RF-01-AC-4 · solo la revisión habilitada desbloquea la tarea", () => {
  const original = modelo();
  const s = iniciarSupervision(original, "validar");
  expect(s.decidir(perfiles[2]!, "aprobar")).toBeUndefined();
  s.avanzar();
  for (const p of [perfiles[0]!, perfiles[1]!, perfiles[4]!]) {
    expect(s.decidir(p, "aprobar")?.permitido).toBe(false);
    expect(s.decidir(p, "rechazar")?.permitido).toBe(false);
    expect(s.avanzar()).toBeUndefined();
    expect(s.consultar()).toMatchObject({ vigente: "v1", minuto: 1, estado: "Pendiente de revisión" });
  }
  s.decidir(perfiles[2]!, "aprobar");
  expect(s.consultar().aprobadas[1]?.flujo.tareas[0]).toMatchObject({ metodo: "agente", revisionHumana: true });
  expect(original).toEqual(modelo());
  expect(s.avanzar()?.minuto).toBe(2);
  expect(s.avanzar()).toBeUndefined();
});

it("T20 · rechazo definitivo sin activar ni reabrir la propuesta", () => {
  const s = iniciarSupervision(modelo(), "validar");
  s.avanzar();
  s.decidir(perfiles[3]!, "rechazar");
  expect(s.avanzar()).toBeUndefined();
  expect(s.decidir(perfiles[2]!, "aprobar")).toBeUndefined();
  expect(s.consultar()).toMatchObject({ vigente: "v1", estado: "Rechazada", pendientes: [] });
  expect(s.consultar().eventos.at(-1)?.accion).toBe("rechazar");
});

it("T20 · impide delegar la autorización del pago", () => {
  const r = validarFlujo({ tareas: [{ ...modelo().tareas[0]!, id: "autorizar",
    funciones: { ejecuta: "Persona A", autoriza: "Persona B" } }] });
  if (!r.valido) throw new Error(r.problemas[0].motivo);
  expect(() => iniciarSupervision(r.flujo, "autorizar")).toThrow(/manual/);
});
