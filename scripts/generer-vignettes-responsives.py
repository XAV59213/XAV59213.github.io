#!/usr/bin/env python3
"""Génère les versions WebP réduites des vignettes (srcset) et complète _data/vignettes_cartes.yml.

Pour chaque entrée de _data/vignettes_cartes.yml :
  - cartes (kind=card)  : versions de 400 et 640 px de large, à côté du WebP existant ;
  - grandes (kind=wide) : versions de 640 et 960 px de large, à côté du WebP existant.
Les clés card_srcset et wide_srcset (liste « url largeur_w ») sont ajoutées à l'entrée.
Les originaux et les vignettes existantes ne sont jamais modifiés ni supprimés.

Usage : python3 scripts/generer-vignettes-responsives.py [--forcer]
Dépendance : Pillow.
"""
import os
import re
import sys
from PIL import Image

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
YML = os.path.join(RACINE, "_data", "vignettes_cartes.yml")
LARGEURS = {"card": (400, 640), "wide": (640, 960)}
QUALITE = 72  # 80 jusqu’à la série perf-a11y-1 ; 72 : environ 20 % plus léger, sans dégradation visible
FORCER = "--forcer" in sys.argv  # recalcule aussi les versions réduites déjà présentes (jamais les WebP de base)

# Entrées sans vignette (image d'origine déjà au bon format) : { clé: (WebP source, JPEG de repli) }
ENTREES_EXTRA = {
    "mes-integrations/nuki-accesxa/images/couverture-nuki-accesxa.jpg": (
        "mes-integrations/nuki-accesxa/images/couverture-nuki-accesxa.webp",
        "mes-integrations/nuki-accesxa/images/couverture-nuki-accesxa.jpg",
    ),
}


def chemin(url):
    return os.path.join(RACINE, url.lstrip("/"))


def reduire(src_url, largeur, suffixe):
    """Crée src-<largeur>.webp à côté de src ; renvoie (url, largeur réelle) ou None."""
    src = chemin(src_url)
    with Image.open(src) as im:
        w, h = im.size
        if largeur >= w:
            return None
        base = re.sub(r"\.webp$", "", src_url)
        url = f"{base}-{largeur}.webp"
        dest = chemin(url)
        if FORCER or not os.path.exists(dest):
            nh = round(h * largeur / w)
            im2 = im.convert("RGB").resize((largeur, nh), Image.LANCZOS)
            im2.save(dest, "WEBP", quality=QUALITE, method=6)
        return url, largeur


def srcset(src_url, kind):
    parts = []
    for lg in LARGEURS[kind]:
        r = reduire(src_url, lg, kind)
        if r:
            parts.append(f"{r[0]} {r[1]}w")
    with Image.open(chemin(src_url)) as im:
        parts.append(f"{src_url} {im.size[0]}w")
    return ", ".join(parts)


def main():
    lignes = open(YML, encoding="utf-8").read().split("\n")
    # entrées supplémentaires (Nuki) si absentes
    contenu = "\n".join(lignes)
    for cle, (webp, jpg) in ENTREES_EXTRA.items():
        if f'"{cle}":' not in contenu:
            with Image.open(chemin(webp)) as im:
                w, h = im.size
            bloc = [
                f'"{cle}":',
                f"  card_webp: /{webp}",
                f"  card_jpg: /{jpg}",
                f"  wide_webp: /{webp}",
                f"  wide_jpg: /{jpg}",
                f"  card_w: {w}",
                f"  card_h: {h}",
                f"  wide_w: {w}",
                f"  wide_h: {h}",
                "",
            ]
            while lignes and lignes[-1] == "":
                lignes.pop()
            lignes += [""] + bloc
    sortie = []
    entree = {}
    i = 0
    # première passe : lire les entrées
    cle = None
    for lg in lignes:
        m = re.match(r'^"([^"]+)":\s*$', lg)
        if m:
            cle = m.group(1)
            entree[cle] = {}
        elif cle and (m2 := re.match(r"^  (\w+): (.+)$", lg)):
            entree[cle][m2.group(1)] = m2.group(2).strip()
    # seconde passe : réécrire avec les srcset (en retirant d'anciennes clés srcset)
    cle = None
    for lg in lignes:
        if re.match(r"^  (card|wide)_srcset:", lg):
            continue
        sortie.append(lg)
        m = re.match(r'^"([^"]+)":\s*$', lg)
        if m:
            cle = m.group(1)
        if cle and lg.startswith("  card_h:"):
            e = entree[cle]
            sortie.append(f'  card_srcset: "{srcset(e["card_webp"], "card")}"')
        if cle and lg.startswith("  wide_h:"):
            e = entree[cle]
            sortie.append(f'  wide_srcset: "{srcset(e["wide_webp"], "wide")}"')
    open(YML, "w", encoding="utf-8").write("\n".join(sortie))
    print(f"{len(entree)} entrées traitées")


if __name__ == "__main__":
    sys.exit(main())
