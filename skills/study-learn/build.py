#!/usr/bin/env python3
"""Assemble a study-learn guide: inline CSS and JS, then check it.

Usage: python3 -I build.py <src.html> <out.html>
"""
import re
import shutil
import subprocess
import sys
from pathlib import Path

TPL = Path(__file__).resolve().parent / 'templates'


def main(src_path: str, out_path: str) -> int:
    src = Path(src_path).read_text()
    parts = {
        '{{css}}': (TPL / 'base.css').read_text() + '\n<style>\n' + (TPL / 'study.css').read_text() + '</style>',
        '{{study-js}}': (TPL / 'study.js').read_text(),
        '{{tail}}': (TPL / 'tail.js').read_text(),
    }
    out = src
    for key, value in parts.items():
        out = out.replace(key, value)
    problems = [f'unfilled placeholder: {p}' for p in sorted(set(re.findall(r'\{\{[^}]*\}\}', out)))]

    terms = set(re.findall(r"^\s*\['[\w-]+','([^']+)'.*,(?:'\d+'|null)\],?$", src, re.M))
    for related in re.findall(r"\],\[((?:'[^']*',?)*)\],(?:'\d+'|null)\]", src):
        problems += [f'«See also» points to a missing term: {r}'
                     for r in re.findall(r"'([^']+)'", related) if r not in terms]

    scenes = re.findall(r'<section class="scene" id="(e\d+)"', src)
    for scene in re.findall(r",(?:'(\d+)')\]", src):
        if f'e{scene}' not in scenes:
            problems.append(f'term links to a missing scene: e{scene}')

    for sid in scenes:
        body = src[src.index(f'id="{sid}"'):]
        body = body[:body.index('</section>')]
        if '<span>In more depth</span>' not in body:
            problems.append(f'{sid}: missing «In more depth» accordion')
        if not re.search(r'<span>(An analogy|A real example)</span>', body):
            problems.append(f'{sid}: missing «An analogy» or «A real example» accordion')
        if 'class="svoc"' not in body:
            problems.append(f'{sid}: missing vocabulary row (footer.svoc)')
        for slug in re.findall(r'class="rel" href="#(t-[a-z0-9-]+)"', body):
            if not any(slugify(t) == slug for t in terms):
                problems.append(f'{sid}: vocabulary link to a missing term: {slug}')

    quiz = re.search(r'window\.QUIZ=\[([\s\S]*?)\n\];', src)
    count = len(re.findall(r'^ \[', quiz.group(1), re.M)) if quiz else 0
    if count != 10:
        problems.append(f'quiz has {count} questions, expected 10')

    if '<meta charset="utf-8">' not in src:
        problems.append('missing <meta charset="utf-8"> (the guide breaks when opened locally)')

    for char, name in (('—', 'long dash'), ('·', 'middle dot')):
        if char in src:
            problems.append(f'{name} found {src.count(char)} times (see WRITING.md)')

    Path(out_path).write_text(out)
    if shutil.which('node'):
        for i, script in enumerate(re.findall(r'<script>([\s\S]*?)</script>', out)):
            check = subprocess.run(['node', '-e', 'new Function(require("fs").readFileSync(0,"utf8"))'],
                                   input=script, text=True, capture_output=True)
            if check.returncode:
                problems.append(f'script {i} does not parse: ' + check.stderr.strip().splitlines()[-1])
    else:
        problems.append('node not found: scripts were not checked')

    print(f'{out_path}: {len(out):,} bytes, {len(terms)} terms, {len(scenes)} scenes, {count} questions')
    for p in problems:
        print('  ✗', p)
    return 1 if problems else 0


def slugify(text: str) -> str:
    import unicodedata
    text = ''.join(c for c in unicodedata.normalize('NFD', text.lower()) if not unicodedata.combining(c))
    return 't-' + re.sub(r'[^a-z0-9]+', '-', text).strip('-')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    sys.exit(main(sys.argv[1], sys.argv[2]))
