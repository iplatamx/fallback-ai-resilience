import type { FlujoEjecutable, Tarea } from "../models/flujo";
import type { Perfil } from "../models/permisos";
import { validarFlujo } from "../models/validarFlujo";
import { crearHistorial } from "../models/versiones";
import { iniciarReloj } from "./reloj";

export const elegible = (t: Tarea) =>
  t.metodo === "manual" && t.id !== "autorizar" && !t.funciones;

const proceso = "Piloto";
export const perfiles: readonly Perfil[] = [
  { id: "Agente", rol: "agente", procesos: [proceso] },
  { id: "Persona A", rol: "analista", procesos: [proceso] },
  { id: "Persona B", rol: "dueno", procesos: [proceso] },
  { id: "Persona C", rol: "direccion", procesos: [proceso] },
  { id: "Persona D", rol: "dueno", procesos: ["Otro"] },
];

// RF-01-AC-4. Los dos eventos describen una sola tarea del escenario de revisión.
export function iniciarSupervision(flujo: FlujoEjecutable, tarea: string) {
  if (!flujo.tareas.some(t => t.id === tarea && elegible(t)))
    throw new Error("Selecciona una tarea manual sin autorización de pago.");
  const cambio = validarFlujo({
    tareas: flujo.tareas.map(t => t.id === tarea
      ? { ...t, metodo: "agente", revisionHumana: true } : t),
  });
  if (!cambio.valido) throw new Error(cambio.problemas[0].motivo);
  const propuesta = cambio.flujo;
  const historial = crearHistorial(proceso, "v1", flujo);
  const reloj = iniciarReloj([
    { id: "Propuesta terminada", minuto: 1 },
    { id: "Tarea reanudada", minuto: 2 },
  ]);
  reloj.pausar();
  let estado: "Lista" | "Pendiente de revisión" | "Aprobada" | "Rechazada" | "Finalizada" = "Lista";
  const fecha = () => "00:0" + reloj.minuto;
  function avanzar() {
    if (estado !== "Lista" && estado !== "Aprobada") return;
    const evento = reloj.paso();
    if (estado === "Lista") {
      historial.proponer(perfiles[0]!, "v2", propuesta, fecha());
      estado = "Pendiente de revisión";
    } else estado = "Finalizada";
    return evento;
  }
  return {
    avanzar,
    consultar: () => ({ ...historial.consultar(), estado, minuto: reloj.minuto, tarea }),
    evaluar: (perfil: Perfil) => historial.evaluarAprobacion(perfil, "v2"),
    decidir(perfil: Perfil, accion: "aprobar" | "rechazar") {
      if (estado !== "Pendiente de revisión") return;
      const intento = historial[accion](perfil, "v2", fecha());
      if (intento.permitido) estado = accion === "aprobar" ? "Aprobada" : "Rechazada";
      return intento;
    },
  };
}
