"""Assemble the offline game and the artist's standalone fitting room."""
import ast
import base64
import json
import re
from pathlib import Path
import sys

root = Path(__file__).resolve().parent
game = 'Kitepost-Bay-Next.html'
designer = 'Skin-Designer.html'
wardrobe = ['lookbook', 'embroidery', 'look-hats', 'look-pixels', 'look-scenes', 'look-icons', 'clothes', 'tailoring', 'closet']
modules = ['town-rules', 'icons', 'illustrations', 'skins', *wardrobe, 'story-art', 'quests', 'salon', 'face-card', 'print-room', 'life', 'job-work', 'activities', 'pierart', 'midway', 'ride-pair', 'ride-print',
           'voyages', 'island-wear', 'island-hats', 'hand-props', 'tool-play', 'tool-art', 'island-rack', 'nature', 'festival-plans', 'festival-floats', 'festival-scenery', 'festival-edges', 'festival', 'festival-show', 'fauna', 'trails', 'trail-sets', 'hideaways', 'little', 'hideout-art', 'paper-engine', 'fold-art', 'book-tree', 'book-snow', 'book-lion', 'book-tide', 'book-rail', 'book-sundae', 'book-panda', 'book-rover', 'book-moon', 'book-dragon', 'bedtime', 'charms', 'charm-art', 'friends-walk', 'day-out', 'breeze', 'letters', 'woodland-letters', 'lagoon-letters', 'spring-letters', 'lettercraft', 'letter-drawings', 'letter-view', 'parcels', 'models', 'shelf', 'fox', 'produce', 'glasshouse', 'glass-art', 'forecourt', 'ferries', 'after-hours', 'lanternlight', 'daylight', 'landmarks', 'island-garden', 'guest-tales', 'window-guests', 'guest-corner', 'guest-frames', 'guest-play', 'bay-signs', 'cabinet-crafts', 'cabinet-shows', 'table-rewards', 'rooms', 'terraces', 'bay-art', 'ticket-view', 'expedition', 'team', 'patrol', 'guard-art', 'reactions', 'playhouse', 'friends', 'guardians', 'rescue-rules', 'pocket-art', 'relief', 'pocket-stories', 'notebook', 'invitations', 'tea-tray', 'day-plans', 'tea-talk', 'tea-stage', 'tea-cards', 'tea-party', 'passport', 'rescue-sky', 'sky-rescue', 'duel-art', 'watch-cast', 'watch-pixel', 'watch-motion', 'night-watch', 'watch-stage', 'hands', 'ink-tray', 'counter-stage', 'counter-critters', 'tide-guests', 'twin-scenes', 'check-in', 'guest-house', 'junction', 'turntable', 'sky-trail', 'maze-trip', 'stitch-art', 'stitch-games', 'tray-art', 'serve', 'bead-string', 'string-games', 'scale-art', 'scales', 'echo-show', 'echo-games', 'type-words', 'relay-scene', 'edition', 'type-play', 'minigames', 'coast', 'shore-rooms', 'shore-streets', 'millworks', 'strand', 'window-play', 'shore-props', 'shore-art', 'shore-games', 'wharf', 'islet', 'first-flight', 'tiny-pilots', 'flight-lodges', 'flight-rooms', 'postcard-table', 'navigation', 'workrooms', 'counter-staff', 'workroom-art', 'workroom-pixel', 'work-yard', 'homestead', 'profiles', 'scenery', 'arbor', 'pier3d', 'harbour', 'street', 'rig',
           'world', 'pierpixel', 'flat', 'visits', 'controller', 'island-roofs', 'islands', 'seaplane', 'journey', 'atlas', 'decor', 'inspection-art', 'reunion', 'picnic-art', 'kite-picnic', 'discover', 'arrival', 'wordart', 'word-cards', 'reply-cards', 'club-tables', 'clubgames', 'townlife', 'town', 'phrases', 'players', 'sim-kids', 'street-bar', 'request-art', 'friend-book', 'satchel', 'ginger', 'street-ink', 'errands', 'uniforms', 'careers-path', 'quest-book', 'wayfinding', 'reading', 'core']


def read(file):
    return (root / file).read_text(encoding='utf-8')


