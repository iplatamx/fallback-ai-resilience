import type { FlujoEjecutable } from "./flujo";
import { evaluarPermiso, type Perfil, type Solicitud } from "./permisos";

type Version = { id: string; flujo: FlujoEjecutable; anterior?: string };
type Propuesta = Version & { autor: string; anterior: string };
type Evento = {
  proceso: string;
  fechaSimulada: string;
  responsable: string;
  rol: Perfil["rol"];
  accion: "proponer" | "aprobar" | "rechazar" | "solicitar eliminación";
  version: string;
  vigenteAntes: string;
  vigenteDespues: string;
  permitido: boolean;
  motivo: string;
};

// HU-17. Cada escenario conserva versiones propias y entrega copias al lector.
export function crearHistorial(proceso: string, inicial: string, flujo: FlujoEjecutable) {
  if (!proceso.trim() || !inicial.trim()) throw new Error("Falta proceso o versión inicial");
  let vigente = inicial.trim();
  const aprobadas = new Map<string, Version>([[vigente, { id: vigente, flujo: structuredClone(flujo) }]]);
  const pendientes = new Map<string, Propuesta>();
  const eventos: Evento[] = [];

  function registrar(perfil: Perfil, fechaSimulada: string, accion: Evento["accion"],
    version: string, vigenteAntes: string, permitido: boolean, motivo: string) {
    const evento = { proceso, fechaSimulada, responsable: perfil.id, rol: perfil.rol,
      accion, version, vigenteAntes, vigenteDespues: vigente, permitido, motivo };
    eventos.push(evento);
    return { ...evento };
  }

  function proponer(perfil: Perfil, id: string, cambio: FlujoEjecutable, fecha: string) {
    const version = id.trim();
    const permiso = evaluarPermiso({ perfil, proceso, version, accion: "proponer" });
    if (!permiso.permitido)
      return registrar(perfil, fecha, "proponer", version, vigente, false, permiso.motivo);
    if (aprobadas.has(version) || pendientes.has(version))
      return registrar(perfil, fecha, "proponer", version, vigente, false, "Versión ya registrada");
    pendientes.set(version, { id: version, autor: perfil.id, anterior: vigente, flujo: structuredClone(cambio) });
    return registrar(perfil, fecha, "proponer", version, vigente, true, "Pendiente de revisión humana");
  }

  function revisar(perfil: Perfil, id: string) {
    const version = id.trim();
    const propuesta = pendientes.get(version);
    if (!propuesta) return { permitido: false, motivo: "Sin propuesta pendiente" };
    const permiso = evaluarPermiso({ perfil, proceso, version, accion: "aprobar", autor: propuesta.autor });
    if (!permiso.permitido) return permiso;
    if (propuesta.anterior !== vigente) return { permitido: false, motivo: "La versión base cambió" };
    return { ...permiso, propuesta };
  }

  function decidir(perfil: Perfil, id: string, fecha: string, accion: "aprobar" | "rechazar") {
    const antes = vigente;
    const decision = revisar(perfil, id);
    if (decision.permitido && "propuesta" in decision) {
      if (accion === "aprobar") {
        vigente = decision.propuesta.id;
        aprobadas.set(vigente, decision.propuesta);
      }
      pendientes.delete(decision.propuesta.id);
    }
    return registrar(perfil, fecha, accion, id.trim(), antes, decision.permitido, decision.motivo);
  }

  return {
    proponer,
    // Solo evalúa y registra la solicitud sobre la versión vigente.
    solicitarEliminacion(perfil: Perfil, fecha: string, delegacion?: Solicitud["delegacion"]) {
      const permiso = evaluarPermiso({
        perfil, proceso, version: vigente, accion: "eliminar", ...(delegacion && { delegacion }),
      });
      return registrar(perfil, fecha, "solicitar eliminación", vigente, vigente, permiso.permitido, permiso.motivo);
    },
    aprobar: (perfil: Perfil, id: string, fecha: string) => decidir(perfil, id, fecha, "aprobar"),
    rechazar: (perfil: Perfil, id: string, fecha: string) => decidir(perfil, id, fecha, "rechazar"),
    evaluarAprobacion(perfil: Perfil, id: string) {
      const { permitido, motivo } = revisar(perfil, id);
      return { permitido, motivo };
    },
    consultar: () => structuredClone({
      vigente, aprobadas: [...aprobadas.values()], pendientes: [...pendientes.values()], eventos,
    }),
  };
}
