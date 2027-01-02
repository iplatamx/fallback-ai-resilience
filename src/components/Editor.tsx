import { Simulacion, type Parametros } from "./Simulacion";
import { useState, useRef, useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  applyNodeChanges,
  BaseEdge,
  type EdgeProps,
  type NodeProps,
  type ReactFlowInstance,
  type Edge,
} from "@xyflow/react";
import {
  Play,
  Workflow,
  FileInput,
  FileCheck2,
  PenLine,
  ShieldCheck,
  Square,
  Plus,
  Trash2,
  Code2,
  X,
  GitBranch,
  UserRound,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { prepararSimulacion } from "../models/prepararSimulacion";
import { errorFunciones, personasPiloto } from "../models/flujo";
import type {
  FlujoEjecutable,
  RutaEditable,
  ValidarFlujo,
  ResultadoValidacion,
} from "../models/flujo";
import { inicial, nodo, aristas, borrador, type Nodo } from "./grafo";

const iconos: Record<string, typeof Square> = {
  recibir: FileInput,
  validar: FileCheck2,
  autorizar: ShieldCheck,
  corregir: PenLine,
};
function Tarjeta({ data, id }: NodeProps<Nodo>) {
  const Icono = iconos[id] ?? Square;
  const pendiente = data.tarea.rutas.some((r) => !r.destino);
  return (
    <div className={"tarjeta " + (data.activo ? "activa " : "") + id}>
      <Handle type="target" id="entrada" position={Position.Left} />
      <Handle type="source" id="salida" position={Position.Right} />
      <Handle
        type="source"
        id="abajo"
        position={Position.Bottom}
        style={{ left: "28%" }}
      />
      <Handle
        type="target"
        id="inferior"
        position={Position.Bottom}
        style={{ left: "72%" }}
      />
      <Handle
        type="target"
        id="superior"
        position={Position.Top}
        style={{ left: "28%" }}
      />
      <Handle
        type="source"
        id="arriba"
        position={Position.Top}
        style={{ left: "72%" }}
      />
      <div className="fila">
        <span className="icono">
          <Icono size={21} />
        </span>
        <strong>{data.nombre || id}</strong>
      </div>
      <small>
        <UserRound size={14} /> Manual {pendiente && <b>Sin destino</b>}
      </small>
    </div>
  );
}
function Ciclo({
  sourceX: x,
  sourceY: y,
  targetX: u,
  targetY: v,
  style,
  markerEnd,
  label,
}: EdgeProps) {
  return (
    <BaseEdge
      path={`M ${x} ${y} h 24 v -92 H ${u - 24} V ${v} H ${u}`}
      style={style}
      markerEnd={markerEnd ?? ""}
      label={label}
      labelX={(x + u) / 2}
      labelY={y - 92}
    />
  );
}
const nodeTypes = { tarea: Tarjeta };
const edgeTypes = { ciclo: Ciclo };
const encuadre = { padding: 0.14, maxZoom: 1.2 };
export function Editor({ validar }: { validar: ValidarFlujo }) {
  const [nodos, set] = useState(inicial);
  const [id, elegir] = useState("validar");
  const [revisado, marcar] = useState(false);
  const [preparado, establecer] = useState<FlujoEjecutable>();
  const [parametros, configurar] = useState<Parametros>({
    corte: "60",
    lotes: { validar: "100" },
  });
  const previo = useRef<HTMLDialogElement>(null);
  const estado = useMemo(() => validar(borrador(nodos)), [nodos, validar]);
  const nombres = useMemo(() => {
    const etiquetas = new Map(
      nodos.map((n) => [n.id, n.data.nombre.trim() || n.id]),
    );
    const claves = new Set<string>();
    const repetidas = new Set<string>();
    const clave = (nombre: string) =>
      nombre.normalize().toLocaleLowerCase("es");
    for (const nombre of etiquetas.values()) {
      const k = clave(nombre);
      if (claves.has(k)) repetidas.add(k);
      claves.add(k);
    }
    for (const [id, nombre] of etiquetas) {
      if (!repetidas.has(clave(nombre))) continue;
      let etiqueta = nombre + " [" + id + "]";
      while (claves.has(clave(etiqueta))) etiqueta += " [" + id + "]";
      etiquetas.set(id, etiqueta);
      claves.add(clave(etiqueta));
    }
    return etiquetas;
  }, [nodos]);
  function diagnostico(resultado: ResultadoValidacion) {
    if (resultado.valido) return "Flujo válido";
    return resultado.problemas
      .map((p) => {
        const nombre = nombres.get(p.tarea) ?? p.tarea;
        const ruta =
          p.indiceRuta === undefined ? "" : " · Ruta " + (p.indiceRuta + 1);
        return nombre + ruta + " · " + p.motivo;
      })
      .join(" / ");
  }
  function preparar() {
    prepararSimulacion(borrador(nodos), validar, (flujo) => {
      establecer(flujo);
      previo.current?.showModal();
    });
  }
  const contador = useRef(0);
  const ref = useRef<ReactFlowInstance<Nodo, Edge> | null>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const actual = nodos.find((n) => n.id === id);
  const funciones = actual?.data.tarea.funciones;
  const avisoPago = funciones && errorFunciones(funciones);
  function asignar(funcion: "ejecuta" | "autoriza", persona: string) {
    if (!funciones) return;
    const asignacion = { ...funciones, [funcion]: persona };
    cambiar(nodos.map(n => n.id !== id ? n : {
      ...n, data: { ...n.data, tarea: { ...n.data.tarea, funciones: asignacion } },
    }));
  }
  const rutas = actual?.data.tarea.rutas ?? [];
  const edges = aristas(nodos);
  function cambiar(ns: Nodo[]) {
    set(ns);
    marcar(false);
  }
  function guardar(origen: string, nuevas: readonly RutaEditable[]) {
    cambiar(
      nodos.map((n) =>
        n.id !== origen
          ? n
          : {
              ...n,
              data: { ...n.data, tarea: { ...n.data.tarea, rutas: nuevas } },
            },
      ),
    );
  }
  function editar(i: number, r: RutaEditable) {
    guardar(
      id,
      rutas.map((a, j) => (i === j ? r : a)),
    );
  }
  function ajustar() {
    requestAnimationFrame(() => void ref.current?.fitView(encuadre));
  }
  function agregar() {
    const num = ++contador.current;
    const nuevo = nodo(
      "tarea-" + num,
      "Tarea " + num,
      ((num - 1) % 3) * 350,
      540 + Math.floor((num - 1) / 3) * 230,
    );
    cambiar([...nodos, nuevo]);
    elegir(nuevo.id);
    ajustar();
  }
  function quitar() {
    const resto = nodos
      .filter((n) => n.id !== id)
      .map((n) => {
        const nuevas = n.data.tarea.rutas.map(({ destino, ...r }) =>
          destino === id || !destino ? r : { ...r, destino },
        );
        return {
          ...n,
          data: { ...n.data, tarea: { ...n.data.tarea, rutas: nuevas } },
        };
      });
    cambiar(resto);
    elegir(resto[0]?.id ?? "");
    ajustar();
  }
  return (
    <>
      <header>
        <Workflow size={27} />
        <b>FALLBACK</b>
        <span>Editor de procesos</span>
        <small>Datos sintéticos</small>
      </header>
      <div className="barra">
        <div>
          <h1>Validación de facturas</h1>
          <small>AS-IS · Borrador local en memoria</small>
        </div>
        <button onClick={() => modal.current?.showModal()}>
          <Code2 /> Ver modelo
        </button>
        <button onClick={agregar}>
          <Plus /> Nueva tarea
        </button>
        <button
          className="primario"
          disabled={!estado.valido}
          onClick={preparar}
          aria-describedby="estado-flujo"
        >
          <Play /> Preparar simulación
        </button>
      </div>
      <main>
        <section aria-label="Diagrama de tareas">
          <ReactFlow<Nodo, Edge>
            nodes={nodos.map((n) => ({
              ...n,
              data: {
                ...n.data,
                nombre: nombres.get(n.id)!,
                activo: n.id === id,
              },
            }))}
            edges={edges}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            onInit={(api) => {
              ref.current = api;
            }}
            fitView
            fitViewOptions={encuadre}
            minZoom={0.15}
            deleteKeyCode={null}
            onNodesChange={(changes) =>
              set((ns) => applyNodeChanges(changes, ns))
            }
            onNodeClick={(_, n) => elegir(n.id)}
            onEdgeClick={(_, e) => elegir(e.source)}
            onConnect={({ source, target }) => {
              const prev = nodos.find((n) => n.id === source)!.data.tarea.rutas;
              const vacia = prev.findIndex((r) => !r.destino);
              guardar(
                source,
                vacia < 0
                  ? [...prev, { condicion: "Continuar", destino: target }]
                  : prev.map((r, i) =>
                      i === vacia ? { ...r, destino: target } : r,
                    ),
              );
              elegir(source);
            }}
          >
            <Background gap={20} size={1.2} color="#c5d3df" />
            <Controls showInteractive={false} />
          </ReactFlow>
          <div className="leyenda">
            <span>{nodos.length} tareas</span>
            <span>{edges.length} conexiones</span>
            <span>
              <i />
              Con límite
            </span>
          </div>
        </section>
        <aside>
          <div
            id="estado-flujo"
            role="status"
            className={estado.valido ? "listo" : "bloqueado"}
          >
            {estado.valido ? (
              "Listo para preparar"
            ) : (
              <>
                <strong>Simulación bloqueada</strong>
                {diagnostico(estado)}
              </>
            )}
          </div>
          <div className="fila">
            <h2>Propiedades</h2>
            {actual && (
              <button
                aria-label="Eliminar tarea"
                className="solo"
                onClick={quitar}
              >
                <Trash2 />
              </button>
            )}
          </div>
          <label>
            Tarea seleccionada
            <select value={id} onChange={(e) => elegir(e.target.value)}>
              {nodos.map((n) => (
                <option key={n.id} value={n.id}>
                  {nombres.get(n.id)}
                </option>
              ))}
            </select>
          </label>
          {actual ? (
            <div key={id}>
              <label>
                Nombre visible
                <input
                  maxLength={45}
                  value={actual.data.nombre}
                  onChange={(e) =>
                    cambiar(
                      nodos.map((n) =>
                        n.id === id
                          ? {
                              ...n,
                              data: { ...n.data, nombre: e.target.value },
                            }
                          : n,
                      ),
                    )
                  }
                />
              </label>
              {funciones && (
                <div role="group" aria-label="Separación de funciones">
                  <div className="fila subtitulo">
                    <ShieldCheck />
                    <h3>Separación de funciones</h3>
                  </div>
                  <small>Elige dos personas distintas para el pago simulado.</small>
                  {(["ejecuta", "autoriza"] as const).map(funcion => (
                    <label key={funcion}>
                      {funcion === "ejecuta" ? "Ejecuta el pago" : "Autoriza el pago"}
                      <select
                        value={funciones[funcion]}
                        aria-invalid={!funciones[funcion] || funciones.ejecuta === funciones.autoriza}
                        aria-describedby={avisoPago ? "aviso-pago" : "estado-flujo"}
                        onChange={e => asignar(funcion, e.target.value)}
                      >
                        <option value="">Seleccionar persona</option>
                        {personasPiloto.map(p => <option key={p}>{p}</option>)}
                      </select>
                    </label>
                  ))}
                  {avisoPago && (
                    <p id="aviso-pago" className="bloqueado" role="alert">
                      {avisoPago}
                    </p>
                  )}
                </div>
              )}
              <div className="fila subtitulo">
                <GitBranch />
                <h3>Rutas de salida</h3>
                <span>{rutas.length}</span>
              </div>
              {rutas.map((r, i) => (
                <fieldset key={i}>
                  <div className="fila">
                    <strong>Ruta {i + 1}</strong>
                    <button
                      className="solo"
                      aria-label={"Eliminar ruta " + (i + 1)}
                      onClick={() =>
                        guardar(
                          id,
                          rutas.filter((_, j) => i !== j),
                        )
                      }
                    >
                      <X />
                    </button>
                  </div>
                  <label>
                    Condición
                    <input
                      value={r.condicion}
                      maxLength={32}
                      onChange={(e) =>
                        editar(i, { ...r, condicion: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Destino
                    <select
                      value={r.destino ?? ""}
                      onChange={(e) => {
                        const { destino, ...resto } = r;
                        editar(
                          i,
                          e.target.value
                            ? { ...resto, destino: e.target.value }
                            : resto,
                        );
                      }}
                    >
                      <option value="">Sin destino</option>
                      {nodos.map((n) => (
                        <option key={n.id} value={n.id}>
                          {nombres.get(n.id)}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="limite">
                    <RotateCcw /> Reintentos máx.
                    <input
                      type="number"
                      min={0}
                      step={1}
                      placeholder="—"
                      value={r.maxReintentos ?? ""}
                      onChange={(e) => {
                        const { maxReintentos, ...resto } = r;
                        const v = e.target.valueAsNumber;
                        if (!e.target.value) editar(i, resto);
                        else if (Number.isSafeInteger(v) && v >= 0)
                          editar(i, { ...resto, maxReintentos: v });
                      }}
                    />
                  </label>
                </fieldset>
              ))}
              <button
                className="anadir"
                onClick={() =>
                  guardar(id, [...rutas, { condicion: "Continuar" }])
                }
              >
                <Plus /> Añadir ruta
              </button>
            </div>
          ) : (
            <p>Crea una tarea para empezar.</p>
          )}
          <button onClick={() => marcar(true)}>
            Validar flujo <ArrowRight />
          </button>
          <output>{revisado && diagnostico(estado)}</output>
        </aside>
      </main>
      <dialog
        className="simulacion"
        ref={previo}
        aria-labelledby="titulo-previo"
        onClose={() => establecer(undefined)}
      >
        {preparado && (
          <Simulacion
            flujo={preparado}
            validar={validar}
            inicial={parametros}
            nombres={nombres}
            cerrar={() => previo.current?.close()}
            guardar={(modelo, datos) => {
              configurar(datos);
              const tareas = new Map(modelo.tareas.map((t) => [t.id, t]));
              cambiar(
                nodos.map((n) => ({
                  ...n,
                  data: { ...n.data, tarea: tareas.get(n.id)! },
                })),
              );
            }}
          />
        )}
      </dialog>
      <dialog ref={modal}>
        <div className="fila">
          <h2>Modelo del borrador</h2>
          <button
            className="solo"
            aria-label="Cerrar"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        <pre>{JSON.stringify(borrador(nodos), null, 2)}</pre>
      </dialog>
    </>
  );
}
