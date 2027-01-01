"""Publish the approved FALLBACK backlog using the current user's GitHub CLI."""
import json
import re
import subprocess
import sys
from pathlib import Path

OWNER = "iplatamx"
REPO = OWNER + "/fallback-ai-resilience"
TITLE = "FALLBACK | Product Backlog"
SOURCE = Path(__file__).resolve().parents[1] / "docs/03-sdlc/03-backlog/issues_github.json"


def require(ok, message):
    if not ok:
        raise SystemExit(message)


def gh(*args, data=None):
    call = subprocess.run(["gh", *map(str, args)], check=True, stdout=subprocess.PIPE,
                          input=json.dumps(data).encode() if data is not None else None)
    return call.stdout.decode("utf-8").strip()


def api(path, data=None):
    flags = ["--input", "-"] if data is not None else []
    return json.loads(gh("api", path, *flags, data=data))


def listing(path):
    pages = json.loads(gh("api", "--paginate", "--slurp", "repos/" + REPO + "/" + path))
    return [item for page in pages for item in page]


def project(action, *args):
    return json.loads(gh("project", action, *args, "--owner", OWNER, "--format", "json"))


def validate(rows):
    require(len(rows) == 24 and sum(r["points"] for r in rows) == 124, "Backlog inesperado")
    seen, criteria = set(), []
    for n, row in enumerate(rows, 1):
        key = row["id"]
        require(key not in seen and row["title"].startswith(key + " ") and row["order"] == n, key)
        require(set(re.findall(r"HU-\d+", row["body"])) <= seen, "Dependencia inválida " + key)
        ac = re.findall(r"RF-\d+-AC-\d+", row["body"])
        require(len(ac) >= 2 and len(row["labels"]) == 3, key)
        criteria.extend(ac)
        seen.add(key)
    require(len(criteria) == len(set(criteria)) == 54, "Revisar criterios")
    print("Validadas 24 historias, 54 criterios y 124 puntos.")


def existing(rows):
    matches = {}
    for issue in listing("issues?state=all&per_page=100"):
        if "pull_request" in issue:
            continue
        for r in rows:
            key = r["id"]
            if not re.search(r"\b" + key + r"\b", issue["title"], re.I):
                continue
            require(key not in matches and issue["title"] == r["title"]
                    and (issue["body"] or "").splitlines() == r["body"].splitlines()
                    and issue["state"] == "open", "Conflicto, revisar " + issue["html_url"])
            matches[key] = issue
    return matches


def publish(rows):
    require(api("user")["login"].lower() == OWNER, "Selecciona la cuenta " + OWNER)
    repo = api("repos/" + REPO)
    require(repo["has_issues"] and repo["permissions"]["push"], "Revisar permisos del repositorio")
    found = existing(rows)
    projects = project("list", "--limit", 1000, "--closed")
    require(len(projects["projects"]) < 1000, "Revisar paginación de proyectos")
    candidates = [x for x in projects["projects"] if "fallback" in x["title"].lower()]
    require(not candidates or (len(candidates) == 1 and candidates[0]["title"] == TITLE
            and not candidates[0]["closed"]), "Revisar proyectos existentes: " + str([x["url"] for x in candidates]))
    board = candidates[0] if candidates else project("create", "--title", TITLE)
    num = board["number"]
    print(board["url"], flush=True)
    gh("project", "link", num, "--owner", OWNER, "--repo", REPO)

    def items():
        result = project("item-list", num, "--limit", 1000)["items"]
        require(len(result) < 1000, "Revisar paginación del tablero")
        return {x["content"]["url"]: x for x in result if x.get("content", {}).get("url")}

    current = items()
    fields = project("field-list", num)["fields"]
    status = next((f for f in fields if f["name"] == "Status"), None)
    require(status and status.get("options"), "Falta el campo Status")
    todo = next((o for o in status["options"] if o["name"].lower() in ("todo", "to do", "backlog")), None)
    require(todo, "Revisar opciones de Status")
    labels = {x["name"] for x in listing("labels?per_page=100")}
    for label in sorted({v for r in rows for v in r["labels"]} - labels):
        color = {"Prioridad alta": "B42318", "Prioridad media": "B56500",
                 "Prioridad baja": "287A55"}.get(label, "2463A6" if label.startswith("E") else "6246A3")
        api("repos/" + REPO + "/labels", {"name": label, "color": color})
    for r in rows:
        issue = found.get(r["id"])
        if not issue:
            issue = api("repos/" + REPO + "/issues", {k: r[k] for k in ("title", "body", "labels")})
        elif set(r["labels"]) - {x["name"] for x in issue["labels"]}:
            api(f"repos/{REPO}/issues/{issue['number']}/labels", {"labels": r["labels"]})
        url = issue["html_url"]
        item = current.get(url) or project("item-add", num, "--url", url)
        if not item.get("status"):
            gh("project", "item-edit", "--project-id", board["id"], "--id", item["id"],
               "--field-id", status["id"], "--single-select-option-id", todo["id"])
        print(r["id"], url, flush=True)
    final, verified = items(), existing(rows)
    for r in rows:
        issue = verified.get(r["id"])
        require(issue and final.get(issue["html_url"], {}).get("status")
                and set(r["labels"]) <= {x["name"] for x in issue["labels"]},
                "Falta verificar " + r["id"] + ". Repite el comando cuando GitHub se actualice.")
    print("24/24 issues verificadas con etiquetas y estado.", board["url"])


if __name__ == "__main__":
    rows = json.loads(SOURCE.read_text(encoding="utf-8"))
    validate(rows)
    if sys.argv[1:] == ["--publicar"]:
        try:
            publish(rows)
        except subprocess.CalledProcessError:
            sys.exit("GitHub interrumpió la operación. Al repetir se comprueban las historias existentes.")
    else:
        require(not sys.argv[1:], "Usa --publicar para publicar.")