def compile_skins():
    """Read the artist's literal catalogue as data, without executing JS."""
    text = read('skins.js')
    source = text.split('const skinCatalog=', 1)[1].split('function skinPixels', 1)[0].strip()
    # Preserve the original unquoted JS keys and single quotes as well as JSON
    # exports. Only rewrite bare keys outside strings. Slot zero is reserved.
    source = re.sub(r'^\[\s*null\s*,', '[None,', source)
    token = r"""("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|([a-zA-Z]+)(?=\s*:)"""
    source = re.sub(token, lambda m: m[1] or '"'+m[2]+'"', source)
    catalogue = ast.literal_eval(source)
    palette = ast.literal_eval(text.split('const studioPalette=', 1)[1].splitlines()[0])
    def colour(value):
        return type(value) is int and 0 <= value < len(palette)
    if type(catalogue) is not list or len(catalogue) < 5 or catalogue[0] is not None:
        raise ValueError('Keep slot zero and the four original skins in skins.js')

    # Keep old pasted entries usable. New designs can live as individual data
    # files. File names and directory ordering never decide ownership.
    items = [(f'skins.js entry {i}', skin) for i, skin in enumerate(catalogue[1:], 1)]
    for file in sorted((root / 'outfits').glob('*.json')):
        items.append((file.name, json.loads(file.read_text(encoding='utf-8-sig'))))
    fields = set('id names price f base hat pants ears sole trim ink rows'.split())
    for origin, skin in items:
        def check(valid, field):
            if not valid:
                raise ValueError(f'{origin}: {field}')

        check(type(skin) is dict and set(skin) == fields, 'use an exported skin file')
        check(type(skin['id']) is int and skin['id'] > 0, 'invalid permanent ID')
        check(type(skin['names']) is list and len(skin['names']) == 2 and all(
            type(n) is str and n.strip() and not re.search('[<>&]', n) for n in skin['names']
        ), 'check both names')
        check(type(skin['price']) is int and 0 < skin['price'] < 2**53, 'invalid Shell price')
        check(skin['ears'] in ('long', 'round', 'point', 'fin') and type(skin['f']) is int
              and skin['f'] in (0, 1, 2), 'unknown silhouette or cut')
        check(all(type(skin[k]) is str and re.fullmatch('#[0-9a-fA-F]{6}', skin[k])
                  for k in ('sole', 'trim')), 'check the shoes and trim colours')
        check(all(colour(skin[k]) for k in ('hat', 'base', 'pants')), 'unknown palette colour')
        check(type(skin['ink']) is dict and all(re.fullmatch('[a-zA-Z]', k) and colour(v)
              for k, v in skin['ink'].items()), 'invalid ink table')
        check(type(skin['rows']) is list and len(skin['rows']) == 8 and all(
            type(row) is str and len(row) == 8 and all(
                mark == '.' or mark in skin['ink'] for mark in row
            ) for row in skin['rows']), 'expected an 8 by 8 pattern with known inks')

    compiled = [None]
    for origin, skin in sorted(items, key=lambda item: item[1]['id']):
        if skin['id'] != len(compiled):
            raise ValueError(f'{origin}: expected permanent ID {len(compiled)}. '
                             'Reopen the rebuilt designer for the next ID.')
        compiled.append(skin)
    data = json.dumps(compiled, ensure_ascii=False, separators=(',', ':')).replace('@', r'\u0040')
    return text[:text.index('const skinCatalog=')] + 'const skinCatalog=' + data + '\n' + text[text.index('function skinPixels'):]


def build(out):
    skins = compile_skins()

    def script(name):
        return skins if name == 'skins' else read(name + '.js')

    if out.name == designer:
        src = read('designer.html').replace('@@CLOSET_STYLE@@', read('closet.css'))
        for name in ('salon', 'rig', 'skins', 'world', *wardrobe, 'flat'):
            src = src.replace(f'@@{name.upper()}@@', script(name))
    else:
        src = read('game.html')
        for file in ('Harbor.mp3', 'Promenade.mp3', 'Cloud.mp3', 'Captain.mp3', 'Canopy.mp3', 'Frost.mp3', 'Lamps.mp3', 'Tides.mp3', 'Maple.mp3', 'Candy.mp3', 'Bamboo.mp3', 'Neon.mp3', 'Patrol.mp3', 'Dream.mp3', 'Got.mp3', 'Open.mp3', 'Step.wav', 'IceClink.wav', 'ParadeHit.wav', 'HollowTap.wav'):
            payload = base64.b64encode((root / file).read_bytes()).decode('ascii')
            src = src.replace('@@' + Path(file).stem + '@@', payload)
        src = src.replace('@@ORDERS@@', read('Orders.json') + ';')
        src = src.replace('@@GAME@@', '\n;\n'.join(script(name) for name in modules))
        styles = ['bay', 'illustrations', 'homestead', 'islands', 'atlas', 'seaplane', 'decor', 'arrival', 'closet', 'midway', 'ride-print', 'townlife', 'voyages', 'workshops', 'counters', 'island-rack', 'festival', 'daylight', 'rescue', 'notebook', 'tea', 'passport', 'salon', 'wayfinding', 'glasshouse', 'guest-play', 'shore', 'inspection', 'lessons', 'reunion', 'kite-picnic', 'club-tables', 'job-work', 'print-room', 'flight-school', 'bedtime', 'town']
        src = src.replace('@@STYLE@@', '\n'.join(read(name + '.css') for name in styles))
        assert src.lower().count('</script>') == 2
    src = src.replace('@@LICENSE@@', read('THREE-LICENSE.txt'))
    src = src.replace('@@VENDOR@@', read('three-bundle.js'))
    assert '@@' not in src
    out.write_text(src, encoding='utf-8')
    print(out, out.stat().st_size)


if __name__ == '__main__':
    if len(sys.argv) > 1:
        build(Path(sys.argv[1]))
    else:
        build(root / game)
        build(root / designer)
