"""Inspect the standalone builds themselves. No browser or network access."""
from base64 import b64decode
from hashlib import sha256
from pathlib import Path
import os
import re

root = Path(__file__).resolve().parents[1]
vendor = (root / 'three-bundle.js').read_text(encoding='utf8')
licence = (root / 'THREE-LICENSE.txt').read_text(encoding='utf8')
game = Path(os.environ.get('KITEPOST_GAME', root / 'Kitepost-Bay-Next.html'))
designer = root / 'Skin-Designer.html'


def offline(file):
    text = file.read_text(encoding='utf8')
    assert '@@' not in text, file.name + ' contains a template placeholder'
    assert text.count(vendor) == 1 and text.count(licence) == 1, file.name + ' vendor or licence'
    code = text.replace(vendor, '').replace(licence, '')
    assert not re.search(r'<(?:iframe|embed|form)\b|(?:\b(?:src|href)\s*=\s*["\']|@import\s+|url\(\s*["\']?)(?:https?:|//)', code, re.I)
    assert not re.search(r'\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|window\.open|importScripts)\s*\(', code)
    assert not re.search(r'@font-face\b|<script\b[^>]*\bsrc=', code, re.I)
    # An SVG namespace is an identifier, never a remote image.
    assert 'http://' not in code.replace('http://www.w3.org/2000/svg', '') and 'https://' not in code
    print(file.name, file.stat().st_size, sha256(file.read_bytes()).hexdigest())
    return code


if __name__ == '__main__':
    text = offline(game)
    offline(designer)
    assert not re.search(r'<(?:textarea|input type="(?:email|password|file|url)")\b|contenteditable=', text, re.I)
    fields = [m for m in re.findall(r'<input\b[^>]*>', text, re.I)
              if not re.search(r'\btype="(?:range|checkbox|radio)"', m)]
    allowed = {'faceInput', 'outfitNumber', 'roleDigits'}
    assert len(fields) == len(allowed) and all(any('id="'+i+'"' in s for s in fields) for i in allowed), fields
    print('Only three local code boxes for face, clothes and island wear.')
    # Track keys are independent of build.py. A swapped score also fails.
    themes = 'Harbor Promenade Cloud Captain Canopy Frost Lamps Tides Maple Candy Bamboo Neon Dream Patrol'.split()
    ids = {'got': 'Got', 'step': 'Step', 'openfx': 'Open', 'tune': 'Harbor'}
    extra = {'clink': 'IceClink', 'drum': 'ParadeHit', 'block': 'HollowTap'}
    elements = re.findall(r'<audio\b([^>]*)>', text)
    assert len(elements) == 4
    files = set()
    for entry in elements:
        element = re.search(r'\bid="(\w+)"', entry)[1]
        assert (' loop' in entry) == (element == 'tune') and 'autoplay' not in entry
        for key, fmt, payload in re.findall(r'(src|data-\w+)="data:audio/(\w+);base64,([^"]+)"', entry):
            tag = key.removeprefix('data-')
            stem = ids[element] if key == 'src' else tag if element == 'tune' else extra[tag]
            assert key == 'src' or (element == 'tune' and stem in themes) or (element == 'openfx' and tag in extra)
            ext = {'mpeg': '.mp3', 'wav': '.wav'}[fmt]
            file = root / (stem + ext)
            data = b64decode(payload, validate=True)
            assert len(data) > 100 and file not in files and file.read_bytes() == data, (element, stem)
            print(element, file.name, len(data), sha256(data).hexdigest())
            files.add(file)
    assert {f.stem for f in files} == set(themes + list(ids.values()) + list(extra.values()))
    assert len(files) == 20 and len({sha256(f.read_bytes()).digest() for f in files}) == 20
    print('All 14 music selections and 6 effects match the source files, with one loop element.')
