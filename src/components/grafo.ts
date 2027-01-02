import type { Node, Edge } from "@xyflow/react";
import { MarkerType } from "@xyflow/react";
import { personasPiloto, type Borrador, type RutaEditable, type Tarea } from "../models/flujo";

export type Nodo = Node<
  {
    nombre: string;
    tarea: Tarea<RutaEditable>;
    activo?: boolean;
  },
  "tarea"
>;

export function nodo(
  id: string,
  nombre: string,
  x: number,
  y: number,
  rutas: RutaEditable[] = [],
  tasaHora?: number,
): Nodo {
  return {
    id,
    type: "tarea",
    position: { x, y },
    data: {
      nombre,
      tarea: {
        id,
        metodo: "manual",
        revisionHumana: true,
        ...(id === "autorizar" ? {
          funciones: { ejecuta: personasPiloto[0], autoriza: personasPiloto[1] },
        } : {}),
        rutas,
        ...(tasaHora === undefined ? {} : { tasaHora }),
      },
    },
  };
}

export const inicial: Nodo[] = [
  nodo("recibir", "Recibir factura", 0, 0, [
    { condicion: "Recibida", destino: "validar" },
  ]),
  nodo(
    "validar",
    "Validar factura",
    350,
    0,
    [
      { condicion: "Aceptada", destino: "autorizar" },
      { condicion: "Corregir", destino: "corregir", maxReintentos: 2 },
    ],
    80,
  ),
  nodo("autorizar", "Autorizar pago", 700, 0),
  nodo("corregir", "Corregir datos", 350, 278, [
    { condicion: "Revisar", destino: "validar" },
  ]),
];

export function borrador(nodos: Nodo[]): Borrador {
  return structuredClone({ tareas: nodos.map((n) => n.data.tarea) });
}

export function aristas(nodos: Nodo[]): Edge[] {
  const porId = new Map(nodos.map((n) => [n.id, n]));
  return nodos.flatMap((n) =>
    n.data.tarea.rutas.flatMap((r, i): Edge[] => {
      const objetivo = r.destino && porId.get(r.destino);
      if (!objetivo) return [];
      const dy = objetivo.position.y - n.position.y;
      const vertical =
        Math.abs(dy) > Math.abs(objetivo.position.x - n.position.x);
      const ida = vertical && dy > 0;
      const vuelta = vertical && dy < 0;
      const ciclo = n.id === r.destino;
      const limite = r.maxReintentos;
      const color = limite === undefined ? "#58738a" : "#bb5b15";
      return [
        {
          id: n.id + ":" + i,
          source: n.id,
          target: objetivo.id,
          sourceHandle: ida ? "abajo" : vuelta ? "arriba" : "salida",
          targetHandle: ida ? "superior" : vuelta ? "inferior" : "entrada",
          data: { indice: i },
          type: ciclo ? "ciclo" : "smoothstep",
          label: r.condicion + (limite === undefined ? "" : " ×" + limite),
          labelStyle: { fill: color, fontSize: 14, fontWeight: 600 },
          labelBgPadding: [7, 5],
          labelBgBorderRadius: 6,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color,
            width: 18,
            height: 18,
          },
          style: {
            stroke: color,
            strokeWidth: 1.8,
            strokeDasharray: limite === undefined ? "none" : "6 4",
          },
        },
      ];
    }),
  );
}
