import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";
import { networkInterfaces } from "node:os";

export function verificarRed(red) {
  const interfaces = Object.keys(red);
  if (
    interfaces.length !== 1 ||
    interfaces[0] !== "lo" ||
    !red.lo?.some((ip) => ip.address === "127.0.0.1") ||
    red.lo.some(
      (ip) => !ip.internal || !["127.0.0.1", "::1"].includes(ip.address),
    )
  ) {
    throw new Error("Aislamiento no comprobado. Navegador detenido.");
  }
}

const ruta = fileURLToPath(import.meta.url);
const raiz = fileURLToPath(new URL("../", import.meta.url));
export function ejecutarLocal(run = spawnSync, preparar = false) {
  const host =
    process.platform === "win32"
      ? "npipe:////./pipe/docker_engine"
      : "unix:///var/run/docker.sock";
  const docker = (args) =>
    run("docker", ["--host", host, ...args], { stdio: "inherit", cwd: raiz })
      .status;
  if (docker(["version", "--format", "{{.Server.Version}}"]) !== 0)
    throw new Error(
      "No se pudo consultar el motor Docker local. Revisa el servicio y los permisos.",
    );
  if (preparar) {
    const base = docker([
      "build",
      "--platform=linux/amd64",
      "--pull",
      "--file",
      "scripts/base.Dockerfile",
      "--tag",
      "fallback-edge-base:local",
      ".",
    ]);
    if (base !== 0) return base;
    const editor = docker([
      "build",
      "--platform=linux/amd64",
      "--network=none",
      "--pull=false",
      "--file",
      "scripts/editor.Dockerfile",
      "--tag",
      "fallback-editor:local",
      ".",
    ]);
    if (editor !== 0) return editor;
  }
  const archivos = [
    "src",
    "tests",
    "index.html",
    "package.json",
    "package-lock.json",
    "tsconfig.json",
    "playwright.config.mjs",
    "scripts/editor-aislado.mjs",
  ];
  return docker([
    "run",
    "--rm",
    "--pull=never",
    "--network=none",
    "--cap-drop=ALL",
    "--security-opt=no-new-privileges",
    "--user=1000:1000",
    "--env=HOME=/tmp",
    "--workdir=/tmp/editor",
    ...archivos.flatMap((nombre) => [
      "--mount",
      "type=bind,source=" +
        resolve(raiz, nombre) +
        ",target=/tmp/editor/" +
        nombre +
        ",readonly",
    ]),
    "--entrypoint=node",
    "fallback-editor:local",
    "scripts/editor-aislado.mjs",
    "--interno",
  ]);
}

if (process.argv[1] && resolve(process.argv[1]) === ruta) {
  if (process.argv[2] === "--interno") {
    verificarRed(networkInterfaces());
    if (
      !readFileSync("package-lock.json").equals(
        readFileSync("/opt/editor/package-lock.json"),
      )
    )
      throw new Error("Dependencias incompatibles.");
    process.exitCode =
      spawnSync(
        process.execPath,
        [
          "node_modules/@playwright/test/cli.js",
          "test",
          "tests/editor.spec.mjs",
        ],
        { stdio: "inherit" },
      ).status ?? 1;
  } else {
    process.exitCode =
      ejecutarLocal(spawnSync, process.argv[2] === "--preparar") ?? 1;
  }
}
