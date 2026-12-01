import json
import shutil
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
CARDS_JSON = REPO_ROOT / "src" / "data" / "cards.json"
APP_CARDS_DIR = REPO_ROOT / "assets" / "cards"


def main():
    with open(CARDS_JSON, "r", encoding="utf-8") as f:
        cards = json.load(f)

    indice = {p.name.lower(): p for p in sorted(APP_CARDS_DIR.glob("*.png"))}
    copiados = 0
    faltan = []

    for c in cards:
        rel = c.get("imagen_frente", "").replace("\\", "/").lstrip("/")
        if not rel:
            faltan.append((c.get("id"), rel))
            continue

        nombre_archivo = Path(rel).name.lower()
        origen = indice.get(nombre_archivo)
        destino = REPO_ROOT / rel

        if origen and origen.exists():
            destino.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(str(origen), str(destino))
            copiados += 1
        else:
            faltan.append((c.get("id"), rel))

    print(f"Copiados: {copiados} | Faltan: {len(faltan)}")
    if faltan:
        print("Primeros faltantes:", faltan[:10])


if __name__ == "__main__":
    main()
