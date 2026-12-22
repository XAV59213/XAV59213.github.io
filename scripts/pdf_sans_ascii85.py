"""Retire l'encodage ASCII85 des flux d'un PDF produit par ReportLab.

L'ASCII85 est un encodage texte qui ajoute environ 25 % au poids du fichier.
Le retirer est sans perte : les données des images (JPEG) et des flux
compressés restent identiques octet pour octet, tout comme le texte, les
liens et les signets. Seule la bibliothèque standard est utilisée.

Ne traite que la structure écrite par ReportLab (table xref classique,
longueurs directes, objets non compressés). Si le fichier a une autre
structure, ou si la vérification échoue, le fichier d'origine est conservé.
"""
from __future__ import annotations

import base64
import re
import zlib
from pathlib import Path

_OBJ = re.compile(rb"(?m)^(\d+) (\d+) obj\b")
_STREAM = re.compile(rb"\bstream\r?\n")
_FILTER_A85 = re.compile(rb"/Filter\s*\[\s*/ASCII85Decode\s*/(DCTDecode|FlateDecode)\s*\]")
_LENGTH = re.compile(rb"/Length\s+(\d+)(?!\s+\d+\s+R)")


def _streams_payloads(data: bytes) -> list[bytes]:
    """Contenu décodé (filtres retirés) de chaque flux, pour vérification."""
    out = []
    for m in _OBJ.finditer(data):
        end = data.find(b"endobj", m.end())
        body = data[m.end():end]
        sm = _STREAM.search(body)
        if not sm:
            continue
        head = body[:sm.start()]
        lm = _LENGTH.search(head)
        raw = body[sm.end():sm.end() + int(lm.group(1))]
        if b"/ASCII85Decode" in head:
            raw = base64.a85decode(raw.strip()[:-2] if raw.strip().endswith(b"~>") else raw.strip())
        if b"/FlateDecode" in head:
            raw = zlib.decompress(raw)
        out.append(raw)
    return out


def strip_ascii85(data: bytes) -> bytes | None:
    if b"/ObjStm" in data or b"/XRefStm" in data or data.count(b"\nxref\n") + data.count(b"\rxref\n") != 1:
        return None
    sx = data.rfind(b"startxref")
    trailer_pos = data.rfind(b"trailer", 0, sx)
    if sx < 0 or trailer_pos < 0:
        return None
    first_obj = _OBJ.search(data)
    if not first_obj:
        return None
    header = data[:first_obj.start()]
    body_end = trailer_pos

    offsets: dict[int, int] = {}
    gens: dict[int, int] = {}
    chunks = [header]
    pos = len(header)
    matches = list(_OBJ.finditer(data, 0, body_end))
    for i, m in enumerate(matches):
        num, gen = int(m.group(1)), int(m.group(2))
        end = matches[i + 1].start() if i + 1 < len(matches) else body_end
        obj = data[m.start():end]
        sm = _STREAM.search(obj)
        fm = _FILTER_A85.search(obj[:sm.start()]) if sm else None
        if sm and fm and b"/DecodeParms" not in obj[:sm.start()]:
            head = obj[:sm.start()]
            lm = _LENGTH.search(head)
            if not lm:
                return None
            length = int(lm.group(1))
            raw = obj[sm.end():sm.end() + length]
            tail = obj[sm.end() + length:]
            s = raw.strip()
            if s.endswith(b"~>"):
                s = s[:-2]
            try:
                dec = base64.a85decode(s)
            except ValueError:
                return None
            new_head = head[:fm.start()] + b"/Filter [ /" + fm.group(1) + b" ]" + head[fm.end():]
            new_head = _LENGTH.sub(b"/Length %d" % len(dec), new_head, count=1)
            obj = new_head + obj[sm.start():sm.end()] + dec + tail
        offsets[num] = pos
        gens[num] = gen
        chunks.append(obj)
        pos += len(obj)

    # Table xref d'origine : on garde la liste des entrées (libres comprises).
    xref_start_old = int(data[sx + len(b"startxref"):].split()[0])
    xref_txt = data[xref_start_old:trailer_pos]
    lines = xref_txt.split(b"\n")
    if lines[0].strip() != b"xref":
        return None
    entries: list[tuple[int, bytes | None]] = []
    idx = 1
    while idx < len(lines):
        line = lines[idx].strip()
        if not line:
            idx += 1
            continue
        parts = line.split()
        if len(parts) == 2 and parts[0].isdigit() and parts[1].isdigit():
            start, count = int(parts[0]), int(parts[1])
            idx += 1
            for k in range(count):
                e = lines[idx]
                idx += 1
                entries.append((start + k, e[17:18]))
            continue
        break
    if not entries:
        return None
    xref_pos = pos
    xref = [b"xref\n", b"0 %d\n" % len(entries)]
    for num, flag in entries:
        if flag == b"f" or num not in offsets:
            xref.append(b"0000000000 65535 f \n")
        else:
            xref.append(b"%010d %05d n \n" % (offsets[num], gens[num]))
    trailer = data[trailer_pos:sx]
    out = b"".join(chunks) + b"".join(xref) + trailer + b"startxref\n%d\n%%%%EOF\n" % xref_pos
    return out


def optimize_pdf(path: Path) -> tuple[int, int]:
    """Optimise le PDF en place. Renvoie (taille avant, taille après)."""
    path = Path(path)
    data = path.read_bytes()
    try:
        new = strip_ascii85(data)
        if new is None or len(new) >= len(data):
            return len(data), len(data)
        # Vérification : mêmes flux décodés, fichier lisible.
        if _streams_payloads(new) != _streams_payloads(data):
            return len(data), len(data)
        import io
        try:
            from pypdf import PdfReader  # facultatif
            a, b = PdfReader(io.BytesIO(data)), PdfReader(io.BytesIO(new))
            if len(a.pages) != len(b.pages):
                return len(data), len(data)
        except ImportError:
            pass
    except Exception:
        return len(data), len(data)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_bytes(new)
    tmp.replace(path)
    return len(data), len(new)
