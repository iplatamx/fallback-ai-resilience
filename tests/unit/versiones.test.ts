import { expect, it } from "vitest";
import { validarFlujo } from "../../src/models/validarFlujo";
import { crearHistorial } from "../../src/models/versiones";
import type { Perfil } from "../../src/models/permisos";

function flujo(id: string) {
  const resultado = validarFlujo({ tareas: [
    { id, metodo: "manual", revisionHumana: true, rutas: [] },
  ] });
  if (!resultado.valido) throw new Error(JSON.stringify(resultado.problemas));
  return resultado.flujo;
}
const agente: Perfil = { id: "IA", rol: "agente", procesos: ["P"] };
const responsable: Perfil = { id: "B", rol: "dueno", procesos: ["P"] };
const escenario = () => crearHistorial("P", "v1", flujo("original"));

it("AC-3 y RF-10-AC-1 · aprobación independiente y registro ordenado", () => {
  const h = escenario();
  h.proponer(agente, "v2", flujo("nueva"), "10:00");
  expect(h.evaluarAprobacion(responsable, "v2").permitido).toBe(true);
  expect(h.consultar()).toMatchObject({ vigente: "v1", eventos: [{ accion: "proponer" }] });
  h.aprobar(responsable, "v2", "10:01");
  expect(h.consultar()).toMatchObject({
    vigente: "v2", pendientes: [],
    aprobadas: [{ id: "v1", flujo: flujo("original") }, { id: "v2", anterior: "v1", flujo: flujo("nueva") }],
    eventos: [
      { responsable: "IA", fechaSimulada: "10:00", version: "v2", permitido: true },
      { responsable: "B", fechaSimulada: "10:01", vigenteAntes: "v1", vigenteDespues: "v2", permitido: true },
    ],
  });
  expect(h.aprobar(responsable, "v2", "10:02").permitido).toBe(false);
  expect(h.consultar().aprobadas).toHaveLength(2);
});

it("AC-1 · el agente no activa su propia propuesta", () => {
  expect(() => crearHistorial(" ", "v1", flujo("original"))).toThrow();
  const h = escenario();
  h.proponer(agente, "v2", flujo("nueva"), "10:00");
  const antes = h.consultar();
  expect(h.aprobar(agente, "v2", "10:01")).toMatchObject({
    permitido: false, motivo: "Autoaprobación prohibida",
  });
  const despues = h.consultar();
  expect(despues.vigente).toBe("v1");
  expect(despues.aprobadas).toEqual(antes.aprobadas);
  expect(despues.pendientes).toEqual([{ ...antes.pendientes[0], id: "v2" }]);
  expect(despues.eventos.at(-1)).toMatchObject({
    responsable: "IA", version: "v2", permitido: false,
    vigenteAntes: "v1", vigenteDespues: "v1",
  });
});

it("AC-2 y AC-3 · rechazos conservan el modelo y la propuesta", () => {
  const h = escenario();
  h.proponer({ ...agente, id: "A", rol: "analista" }, "v2", flujo("nueva"), "10:00");
  for (const perfil of [{ ...responsable, id: "A" },
    { ...responsable, procesos: ["Q"] }, { ...agente, id: "IA2" }]) {
    const rechazo = h.aprobar(perfil, "v2", "10:01");
    expect(rechazo.permitido).toBe(false);
    expect(rechazo.motivo).toBeTruthy();
    rechazo.motivo = "alterado";
  }
  const copia = h.consultar();
  copia.eventos.length = 0;
  copia.pendientes[0]!.autor = "B";
  expect(h.consultar().eventos.slice(1).map(e => e.motivo)).toEqual([
    "Autoaprobación prohibida", "Proceso fuera de ámbito", "El rol no permite esta acción",
  ]);
  expect(h.consultar()).toMatchObject({ vigente: "v1", pendientes: [{ autor: "A" }] });
  expect(h.aprobar(responsable, "v2", "10:02").permitido).toBe(true);
});

it("RF-09-AC-3 · B solo activa v2 dentro del ámbito de P y conserva el vínculo con v1", () => {
  const h = escenario();
  h.proponer(agente, "v2", flujo("nueva"), "10:00");
  const antes = h.consultar();
  expect(h.aprobar({ ...responsable, procesos: ["Q"] }, "v2", "10:01")).toMatchObject({
    permitido: false, motivo: "Proceso fuera de ámbito",
  });
  expect(h.consultar()).toMatchObject({
    vigente: "v1", aprobadas: antes.aprobadas, pendientes: antes.pendientes,
  });
  expect(h.aprobar(responsable, "v2", "10:02").permitido).toBe(true);
  const final = h.consultar();
  expect(final).toMatchObject({
    vigente: "v2", pendientes: [],
    aprobadas: [{ id: "v1", flujo: flujo("original") }, { id: "v2", anterior: "v1" }],
  });
  expect(final.eventos.slice(1)).toMatchObject([
    { responsable: "B", version: "v2", permitido: false, vigenteAntes: "v1", vigenteDespues: "v1" },
    { responsable: "B", version: "v2", permitido: true, vigenteAntes: "v1", vigenteDespues: "v2" },
  ]);
});

it("RF-09-AC-4 · sin autorización específica se conserva el modelo y se registra el rechazo", () => {
  const h = escenario();
  h.proponer(agente, "v2", flujo("nueva"), "10:00");
  const antes = h.consultar();
  const admin: Perfil = { id: "C", rol: "administrador", procesos: ["P"] };
  const intento = h.solicitarEliminacion(admin, "10:01");
  expect(intento).toMatchObject({
    responsable: "C", accion: "solicitar eliminación", permitido: false,
    motivo: "Falta autorización específica de Dirección", vigenteAntes: "v1", vigenteDespues: "v1",
  });
  expect(h.consultar()).toEqual({ ...antes, eventos: [...antes.eventos, intento] });
});

it("revalida la base al confirmar aunque la vista previa permitiera aprobar", () => {
  const h = escenario();
  for (const id of ["v2", "v3"]) h.proponer(agente, id, flujo(id), "10:00");
  expect(h.evaluarAprobacion(responsable, "v3").permitido).toBe(true);
  h.aprobar(responsable, "v2", "10:01");
  expect(h.aprobar(responsable, "v3", "10:02").motivo).toBe("La versión base cambió");
  expect(h.consultar().vigente).toBe("v2");
});

it("impide sustituir propuestas y proponer fuera de ámbito o como auditor", () => {
  const h = escenario();
  h.proponer(agente, "v2", flujo("nueva"), "10:00");
  for (const id of ["v1", " v2 ", " "])
    expect(h.proponer(agente, id, flujo("otra"), "10:01").permitido).toBe(false);
  expect(h.proponer({ ...agente, procesos: [] }, "v3", flujo("otra"), "10:02").permitido).toBe(false);
  expect(h.proponer({ ...agente, rol: "auditor" }, "v3", flujo("otra"), "10:03").permitido).toBe(false);
  expect(h.consultar().pendientes).toMatchObject([{ flujo: flujo("nueva") }]);
});
