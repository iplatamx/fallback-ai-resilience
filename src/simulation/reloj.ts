export type Evento = Readonly<{ id: string; minuto: number }>;

export function iniciarReloj(eventos: readonly Evento[]) {
  const cola = eventos
    .map(({ id, minuto }, secuencia) => {
      if (!Number.isFinite(minuto) || minuto < 0)
        throw new RangeError("Instante inválido");
      return Object.freeze({ id, minuto, secuencia });
    })
    .sort((a, b) => a.minuto - b.minuto || a.secuencia - b.secuencia);
  let cursor = 0;
  let pausado = false;

  function consumir() {
    const evento = cola[cursor];
    if (evento) cursor++;
    return evento;
  }

  return {
    get minuto() {
      return cola[cursor - 1]?.minuto ?? 0;
    },
    get pausado() {
      return pausado;
    },
    get historial() {
      return cola.slice(0, cursor);
    },
    get pendientes() {
      return cola.slice(cursor);
    },
    get siguiente() {
      return cola[cursor];
    },
    pausar() {
      pausado = true;
    },
    reanudar() {
      pausado = false;
    },
    avanzar() {
      return pausado ? undefined : consumir();
    },
    paso() {
      if (!pausado)
        throw new Error("Pausa la ejecución antes de avanzar un evento.");
      return consumir();
    },
    // El dictamen se evalúa fuera de la cola, después de todos los hitos inclusivos.
    quedanEventosHasta(corte: number) {
      if (!Number.isFinite(corte) || corte < 0)
        throw new RangeError("Corte inválido");
      const siguiente = cola[cursor];
      return siguiente !== undefined && siguiente.minuto <= corte;
    },
  };
}
