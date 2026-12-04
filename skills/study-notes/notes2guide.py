#!/usr/bin/env python3
"""Turn the numbered notes of a notes.md into the #notes section of a study guide.

Usage: python3 -I notes2guide.py <notes.md> <src.html>

Only notes with a "## N. Title" heading are taken. A "# Heading" before them becomes
the group title. The section is replaced if it exists; otherwise it goes after
#recap (or #questions, or #test).
"""
import html
import re
import sys
from pathlib import Path

CHEV = ('<svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" '
        'stroke="currentColor" stroke-width="2" stroke-linecap="round" '
        'stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>')


def inline(text: str) -> str:
    out = html.escape(text, quote=False)
    out = re.sub(r'`([^`]+)`', r'<code>\1</code>', out)
    out = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', out)
    return out


def table(rows: list[str]) -> str:
    cells = [[c.strip() for c in r.strip().strip('|').split('|')] for r in rows]
    head, body = cells[0], [r for r in cells[1:] if not all(re.fullmatch(r':?-+:?', c) for c in r)]
    th = ''.join(f'<th>{inline(c)}</th>' for c in head)
    trs = ''.join('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in r) + '</tr>' for r in body)
    return f'<table class="acc-table"><thead><tr>{th}</tr></thead><tbody>{trs}</tbody></table>'


def body(lines: list[str]) -> str:
    out, i = [], 0
    while i < len(lines):
        line = lines[i]
        if line.startswith('```'):
            lang = line[3:].strip()
            j = i + 1
            while j < len(lines) and not lines[j].startswith('```'):
                j += 1
            code = html.escape('\n'.join(lines[i + 1:j]), quote=False)
            hl = '' if lang in ('ts', 'typescript', 'js') else ' data-hl'
            out.append(f'<pre class="code ex"{hl}>{code}</pre>')
            i = j + 1
        elif line.startswith('|'):
            j = i
            while j < len(lines) and lines[j].startswith('|'):
                j += 1
            out.append(table(lines[i:j]))
            i = j
        elif line.startswith('>'):
            j = i
            while j < len(lines) and lines[j].startswith('>'):
                j += 1
            text = ' '.join(l.lstrip('> ').strip() for l in lines[i:j])
            out.append(f'<p class="from">{inline(text)}</p>')
            i = j
        elif line.startswith('- '):
            j = i
            while j < len(lines) and lines[j].startswith('- '):
                j += 1
            out.append('<ul>' + ''.join(f'<li>{inline(l[2:])}</li>' for l in lines[i:j]) + '</ul>')
            i = j
        elif line.strip():
            j = i
            while j < len(lines) and lines[j].strip() and not re.match(r'(```|\||>|- )', lines[j]):
                j += 1
            out.append(f'<p>{inline(" ".join(l.strip() for l in lines[i:j]))}</p>')
            i = j
        else:
            i += 1
    return '\n        '.join(out)


def parse(md: str) -> list[tuple[str, list[tuple[str, str]]]]:
    groups, group, note, lines = [], None, None, []

    def flush():
        if note and group is not None:
            group[1].append((note, body(lines)))

    for line in md.splitlines():
        if line.startswith('# '):
            flush()
            note, lines = None, []
            group = (line[2:].strip(), [])
            groups.append(group)
        elif re.match(r'## \d+\. ', line):
            flush()
            note, lines = line[3:].strip(), []
        elif line.startswith('## '):
            flush()
            note, lines = None, []
        elif line.strip() == '---':
            continue
        elif note:
            lines.append(line)
    flush()
    return [g for g in groups if g[1]]


def section(groups) -> str:
    parts = ['<section class="notes-sec" id="notes" aria-labelledby="h-notes">',
             '    <h2 class="chap-h" id="h-notes" style="padding-top:40px">Your notes</h2>',
             '    <p class="caption">What was hard to understand while studying and in the katas, each note with the question it came from.</p>']
    for title, notes in groups:
        parts.append(f'    <h3 class="doubt-h">{inline(title)}</h3>')
        for name, content in notes:
            parts.append(f'    <details class="acc note">\n'
                         f'      <summary><span>{inline(name)}</span>{CHEV}</summary>\n'
                         f'      <div class="acc-body">\n        {content}\n      </div>\n'
                         f'    </details>')
    parts.append('  </section>')
    return '\n'.join(parts)


def main(md_path: str, src_path: str) -> int:
    groups = parse(Path(md_path).read_text())
    if not groups:
        print('no numbered notes (## N. Title) found', file=sys.stderr)
        return 1
    src = Path(src_path).read_text()
    new = section(groups)
    old = re.search(r'<section class="notes-sec" id="notes".*?</section>', src, re.S)
    if old:
        src = src[:old.start()] + new + src[old.end():]
    else:
        for sid in ('recap', 'questions', 'test'):
            m = re.search(rf'<section [^>]*id="{sid}".*?</section>', src, re.S)
            if m:
                src = src[:m.end()] + '\n\n\n  ' + new + src[m.end():]
                break
        else:
            print('no #recap, #questions or #test section to insert after', file=sys.stderr)
            return 1
    Path(src_path).write_text(src)
    print(f'{sum(len(n) for _, n in groups)} notes in {len(groups)} group(s) → #notes')
    return 0


if __name__ == '__main__':
    sys.exit(main(*sys.argv[1:3]) if len(sys.argv) == 3 else (print(__doc__), 2)[1])
