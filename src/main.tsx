import { validarFlujo } from "./models/validarFlujo";
import { createRoot } from "react-dom/client";
import { Editor } from "./components/Editor";
import "@xyflow/react/dist/style.css";
import "./styles/editor.css";

createRoot(document.getElementById("root")!).render(<Editor validar={validarFlujo} />);
