import { personasPiloto } from "./flujo";
import type {
  Borrador,
  FlujoEjecutable,
  Problema,
  ValidarFlujo,
} from "../models/flujo";

type Arco = { destino: string; indiceRuta: number };

// Un ciclo puede repetirse sin consumir ningún intento si sobrevive al
// retirar todas las rutas acotadas. DFS iterativo para flujos largos.
function detectarCiclos(grafo: Map<string, Arco[]>, problemas: Problema[]) {
  const vistos = new Set<string>();
  const activos = new Set<string>();
  for (const inicio of grafo.keys()) {
    if (vistos.has(inicio)) continue;
    const pila = [{ id: inicio, siguiente: 0 }];
    while (pila.length) {
      const actual = pila[pila.length - 1]!;
      vistos.add(actual.id);
      activos.add(actual.id);
      const arco = grafo.get(actual.id)![actual.siguiente++];
      if (!arco) {
        pila.pop();
        activos.delete(actual.id);
      } else if (activos.has(arco.destino)) {
        problemas.push({
          tarea: actual.id,
          indiceRuta: arco.indiceRuta,
          motivo:
            "Ciclo sin límite. Define un máximo de reintentos en el recorrido.",
        });
      } else if (!vistos.has(arco.destino)) {
        pila.push({ id: arco.destino, siguiente: 0 });
      }
    }
  }
}

// No hay un inicio declarado. La conectividad y la salida dirigida se validan por separado.
function detectarDesconexion(
  anteriores: Map<string, string[]>,
  problemas: Problema[],
) {
  const vecinos = new Map<string, string[]>();
  for (const id of anteriores.keys()) vecinos.set(id, []);
  for (const [destino, origenes] of anteriores) {
    for (const origen of origenes) {
      vecinos.get(destino)!.push(origen);
      vecinos.get(origen)!.push(destino);
    }
  }
  const vistos = new Set<string>();
  let principal = new Set<string>();
  for (const inicio of vecinos.keys()) {
    if (vistos.has(inicio)) continue;
    const grupo = new Set([inicio]);
    for (const id of grupo) {
      vistos.add(id);
      for (const vecino of vecinos.get(id)!) grupo.add(vecino);
    }
    if (grupo.size > principal.size) principal = grupo;
  }
  for (const tarea of vecinos.keys()) {
    if (!principal.has(tarea))
      problemas.push({
        tarea,
        motivo: "Tarea desconectada. Conecta este grupo al resto del flujo.",
      });
  }
}

export const validarFlujo: ValidarFlujo = (borrador: Borrador) => {
  const problemas: Problema[] = [];
  const sinLimite = new Map<string, Arco[]>();
  const anteriores = new Map<string, string[]>();
  const conSalida = new Set<string>();
  if (!borrador.tareas.length)
    problemas.push({ tarea: "Flujo", motivo: "Añade una tarea." });
  for (const { id, rutas, funciones } of borrador.tareas) {
    if (funciones || id === "autorizar") {
      if (!funciones || !personasPiloto.some(p => p === funciones.ejecuta) ||
          !personasPiloto.some(p => p === funciones.autoriza)) {
        problemas.push({ tarea: id, motivo: "Selecciona quién ejecuta y quién autoriza." });
      } else if (funciones.ejecuta === funciones.autoriza) {
        problemas.push({ tarea: id, motivo: "Quien ejecuta no puede autorizar. Elige personas distintas." });
      }
    }
    if (!id.trim() || sinLimite.has(id)) {
      problemas.push({
        tarea: id.trim() || "Flujo",
        motivo: "El identificador debe ser único y no estar vacío.",
      });
    }
    sinLimite.set(id, []);
    anteriores.set(id, []);
    if (rutas.length === 0) conSalida.add(id);
  }
  for (const { id, rutas } of borrador.tareas) {
    rutas.forEach(({ condicion, destino, maxReintentos }, indiceRuta) => {
      const error = (motivo: string) =>
        problemas.push({ tarea: id, indiceRuta, motivo });
      if (!condicion.trim()) error("Escribe una condición.");
      if (
        maxReintentos !== undefined &&
        (!Number.isSafeInteger(maxReintentos) || maxReintentos < 0)
      )
        error("Los reintentos deben ser un entero no negativo.");
      if (!destino?.trim()) error("Selecciona un destino.");
      else if (!anteriores.has(destino))
        error("La tarea de destino ya no existe.");
      else {
        if (maxReintentos !== 0) anteriores.get(destino)!.push(id);
        if (maxReintentos === undefined)
          sinLimite.get(id)!.push({ destino, indiceRuta });
      }
    });
  }
  if (!problemas.length) {
    detectarCiclos(sinLimite, problemas);
    // Una excepción acotada sin camino a una tarea final sigue sin salida.
    for (const destino of conSalida) {
      for (const origen of anteriores.get(destino)!) conSalida.add(origen);
    }
    if (!problemas.length) {
      for (const id of sinLimite.keys()) {
        if (!conSalida.has(id))
          problemas.push({
            tarea: id,
            motivo: "Falta una ruta hacia una tarea final.",
          });
      }
    }
  }
  if (!problemas.length) detectarDesconexion(anteriores, problemas);
  const [primero, ...resto] = problemas;
  if (primero) return { valido: false, problemas: [primero, ...resto] };
  return { valido: true, flujo: structuredClone(borrador) as FlujoEjecutable };
};
