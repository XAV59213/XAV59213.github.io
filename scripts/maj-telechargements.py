#!/usr/bin/env python3
"""Relevé des téléchargements des releases GitHub des intégrations de la vitrine.

Lit _data/integrations.yml, interroge l’API GitHub (somme des
download_count des assets de chaque release) et écrit
_data/telechargements.json. Aucun chiffre n’est inventé : un dépôt
sans release ou sans asset est signalé sans compteur.

Authentification facultative via GITHUB_TOKEN (fourni par Actions) ou
GH_TOKEN. Sans jeton, l’API publique est utilisée (60 requêtes/heure).
"""

from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

try:
    import yaml
except ImportError as exc:  # pragma: no cover
    sys.exit(f"PyYAML est requis : {exc}")

ROOT = Path(__file__).resolve().parents[1]
INTEGRATIONS = ROOT / "_data" / "integrations.yml"
OUTPUT = ROOT / "_data" / "telechargements.json"
OWNER = "XAV59213"
API_BASE = "https://api.github.com"
TZ = ZoneInfo("Europe/Paris")
MONTHS_FR = (
    "janvier",
    "février",
    "mars",
    "avril",
    "mai",
    "juin",
    "juillet",
    "août",
    "septembre",
    "octobre",
    "novembre",
    "décembre",
)


def format_fr(n: int) -> str:
    """Formatte un entier avec une espace fine insécable comme séparateur."""
    return f"{n:,}".replace(",", "\u202f")


def format_date_fr(dt: datetime) -> str:
    return f"{dt.day} {MONTHS_FR[dt.month - 1]} {dt.year}"


def format_datetime_fr(dt: datetime) -> str:
    return f"{format_date_fr(dt)} à {dt:%H:%M}"


def load_integrations() -> list[dict]:
    data = yaml.safe_load(INTEGRATIONS.read_text(encoding="utf-8"))
    if not isinstance(data, list):
        sys.exit(f"Fichier inattendu : {INTEGRATIONS}")
    items = []
    seen = set()
    for raw in data:
        repo = (raw or {}).get("repo")
        name = (raw or {}).get("name")
        if not repo or not name:
            continue
        if repo in seen:
            continue
        seen.add(repo)
        items.append(
            {
                "repo": str(repo),
                "name": str(name),
                "official": bool(raw.get("official")),
                "page": raw.get("page") or "",
            }
        )
    return items


def token() -> str | None:
    return os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN") or None


def api_get(url: str) -> tuple[object, dict[str, str]]:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "forumdomotique-telechargements",
        "X-GitHub-Api-Version": "2022-11-28",
    }
    tok = token()
    if tok:
        headers["Authorization"] = f"Bearer {tok}"
    req = urllib.request.Request(url, headers=headers, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            payload = json.loads(resp.read().decode("utf-8"))
            return payload, {k.lower(): v for k, v in resp.headers.items()}
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"API GitHub {exc.code} pour {url}: {body[:300]}") from exc


def parse_next(link: str | None) -> str | None:
    if not link:
        return None
    for part in link.split(","):
        bit, _, *params = part.strip().partition(";")
        if 'rel="next"' in "".join(params):
            return bit.strip().lstrip("<").rstrip(">")
    return None


def list_releases(repo: str) -> list[dict]:
    url = f"{API_BASE}/repos/{OWNER}/{repo}/releases?per_page=100"
    releases: list[dict] = []
    while url:
        payload, headers = api_get(url)
        if not isinstance(payload, list):
            raise RuntimeError(f"Réponse inattendue pour {repo}: {type(payload)}")
        releases.extend(payload)
        url = parse_next(headers.get("link"))
    return releases


def sum_downloads(releases: list[dict]) -> tuple[int, int, int]:
    """Retourne (téléchargements, nombre de releases, nombre d’assets)."""
    total = 0
    assets = 0
    for rel in releases:
        for asset in rel.get("assets") or []:
            count = asset.get("download_count")
            if not isinstance(count, int):
                continue
            total += count
            assets += 1
    return total, len(releases), assets


