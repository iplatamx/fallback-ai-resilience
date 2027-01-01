import { iniciarReloj, type Evento } from "./reloj";

export type Movimiento = Evento &
  Readonly<{
    proceso: string;
    caso: string;
    intento: number;
    decision: string;
    resultado: string;
    entradas: number;
    salidas: number;
    demoraMaxima?: number;
  }>;

function natural(n: number) {
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError("Se requiere una cantidad entera no negativa.");
  return n;
}

export function iniciarCorrida(
  eventos: readonly Movimiento[],
  inicial: number,
  semilla: number,
) {
  natural(inicial);
  if (natural(semilla) > 0xffffffff)
    throw new RangeError("Semilla fuera de 32 bits.");
  const copia = eventos.map((e) => Object.freeze({ ...e }));
  function preparar() {
    // LCG de 32 bits para demoras sintéticas. Cada reinicio parte de la misma semilla.
    let estado = semilla;
    const programados = copia.map((e) => {
      const limite = natural(e.demoraMaxima ?? 0);
      if (
        !Number.isFinite(e.minuto) ||
        e.minuto < 0 ||
        natural(e.intento) === 0
      )
        throw new RangeError("Minuto o intento inválido.");
      if (limite) estado = (Math.imul(1664525, estado) + 1013904223) >>> 0;
      const demora = limite
        ? Math.floor((estado / 4294967296) * (limite + 1))
        : 0;
      return { ...e, minuto: e.minuto + demora };
    });
    const reloj = iniciarReloj(programados);
    let saldo = inicial;
    const registros = reloj.pendientes.map((evento) => {
      const e = programados.at(evento.secuencia)!;
      saldo = natural(
        natural(saldo + natural(e.entradas)) - natural(e.salidas),
      );
      return Object.freeze({ ...e, ...evento, semilla, saldo });
    });
    return { reloj, registros };
  }
  let { reloj, registros } = preparar();
  let cursor = 0;
  function consumir(paso: boolean) {
    if (!(paso ? reloj.paso() : reloj.avanzar())) return;
    return registros.at(cursor++);
  }
  return {
    get semilla() {
      return semilla;
    },
    get minuto() {
      return reloj.minuto;
    },
    get saldo() {
      return cursor ? registros.at(cursor - 1)!.saldo : inicial;
    },
    get historial() {
      return registros.slice(0, cursor);
    },
    get pendientes() {
      return reloj.pendientes;
    },
    get pausado() {
      return reloj.pausado;
    },
    pausar() {
      reloj.pausar();
    },
    reanudar() {
      reloj.reanudar();
    },
    paso() {
      return consumir(true);
    },
    avanzar() {
      return consumir(false);
    },
    quedanEventosHasta(corte: number) {
      return reloj.quedanEventosHasta(corte);
    },
    esperaMs(velocidad: number) {
      if (!Number.isFinite(velocidad) || velocidad <= 0)
        throw new RangeError("Velocidad inválida.");
      if (reloj.pausado || !reloj.siguiente) return undefined;
      // A 1x, un minuto simulado se presenta en un segundo.
      return ((reloj.siguiente.minuto - reloj.minuto) * 1000) / velocidad;
    },
    reiniciar() {
      ({ reloj, registros } = preparar());
      cursor = 0;
    },
  };
}
