import { useEffect, useReducer, useRef, useState } from "react";
import type { FlujoEjecutable } from "../models/flujo";
import { elegible, iniciarSupervision, perfiles } from "../simulation/supervision";

export function Supervision({ flujo, nombres, visible, cerrar }: {
  flujo: FlujoEjecutable;
  nombres: Map<string, string>;
  visible: boolean;
  cerrar: () => void;
}) {
  const tareas = flujo.tareas.filter(elegible);
  const [id, elegir] = useState(tareas.find(t => t.id === "validar")?.id ?? tareas[0]?.id);
  const [sesion, guardar] = useState<ReturnType<typeof iniciarSupervision>>();
  const [persona, seleccionar] = useState("Agente");
  const [velocidad, acelerar] = useState(1);
  const [activo, ejecutar] = useState(false);
  const consumido = useRef(0);
  const [, actualizar] = useReducer(n => n + 1, 0);
  const perfil = perfiles.find(p => p.id === persona)!;
  const datos = sesion?.consultar();
  const estado = datos?.estado ?? "Lista";
  const pendiente = estado === "Pendiente de revisión";
  const disponible = estado === "Lista" || estado === "Aprobada";
  useEffect(() => {
    if (!visible || !disponible) {
      ejecutar(false);
      return;
    }
    if (!activo || !sesion) return;
    const inicio = performance.now();
    let completado = false;
    const timer = setTimeout(() => {
      completado = true;
      consumido.current = 0;
      sesion.avanzar();
      ejecutar(false);
    }, Math.max(0, 1000 - consumido.current) / velocidad);
    return () => {
      clearTimeout(timer);
      if (!completado) consumido.current += (performance.now() - inicio) * velocidad;
    };
  }, [activo, disponible, sesion, velocidad, visible]);
  useEffect(() => {
    if (!sesion) consumido.current = 0;
  }, [sesion]);

  function avanzar(automatico: boolean) {
    if (!id || !disponible) return;
    const corrida = sesion ?? iniciarSupervision(flujo, id);
    guardar(corrida);
    if (automatico) ejecutar(true);
    else {
      consumido.current = 0;
      corrida.avanzar();
      actualizar();
    }
  }
  return (
    <>
      <p>Ensaya delegar una tarea manual a un agente con revisión humana obligatoria.
        La decisión solo afecta esta simulación. El borrador y los pagos quedan intactos.</p>
      {!id ? <p>No hay tareas manuales sin autorización de pago.</p> : (
        <section className="reloj" aria-label="Supervisión de la propuesta">
          <div className="fila">
            <strong role="status">{activo ? "En curso" : estado}</strong>
            <span className="sello">Minuto {datos?.minuto ?? 0} · Vigente {datos?.vigente ?? "v1"}</span>
          </div>
          <label>Tarea del ensayo
            <select value={id} disabled={!!sesion} onChange={e => elegir(e.target.value)}>
              {tareas.map(t => <option key={t.id} value={t.id}>{nombres.get(t.id) ?? t.id}</option>)}
            </select>
          </label>
          <div className="mandos">
            <button type="button" className="primario" disabled={!disponible}
              onClick={() => activo ? ejecutar(false) : avanzar(true)}>
              {activo ? "Pausar ensayo" : estado === "Lista" ? "Iniciar ensayo" : "Reanudar ensayo"}
            </button>
            <button type="button" disabled={!disponible || activo} onClick={() => avanzar(false)}>Avanzar tarea</button>
            <select aria-label="Velocidad del ensayo" value={velocidad} onChange={e => acelerar(Number(e.target.value))}>
              <option value="1">1×</option><option value="4">4×</option>
            </select>
            <button type="button" onClick={() => {
              ejecutar(false);
              guardar(undefined);
              seleccionar("Agente");
            }}>Reiniciar ensayo</button>
          </div>
          {pendiente && sesion && (
            <>
              <h3>Propuesta v2 · {nombres.get(id) ?? id}</h3>
              <p>Manual → Agente con revisión humana. El dueño del proceso o la Dirección pueden decidir dentro de su ámbito.</p>
              <label>Perfil simulado
                <select value={persona} onChange={e => seleccionar(e.target.value)}>
                  {perfiles.map((p, i) => <option key={p.id} value={p.id}>
                    {p.id} · {["IA", "Analista", "Dueño del proceso", "Dirección", "Dueño de otro proceso"][i]}
                  </option>)}
                </select>
              </label>
              <p>{sesion.evaluar(perfil).motivo}</p>
              <div className="mandos">
                {(["aprobar", "rechazar"] as const).map(accion => (
                  <button type="button" key={accion} onClick={() => {
                    sesion.decidir(perfil, accion);
                    actualizar();
                  }}>{accion === "aprobar" ? "Aprobar propuesta" : "Rechazar propuesta"}</button>
                ))}
              </div>
            </>
          )}
          {estado === "Aprobada" && <p>Versión v2 activa. Reanuda el ensayo para terminar la tarea.</p>}
          {estado === "Rechazada" && <p>Se conserva v1. Reinicia para ensayar otra decisión.</p>}
          <ol aria-label="Decisiones del ensayo">
            {datos?.eventos.map((e, i) => <li key={i}>
              {e.fechaSimulada} · {e.responsable} · {e.accion} {e.version} · {e.permitido ? e.motivo : "Bloqueado. " + e.motivo}
            </li>)}
          </ol>
        </section>
      )}
      <button type="button" onClick={cerrar}>Cerrar ensayo</button>
    </>
  );
}
