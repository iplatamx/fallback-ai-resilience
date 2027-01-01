import { useState } from "react";
import { informarCorte, type Hito } from "../simulation/corte";

const opciones = [
  ["envio", "Envío"],
  ["confirmacion", "Confirmación positiva"],
  ["conciliacion", "Conciliación"],
] as const;
const estados = {
  puntual: "A tiempo",
  tardio: "Fuera de plazo",
  pendiente: "Pendiente",
};
const ejemplo = {
  envio: "14:55",
  confirmacion: "15:00",
  conciliacion: "15:10",
};
function minutos(hora: string) {
  return Number(hora.slice(0, 2)) * 60 + Number(hora.slice(3, 5));
}

export function CorteBancario({ cerrar }: { cerrar: () => void }) {
  const [horas, cambiar] = useState(ejemplo);
  const [corte, fijar] = useState("15:00");
  const [hito, elegir] = useState<Hito>("confirmacion");
  const [canal, restablecer] = useState(false);
  const tiempos: Partial<Record<Hito, number>> = {};
  for (const [clave] of opciones) {
    const hora = horas[clave];
    if (hora) tiempos[clave] = minutos(hora);
  }
  const { envio, confirmacion, conciliacion } = horas;
  const error = !corte
    ? "Indica la hora de corte."
    : !envio && (confirmacion || conciliacion)
      ? "Registra primero el envío."
      : confirmacion && confirmacion < envio
        ? "La confirmación no puede preceder al envío."
        : conciliacion && conciliacion < (confirmacion || envio)
          ? "Revisa el orden de la conciliación."
          : "";
  const informe = error
    ? null
    : informarCorte({ hito, corteMinuto: minutos(corte), tiempos });
  return (
    <section aria-label="Evaluación bancaria">
      <p>
        Una operación simulada, en el mismo día y zona horaria. Deja en blanco
        los hitos pendientes.
      </p>
      <fieldset className="banco">
        <label>
          Hito de cumplimiento
          <select value={hito} onChange={(e) => elegir(e.target.value as Hito)}>
            {opciones.map(([clave, nombre]) => (
              <option key={clave} value={clave}>
                {nombre}
              </option>
            ))}
          </select>
        </label>
        <label>
          Hora de corte
          <input
            type="time"
            required
            value={corte}
            onChange={(e) => fijar(e.target.value)}
          />
        </label>
      </fieldset>
      {opciones.map(([clave, nombre]) => (
        <div key={clave} className="hito-banco" data-activo={clave === hito}>
          <label>
            {nombre}
            <input
              aria-label={"Hora de " + nombre}
              type="time"
              value={horas[clave]}
              onChange={(e) => cambiar({ ...horas, [clave]: e.target.value })}
            />
          </label>
          <span>{informe && estados[informe.detalle[clave].estado]}</span>
        </div>
      ))}
      <div aria-live="polite">
        {informe ? (
          <>
            <p className={informe.cumple ? "listo" : "bloqueado"}>
              <strong>
                {informe.cumple ? "Cumple" : "No cumple"} al corte de las{" "}
                {corte}
              </strong>{" "}
              · {opciones.find(([id]) => id === hito)?.[1]}
            </p>
            {informe.inciertoAlCorte && (
              <div className="alerta-banco">
                <strong>Confirmación pendiente al corte</strong>
                <p>
                  Reenvío automático bloqueado. Antes de reintentar se requiere
                  conciliación y autorización.
                </p>
                <label>
                  <input
                    type="checkbox"
                    checked={canal}
                    onChange={(e) => restablecer(e.target.checked)}
                  />{" "}
                  Simular restablecimiento del canal
                </label>
                {canal && <p>Canal restablecido. El bloqueo continúa.</p>}
              </div>
            )}
          </>
        ) : (
          <p role="alert" className="bloqueado">
            {error}
          </p>
        )}
      </div>
      <div className="fila acciones">
        <button type="button" onClick={cerrar}>
          Cerrar simulación
        </button>
        <button
          type="button"
          onClick={() => {
            cambiar({ envio, confirmacion: "", conciliacion: "" });
            restablecer(false);
          }}
        >
          Solo envío
        </button>
      </div>
    </section>
  );
}
