import { useEffect, useRef, useState } from "react";
import { iniciarCorrida } from "../simulation/corrida";
import type { Hito } from "../simulation/corte";

function hora(m: number) {
  return [Math.floor(m / 60), m % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}
export function prepararReproduccion(
  tiempos: Partial<Record<Hito, number>>,
  corte: number,
  criterio: Hito,
  semilla: number,
) {
  const lista = [
    { id: "Envío", minuto: tiempos.envio },
    { id: "Confirmación positiva", minuto: tiempos.confirmacion },
    { id: "Conciliación", minuto: tiempos.conciliacion },
    { id: "Corte bancario", minuto: corte },
  ].flatMap(({ id, minuto }) => (minuto === undefined ? [] : [{ id, minuto }]));
  const origen = Math.max(0, Math.min(...lista.map((e) => e.minuto)) - 1);
  const motor = iniciarCorrida(
    lista.map((e) => ({
      ...e,
      minuto: e.minuto - origen,
      proceso: "Corte bancario",
      caso: "Operación 1",
      intento: 1,
      decision: criterio,
      resultado: e.id,
      entradas: Number(e.id === "Envío"),
      salidas: Number(e.id === "Confirmación positiva"),
    })),
    0,
    semilla,
  );
  motor.pausar();
  return { motor, origen, limite: corte - origen };
}
type Sesion = ReturnType<typeof prepararReproduccion>;
export function Reproduccion({
  sesion,
  visible,
  editar,
  limpiarCanal,
  actualizar,
}: {
  sesion: Sesion;
  visible: boolean;
  editar: () => void;
  limpiarCanal: () => void;
  actualizar: () => void;
}) {
  const { motor, origen } = sesion;
  const [velocidad, acelerar] = useState(1);
  const avance = useRef({ indice: -1, msBase: 0 });
  const espera = motor.esperaMs(velocidad);
  const cantidad = motor.historial.length;
  const fin = !motor.pendientes.length;
  useEffect(() => {
    if (!visible && !motor.pausado) {
      motor.pausar();
      actualizar();
      return;
    }
    if (espera === undefined) return;
    // Guardar la espera consumida en milisegundos a 1x, sin alterar el reloj de eventos.
    if (avance.current.indice !== cantidad) {
      avance.current = { indice: cantidad, msBase: 0 };
    }
    const tramo = avance.current;
    const inicio = performance.now();
    const restante = Math.max(0, espera - tramo.msBase / velocidad);
    const timer = setTimeout(() => {
      motor.avanzar();
      actualizar();
    }, restante);
    return () => {
      clearTimeout(timer);
      tramo.msBase += (performance.now() - inicio) * velocidad;
    };
  }, [visible, motor, espera, cantidad, actualizar, velocidad]);
  return (
    <section className="reloj" aria-label="Reproducción">
      <div className="fila">
        <strong>
          {hora(origen + motor.minuto)} ·{" "}
          {fin ? "Finalizada" : motor.pausado ? "En pausa" : "En curso"}
        </strong>
        <span className="sello">Semilla {motor.semilla}</span>
      </div>
      <p>
        Sin confirmación: {motor.saldo} · Pendientes: {motor.pendientes.length}
      </p>
      <div className="mandos">
        <button
          type="button"
          className="primario"
          disabled={fin}
          onClick={() => {
            if (motor.pausado) motor.reanudar();
            else motor.pausar();
            actualizar();
          }}
        >
          {fin
            ? "Finalizada"
            : motor.pausado
              ? cantidad
                ? "Reanudar"
                : "Iniciar"
              : "Pausar"}
        </button>
        <button
          type="button"
          disabled={fin || !motor.pausado}
          onClick={() => {
            motor.paso();
            actualizar();
          }}
        >
          Avanzar un evento
        </button>
        <button
          type="button"
          onClick={() => {
            avance.current = { indice: -1, msBase: 0 };
            motor.reiniciar();
            limpiarCanal();
            motor.pausar();
            actualizar();
          }}
        >
          Reiniciar
        </button>
        <select
          aria-label="Velocidad"
          value={velocidad}
          onChange={(e) => acelerar(Number(e.target.value))}
        >
          {[1, 2, 4, 8].map((v) => (
            <option key={v} value={v}>
              {v}×
            </option>
          ))}
        </select>
      </div>
      <p>Historial · {cantidad} eventos</p>
      <ol aria-label="Historial de eventos">
        {motor.historial.map((e) => (
          <li key={e.secuencia}>
            {hora(origen + e.minuto)} · {e.id} · Saldo {e.saldo}
          </li>
        ))}
      </ol>
      {motor.pendientes.length > 0 && (
        <p>
          Por procesar ·{" "}
          {motor.pendientes
            .map((e) => hora(origen + e.minuto) + " " + e.id)
            .join(" · ")}
        </p>
      )}
      <button type="button" onClick={editar}>
        Volver a parámetros
      </button>
    </section>
  );
}
