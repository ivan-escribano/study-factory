# Conventions shared by every skill

## Workspace

Everything lives under `$STUDY_HOME` (default `~/study`). Resolve it with
`echo "${STUDY_HOME:-$HOME/study}"`. If it does not exist, create it with `README.md` and
`HISTORY.md` from `templates/` in this folder.

```
$STUDY_HOME/
├── README.md              topics table: topic, step, guide link
├── HISTORY.md             one line per thing done, newest first
└── <topic>/
    ├── guide/             src.html, map.json, <topic>.html, artifact.txt
    ├── notes.md           questions turned into notes
    ├── review.md          spaced review questions
    └── katas/             README.md (ideas), catalog/, done/
```

Topic folders are lowercase slugs (`software-architecture`).

## Which topic

The one in the argument or the conversation. If there is none, the one in the first row of
`HISTORY.md`.

## Paths

Paths in a skill are relative to that skill's folder. Other skills are siblings:
`../study-learn/build.py`.

## Updating the guide

Any skill that adds to the guide finishes the same way, from `$STUDY_HOME/<topic>/guide/`:

```bash
python3 -I ../study-learn/build.py src.html <topic>.html     # path relative to the skill
```

Fix until it comes out clean. Then publish: with an Artifact tool, to the same URL as
`artifact.txt`; without one, the built file is the guide.

## Finishing a phase

Add one line at the top of the `HISTORY.md` table: date, topic, what was done.

## Writing

Everything the skills write follows `WRITING.md` in this folder.
