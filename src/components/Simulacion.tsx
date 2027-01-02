import { CorteBancario } from "./CorteBancario";
import { Supervision } from "./Supervision";
import { useState, type FormEvent } from "react";
import { Play } from "lucide-react";
import type { FlujoEjecutable, ValidarFlujo } from "../models/flujo";
import { simularLotes } from "../simulation/lotes";
import type { ResultadoEtapa } from "../simulation/etapa";

export type Parametros = { corte: string; lotes: Record<string, string> };

export function Simulacion({
  flujo,
  nombres,
  validar,
  inicial,
  guardar,
  cerrar,
}: {
  flujo: FlujoEjecutable;
  nombres: Map<string, string>;
  validar: ValidarFlujo;
  inicial: Parametros;
  guardar: (flujo: FlujoEjecutable, datos: Parametros) => void;
  cerrar: () => void;
}) {
  const [modo, seleccionar] = useState<"capacidad" | "banco" | "revision">("capacidad");
  const banco = modo === "banco";
  const [resultados, mostrar] = useState<ResultadoEtapa[]>([]);
  const [error, avisar] = useState("");
  const [ocupado, esperar] = useState(false);
  const nombre = (id: string) => nombres.get(id) || id;
  function limpiar() {
    mostrar([]);
    avisar("");
  }
  async function ejecutar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const campo = (clave: string) => String(datos.get(clave) ?? "").trim();
    const corte = campo("corte");
    const lotes: Record<string, string> = {};
    const pedidos = new Map<string, number>();
    limpiar();
    esperar(true);
    try {
      const tareas = flujo.tareas.map(({ tasaHora, minutos, ...t }, i) => {
        const lote = campo("lote" + i),
          tasa = campo("tasa" + i),
          duracion = campo("min" + i);
        lotes[t.id] = lote;
        if (lote !== "") pedidos.set(t.id, Number(lote));
        return {
          ...t,
          ...(tasa !== "" ? { tasaHora: Number(tasa) } : {}),
          ...(duracion !== "" ? { minutos: Number(duracion) } : {}),
        };
      });
      const revision = validar({ tareas });
      if (!revision.valido) throw new Error(revision.problemas[0].motivo);
      const salida = await simularLotes(revision.flujo, pedidos, Number(corte));
      guardar(revision.flujo, { corte, lotes });
      mostrar(salida);
    } catch (err) {
      avisar(err instanceof Error ? err.message : "No se pudo calcular.");
    } finally {
      esperar(false);
    }
  }
  return (
    <>
      <div className="fila">
        <h2 id="titulo-previo">Flujo preparado</h2>
        <span className="sello">{flujo.tareas.length} tareas</span>
      </div>
      <div className="modos">
        <button
          type="button"
          aria-pressed={modo === "capacidad"}
          onClick={() => seleccionar("capacidad")}
        >
          Capacidad
        </button>
        <button
          type="button"
          aria-pressed={banco}
          onClick={() => seleccionar("banco")}
        >
          Corte bancario
        </button>
        <button type="button" aria-pressed={modo === "revision"} onClick={() => seleccionar("revision")}>
          Supervisión
        </button>
      </div>
      <div hidden={modo !== "revision"}>
        <Supervision flujo={flujo} nombres={nombres} visible={modo === "revision"} cerrar={cerrar} />
      </div>
      <div hidden={!banco}>
        <CorteBancario visible={banco} cerrar={cerrar} />
      </div>
      <form hidden={modo !== "capacidad"} onSubmit={ejecutar} onInput={limpiar}>
        <p>
          Capacidad por etapa · Cada lote entra al inicio y se calcula por
          separado. Deja vacío el lote para omitir una tarea.
        </p>
        <fieldset disabled={ocupado}>
          <label className="corte">
            Corte en minutos
            <input
              type="number"
              name="corte"
              min="0"
              required
              defaultValue={inicial.corte}
            />
          </label>
          <div className="parametros titulos">
            <span>Tarea</span>
            <span>Facturas</span>
            <span>Facturas/hora</span>
            <span>Min/factura</span>
          </div>
          {flujo.tareas.map((t, i) => (
            <div className="parametros" key={t.id}>
              <strong>{nombre(t.id)}</strong>
              <input
                aria-label={"Facturas de " + nombre(t.id)}
                name={"lote" + i}
                type="number"
                min="0"
                placeholder="Omitir"
                defaultValue={inicial.lotes[t.id] ?? ""}
              />
              <input
                aria-label={"Tasa de " + nombre(t.id)}
                name={"tasa" + i}
                type="number"
                min="0"
                step="any"
                placeholder="—"
                defaultValue={t.tasaHora}
              />
              <input
                aria-label={"Duración de " + nombre(t.id)}
                name={"min" + i}
                type="number"
                min="0"
                step="any"
                placeholder="—"
                defaultValue={t.minutos}
              />
            </div>
          ))}
          <p>
            La tasa tiene prioridad, incluso si es cero. Para usar la duración,
            borra la tasa.
          </p>
        </fieldset>
        <div className="fila acciones">
          <button type="button" onClick={cerrar}>
            Volver al editor
          </button>
          <button type="submit" className="primario" disabled={ocupado}>
            <Play />
            Simular
          </button>
        </div>
        {error && (
          <p role="alert" className="bloqueado">
            {error}
          </p>
        )}
        <div aria-live="polite">
          {resultados.map((r) => (
            <article key={r.tarea}>
              <div className="fila">
                <h3>{nombre(r.tarea)}</h3>
                <span>{r.corteMinuto} min</span>
              </div>
              {r.estado === "sinEstimacion" ? (
                <p className="bloqueado">
                  Sin estimación.{" "}
                  {r.motivo === "duracionCero"
                    ? "La duración debe ser mayor que cero."
                    : "Indica la tasa o los minutos por factura."}
                </p>
              ) : (
                <>
                  <dl>
                    {[
                      ["Entradas", r.entradas],
                      ["Procesadas", r.salidas],
                      ["Pendientes", r.pendientes],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <details>
                    <summary>Ver cálculo y balance</summary>
                    <p>
                      Capacidad en facturas completas ={" "}
                      {r.minutosPorFactura !== undefined
                        ? `⌊${r.corteMinuto} ÷ ${r.minutosPorFactura}⌋`
                        : `⌊${r.tasaHora} × ${r.corteMinuto} ÷ 60⌋`}
                      . Se procesa como máximo el lote recibido.
                    </p>
                    <p>
                      Inicial + entradas = procesadas + pendientes · {r.inicial}{" "}
                      + {r.entradas} = {r.salidas} + {r.pendientes}
                    </p>
                  </details>
                </>
              )}
            </article>
          ))}
        </div>
      </form>
    </>
  );
}