def meaningful(payload: dict) -> dict:
    """Extrait les champs comparés pour décider si le fichier a changé."""
    depots = {}
    for repo, info in (payload.get("depots") or {}).items():
        depots[repo] = {
            "downloads": info.get("downloads"),
            "has_downloads": info.get("has_downloads"),
            "release_count": info.get("release_count"),
            "asset_count": info.get("asset_count"),
        }
    return {
        "total": payload.get("total"),
        "official_hacs": payload.get("official_hacs"),
        "depots": depots,
    }


def build() -> dict:
    now = datetime.now(TZ)
    items = load_integrations()
    official_hacs = sum(1 for it in items if it["official"])
    depots: dict[str, dict] = {}
    liste: list[dict] = []
    visible_total = 0

    for it in items:
        repo = it["repo"]
        try:
            releases = list_releases(repo)
        except RuntimeError as exc:
            print(f"Erreur pour {repo}: {exc}", file=sys.stderr)
            releases = None

        if releases is None:
            has = False
            downloads = None
            n_rel = None
            n_assets = None
        else:
            downloads, n_rel, n_assets = sum_downloads(releases)
            has = n_assets > 0

        entry = {
            "repo": repo,
            "name": it["name"],
            "page": it["page"],
            "official": it["official"],
            "has_downloads": has,
            "downloads": downloads if has else None,
            "label": format_fr(downloads) if has else None,
            "release_count": n_rel,
            "asset_count": n_assets,
            "releases_url": f"https://github.com/{OWNER}/{repo}/releases",
        }
        depots[repo] = entry
        if has and isinstance(downloads, int):
            visible_total += downloads
            liste.append(entry)

    liste.sort(key=lambda e: (-e["downloads"], e["name"].lower()))

    return {
        "generated": now.isoformat(timespec="seconds"),
        "generated_fr": format_datetime_fr(now),
        "generated_date_fr": format_date_fr(now),
        "timezone": "Europe/Paris",
        "source": "téléchargements des releases GitHub",
        "owner": OWNER,
        "total": visible_total,
        "total_label": format_fr(visible_total),
        "official_hacs": official_hacs,
        "depots": depots,
        "liste": [
            {
                "repo": e["repo"],
                "name": e["name"],
                "page": e["page"],
                "official": e["official"],
                "downloads": e["downloads"],
                "label": e["label"],
                "releases_url": e["releases_url"],
            }
            for e in liste
        ],
    }


def main() -> int:
    dry = "--dry-run" in sys.argv
    payload = build()
    text = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"

    if OUTPUT.exists():
        try:
            previous = json.loads(OUTPUT.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            previous = {}
        if meaningful(previous) == meaningful(payload):
            print("Aucun changement de compteur : fichier laissé tel quel.")
            # Affiche tout de même le relevé courant pour le journal.
            print(
                f"Relevé du {payload['generated_fr']} (heure de Paris), "
                f"total {payload['total_label']}."
            )
            for item in payload["liste"]:
                print(f"  {item['name']} ({item['repo']}): {item['label']}")
            hidden = [
                d
                for d in payload["depots"].values()
                if not d.get("has_downloads")
            ]
            for d in hidden:
                print(f"  {d['name']} ({d['repo']}): compteur masqué (pas d’asset)")
            return 0

    if dry:
        print(text)
        return 0

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(text, encoding="utf-8")
    print(f"Écrit {OUTPUT.relative_to(ROOT)}")
    print(
        f"Relevé du {payload['generated_fr']} (heure de Paris), "
        f"total {payload['total_label']}."
    )
    for item in payload["liste"]:
        print(f"  {item['name']} ({item['repo']}): {item['label']}")
    hidden = [d for d in payload["depots"].values() if not d.get("has_downloads")]
    for d in hidden:
        reason = "pas d’asset de release"
        if d.get("release_count") == 0:
            reason = "aucune release"
        elif d.get("release_count") is None:
            reason = "erreur API"
        print(f"  {d['name']} ({d['repo']}): compteur masqué ({reason})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
