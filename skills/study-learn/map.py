#!/usr/bin/env python3
"""Draw the «Topic map» section: topic in the centre, branches out to both sides,
pieces hanging from each branch. Prints the HTML section to paste before the vocabulary.

Usage: python3 -I map.py map.json > map.html

map.json:
{
  "center": ["Software architecture", "decisions that are hard to undo"],
  "branches": [
    {"name": "Code", "sub": "how it is organized",
     "items": [["Hexagonal", "ports and adapters", "e3"], ...]},
    ...
  ]
}
Branches alternate left and right. Up to 6 branches and 5 items each.
Keep names under ~20 characters and subs under ~26 so they fit their box.
"""
import html
import json
import sys

MONO = 'font-family="Geist Mono, ui-monospace, monospace"'
SID = 'dmap'
CW, CH, BW, BH = 190, 48, 150, 48
GAP, GROUP_GAP, TOP = 12, 40, 20
CX, CENTER_W, CENTER_H = 420, 160, 60
LEFT_TRUNK, RIGHT_TRUNK = 400, 600
LEFT_BX, RIGHT_BX = 230, 620
LEFT_CX, RIGHT_CX = 10, 800


def esc(text):
    return html.escape(text, quote=False)


def box(x, y, w, h, name, sub, hot=False):
    style = 'fill:var(--ochre-s);stroke:var(--ochre)' if hot else 'fill:var(--paper);stroke:var(--hair)'
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" style="{style}"/>'
    out += f'<text x="{x+14}" y="{y+22}" fill="currentColor" font-size="13" font-weight="600">{esc(name)}</text>'
    if sub:
        out += f'<text x="{x+14}" y="{y+39}" {MONO} font-size="11" style="fill:var(--muted)">{esc(sub)}</text>'
    return out


def line(points, head=True):
    d = 'M' + ' L'.join(f'{x} {y}' for x, y in points)
    marker = f' marker-end="url(#m-{SID})"' if head else ''
    return f'<path d="{d}" fill="none" style="stroke:var(--muted)" stroke-width="1.5"{marker}/>'


def main(path):
    data = json.loads(open(path).read())
    center_name, center_sub = data['center']
    branches = data['branches']
    if not 2 <= len(branches) <= 6:
        sys.exit('use between 2 and 6 branches')
    sides = {'L': [], 'R': []}
    for i, b in enumerate(branches):
        if not 1 <= len(b['items']) <= 5:
            sys.exit(f'{b["name"]}: use between 1 and 5 items')
        sides['L' if i % 2 == 0 else 'R'].append(b)

    def side_height(bs):
        return sum(len(b['items']) * (CH + GAP) - GAP for b in bs) + GROUP_GAP * (len(bs) - 1)

    height = max(side_height(sides['L']), side_height(sides['R'])) + 2 * TOP
    cy = height // 2 - CENTER_H // 2
    lines, nodes = '', ''
    for side, bs in sides.items():
        y = TOP + (height - 2 * TOP - side_height(bs)) // 2
        trunk = LEFT_TRUNK if side == 'L' else RIGHT_TRUNK
        bx = LEFT_BX if side == 'L' else RIGHT_BX
        kx = LEFT_CX if side == 'L' else RIGHT_CX
        centers = [height // 2]
        for b in bs:
            ys = [y + k * (CH + GAP) for k in range(len(b['items']))]
            bcy = (ys[0] + ys[-1] + CH) // 2
            centers.append(bcy)
            by = bcy - BH // 2
            if side == 'L':
                lines += line([(trunk, bcy), (bx + BW + 2, bcy)])
                bus = bx - 15
                lines += line([(bx, bcy), (bus, bcy)], head=False)
                child_edge = kx + CW + 2
            else:
                lines += line([(trunk, bcy), (bx - 2, bcy)])
                bus = bx + BW + 15
                lines += line([(bx + BW, bcy), (bus, bcy)], head=False)
                child_edge = kx - 2
            lines += line([(bus, ys[0] + CH // 2), (bus, ys[-1] + CH // 2)], head=False)
            for (name, sub, scene), ky in zip(b['items'], ys):
                lines += line([(bus, ky + CH // 2), (child_edge, ky + CH // 2)])
                nodes += f'<a href="#{scene}" class="mlink">' + box(kx, ky, CW, CH, name, sub) + '</a>'
            nodes += box(bx, by, BW, BH, b['name'], b.get('sub', ''))
            y = ys[-1] + CH + GROUP_GAP
        edge = CX if side == 'L' else CX + CENTER_W
        lines += line([(edge, height // 2), (trunk, height // 2)], head=False)
        lines += line([(trunk, min(centers)), (trunk, max(centers))], head=False)
    nodes += box(CX, cy, CENTER_W, CENTER_H, center_name, center_sub, hot=True)

    desc = esc(f'In the center, {center_name}. ' + ' '.join(
        f'{b["name"]}: {", ".join(i[0] for i in b["items"])}.' for b in branches))
    svg = (f'<svg class="map" viewBox="0 0 1000 {height}" role="img" aria-labelledby="{SID}-t {SID}-d" font-family="Inter, system-ui, sans-serif">'
           f'<title id="{SID}-t">Map of {esc(center_name)}</title><desc id="{SID}-d">{desc}</desc>'
           f'<defs><marker id="m-{SID}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--muted)"/></marker></defs>'
           + lines + nodes + '</svg>')
    print(f'''
  <section class="map-sec" id="map" aria-labelledby="h-map">
    <h2 class="chap-h" id="h-map" style="padding-top:40px">Topic map</h2>
    <p class="caption">The whole topic at a glance. Branches come out of the center, and each branch holds its pieces. <strong>Click a piece</strong> to jump to its section.</p>
    <figure class="fig">
      {svg}
      <figcaption class="note soft">Compare it with yours: are you missing a branch or a piece, or did you put one somewhere else?</figcaption>
    </figure>
  </section>
''')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
