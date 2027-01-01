import React from "react";
import { createRoot } from "react-dom/client";
import { Editor } from "/src/components/Editor.tsx";
import "@xyflow/react/dist/style.css";
import "/src/styles/editor.css";
function validar(b) {
  window.recibido = b;
  return { valido: false, problemas: [{ tarea: "validar", motivo: "Prueba" }] };
}
createRoot(document.getElementById("root")).render(
  React.createElement(Editor, { validar }),
);
