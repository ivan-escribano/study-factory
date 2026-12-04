<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
  <img alt="Study Factory: AI prepares and corrects. You do the thinking." src="assets/logo-light.svg" width="560">
</picture>
</div>

**We built pipelines so AI writes better code. We built none so we keep thinking better.**

Study Factory is a study pipeline for software engineers, built as a set of
[Claude Code](https://claude.com/claude-code) skills. You pick a topic; the AI prepares the
material and corrects your work; **you** do the reading, the recalling, the explaining, the
drawing and the coding. Every step makes your brain produce something, and every product gets
feedback.

```
 PIPELINE FOR CODE                      PIPELINE FOR YOU
 spec → grill → plan → build → CI       guide → quiz → questions → recap → diagram → kata
                                          └── review at 3 days, 1 week, 1 month, 3 months
 the agent gets better every week       you get better every week
```

- [The problem](#the-problem)
- [The gap](#the-gap-pipelines-for-code-none-for-people)
- [What the research says about learning](#what-the-research-says-about-learning)
- [Design principles](#design-principles)
- [The flow, step by step](#the-flow-step-by-step)
- [Spaced review](#spaced-review)
- [Why it is built this way](#why-it-is-built-this-way)
- [Install](#install), [Workspace](#workspace), [Repo layout](#repo-layout), [Formats](#formats)

---

## The problem

Developers have never shipped this much. Contribution graphs are greener than ever, pull
requests are bigger than ever, and a feature that took a week takes an afternoon.

And yet many of us notice the same thing: **for the first time, more output comes with less
learning.** You close the day with a dozen merged changes and cannot say what you learned. A
bug you would have reasoned through a year ago now sends you straight to the agent. Reaching
for the AI has become the first reflex, before thinking.

This is not only a feeling:

- **Microsoft Research and Carnegie Mellon (CHI 2025)** surveyed 319 knowledge workers about
  their use of generative AI. The more people trusted the AI, the less critical thinking they
  reported doing; the more they trusted themselves, the more they did. The effort shifted from
  solving problems to checking and stitching together the AI's answers.
  (Lee et al., *The Impact of Generative AI on Critical Thinking*, CHI 2025)
- **MIT Media Lab (2025)** had 54 people write essays with ChatGPT, with a search engine or
  with nothing, while recording their brain activity. The ChatGPT group showed the least
  engagement and struggled to quote essays they had just "written". The authors call it
  *cognitive debt*: what the tool does for you, you do not learn to do yourself. It is a
  preprint on a single task and a small sample, so read it as a signal, not a verdict.
  ([Kosmyna et al., 2025](https://arxiv.org/abs/2506.08872))

The point is not that AI is bad. The point is about **your** ability: if you stop exercising
the part of you that reasons, it weakens, however good the tool gets.

## The gap: pipelines for code, none for people

The industry answered "AI code is messy" with process. We have:

- **Spec-driven development:** a written spec is the source of truth, and the agent goes
  through specify → plan → tasks → implement, with a human approving at each checkpoint
  (GitHub Spec Kit, AWS Kiro).
- **Software factories:** many agents in parallel take work from an issue queue to a reviewed
  pull request, through triage, spec, implementation, review and verification. At the extreme,
  the *dark factory*: a requirements document goes in, code reaches production, and no human
  reads it on the way.

All of that makes the **code** better every week. Nothing in it makes the **developer**
better. And the whole line depends on one thing it does not produce: the judgment of the
person who approves the spec, answers the grill and reads the review.

```
 before:  code is expensive  → knowing how to write it   = value
 now:     code is cheap      → knowing how to judge it   = value
          (is it right? is it what was asked? can it be simpler?)
```

When code is cheap, judgment is the scarce resource. And the same tool that makes code cheap
wears judgment down if you do nothing about it. Willpower is not a plan: nobody trusts an
agent to "remember" to run the tests, we put the tests in the pipeline. **Study Factory puts
your thinking in a pipeline too.**

## What the research says about learning

The most cited review of study techniques, by John Dunlosky and colleagues, rated ten common
techniques by the evidence behind them
([Dunlosky et al., 2013](https://journals.sagepub.com/doi/10.1177/1529100612453266)):

| Technique | Utility | Why |
|---|---|---|
| **Practice testing** (retrieving from memory) | **High** | Pulling an answer out strengthens it far more than reading it again |
| **Distributed practice** (spacing study over time) | **High** | Coming back after you have started to forget makes it stick |
| Elaborative interrogation (asking "why?") | Moderate | Connects the new idea with what you already know |
| Self-explanation (explaining it to yourself) | Moderate | Forces you to find the gaps in your understanding |
| Interleaved practice (mixing problem types) | Moderate | Teaches you to choose the method, not just apply it |
| Summarization | Low | Most people summarize by copying with the text in front of them |
| Highlighting, rereading | Low | They create familiarity ("this rings a bell"), not recall |

Two older findings point the same way:

- **The testing effect:** students who took tests on a text remembered much more a week later
  than students who reread it, even though rereading *felt* more effective
  ([Roediger and Karpicke, 2006](https://doi.org/10.1111/j.1467-9280.2006.01693.x)).
- **The generation effect:** information you produce yourself is remembered better than
  information you read ([Slamecka and Graf, 1978](https://doi.org/10.1037/0278-7393.4.6.592)).
  Robert Bjork calls these *desirable difficulties*: what costs a bit more effort while
  studying is what stays.

The common thread:

```
 reading              → you RECOGNIZE   ("yes, I have seen this")
 producing + feedback → you RECALL      ("I can explain it, and I know where I was wrong")
                        and CONNECT
```

**A note on summaries.** Summarizing scores low in the review because, done the usual way
(with the text open, paraphrasing), it barely makes you think. The recap in Study Factory is
different on purpose: you write it **from memory**, in your own words, and then it gets
**corrected**. That makes it retrieval practice plus self-explanation, which is what the
evidence supports.

## Design principles

Each one comes straight from the sections above.

1. **The AI prepares and corrects. You produce.** The guide, the quiz questions, the kata
   statement and the corrections come from the AI. The answers, the recap, the diagram and the
   code come from you. Producing is where the learning happens, so it is never delegated.
2. **Everything you produce gets feedback.** A quiz without the right answer, a recap nobody
   reads or a kata nobody reviews teach much less. Each step closes with a correction that
   tells you what is right, what to fix and what is missing.
3. **Reading is the smallest part, and it is active.** The guide is not a wall of text: every
   concept comes with what it is for, the problem it solves, a diagram or code, an analogy or
   a real example, and an "Ask yourself" question. Reading still happens, but it connects.
4. **The 80/20 decides what goes in; depth is not negotiable.** A topic is cut down to the
   concepts that carry most of the weight, and each of those is explained in full. Six
   concepts understood beat twelve skimmed.
5. **When you are stuck, a hint, not the answer.** In katas the AI points you to what to look
   at. The solution comes only if you ask for it, and right after you have tried, when seeing
   it actually teaches.
6. **Your questions become your notes.** Notes are not a copy of the syllabus: they come from
   what *you* asked and got wrong, with the question that started each one. Your own mistakes
   are what you remember best.
7. **You come back before you forget.** Sessions are spread out (guide and quiz in one,
   recap and diagram in another, the kata on its own), and every topic keeps returning as
   review questions, later and later as you get them right.

## The flow, step by step

```
 1. GUIDE       /study-learn <topic>   shows the 80/20 outline → you say OK → builds the guide
       ▼
 2. READ        you                    sections, accordions, topic map, vocabulary
       ▼
 3. QUIZ        you, inside the guide  10 situation-based questions → Check
       ▼
 4. QUESTIONS   /study-ask             answers in the chat → "add them to the guide?"
       ▼
 5. RECAP       /study-recap           you write it from memory → gentle correction → saved
       ▼
 6. DIAGRAM     you                    draw the topic from memory, compare it with the map
       ▼
 7. KATA        /study-kata            a practice exercise; you write the code, the AI reviews
       ▼
    NOTES       /study-notes           your questions become notes, any time
    REVIEW      /study-review          questions due today, from everything above
```

`/study` is the conductor: it runs the review first if questions are due, then checks where a
topic is and runs (or tells you) what comes next.

| Step | The AI | You | Technique behind it |
|---|---|---|---|
| Guide | researches, picks the 80/20, writes and builds it | approve the outline, read | elaboration (analogies, examples, "why") |
| Quiz | writes 10 practical questions, explains each answer | answer them | practice testing |
| Questions | answers what is still unclear | ask | elaborative interrogation |
| Recap | corrects it **without rewriting it** | write it from memory | retrieval + self-explanation |
| Diagram | gives you the topic map to compare | draw it from memory | retrieval, connecting the pieces |
| Kata | proposes ideas, writes the statement, hints, reviews | **write the code** | practice, generation effect |
| Notes | turns your questions into notes | review them later | your own mistakes as material |
| Review | asks what is due, grades it, reschedules it | answer from memory | distributed practice, interleaving |

Why each step is shaped the way it is:

- **The quiz asks about situations, not definitions** ("you keep editing the same switch:
  which principle are you breaking?"). Recognizing a definition is easy; applying it is what
  you need at work.
- **The recap is corrected gently.** If the AI rewrote it perfectly, it would stop being yours,
  and the effort of writing it is the point. It marks what is right, at most three things to
  fix, and one or two missing essentials.
- **The diagram is drawn before looking at the map.** Comparing your version with the real one
  shows you exactly which connections you missed.
- **Review questions come from your own material first:** your notes, the mistakes in your
  recap, your kata reviews, the quiz questions you missed, and only then the guide. They ask
  you to explain, apply, draw or spot a bug, never to recite a definition.
- **Katas go by level.** Starter katas are walked through together, line by line, to see the
  shape once. Then beginner (alone, reference at hand), intermediate (hidden hints) and
  advanced (no hints, decisions justified in an ADR).

## Spaced review

Distributed practice is one of the two techniques with the strongest evidence, and the one
most study systems skip: once a topic is "done", nothing brings you back to it, and within
weeks much of it is gone.

`/study-review` keeps a `review.md` per topic with questions drawn from everything you did.
Each question sits in a box, and the box decides when it comes back (the Leitner system):

```
 BOX 1          BOX 2          BOX 3          BOX 4
 in 3 days      in 1 week      in 1 month     in 3 months
 (shaky)                                      (solid)

 right → up one box (comes back later)
 wrong → back to box 1 (comes back soon)
```

What you know barely shows up; what you keep missing follows you until it sticks. A session
is at most 10 questions, the most overdue first, topics mixed. Being a few days late is fine
(recalling something half-forgotten is the effort that makes it stay); reviewing too early is
what wastes time. You never track dates: `/study` tells you when something is due.

```markdown
| # | Question | Source | Box | Due |
|---|---|---|---|---|
| 4 | In CompleteTask, what goes in the constructor and what in execute? Why? | note 5 | 2 | 2026-12-11 |
```

## Why it is built this way

**One skill per phase.** Each phase runs when you are ready for it, often days apart, and has
one job. Splitting them keeps each skill short enough to follow exactly, and lets you redo a
single phase (a new recap, another kata) without touching the rest.

**A conductor that reads state from files.** `/study` decides the next step from
`HISTORY.md` and the topics table in `README.md`, not from memory of past conversations. Your
progress survives closing the terminal, switching machines or starting a fresh session.

**One guide per topic that keeps growing.** Your questions, your recap and your notes are
added to the same page as the material. A month later you review one place, and it shows the
topic *and* where you struggled with it.

**Notes are the source, the guide is the copy.** `notes.md` is plain Markdown you can edit; a
script turns it into the guide's "Your notes" section, so the HTML always comes out the same
and is never edited by hand.

**A build step that checks the guide.** `build.py` refuses a guide with a quiz that is not 10
questions, a section without its accordions or vocabulary row, a vocabulary link to a term that
does not exist, or a script that does not parse. Generated material needs the same guardrails
as generated code.

**Shared rules live in one place.** Where the workspace is, how a topic is picked, how the
guide is rebuilt and published: `CONVENTIONS.md`, read by every skill instead of repeated in
each one.

**Formats live in files, not in prompts.** The guide format is a real reference guide
(`architecture-src.html`), the kata format is `KATAS.md`, the note format is `EXAMPLE.md`, the
style rules are `WRITING.md`. The skills point to them, so improving a format means editing one
file.

**A plugin, so nothing clashes.** Loaded as a plugin, the skills are namespaced
(`study-factory:study-learn`) and never overwrite skills you already have.

## Install

Requirements: Claude Code, Python 3.10+, and Node (only used to check the guide's scripts when
building).

**As a plugin** (recommended; skills are namespaced):

```bash
git clone https://github.com/ivan-escribano/study-factory.git ~/study-factory
claude --plugin-dir ~/study-factory
```

**As plain skills** (copies them into `~/.claude/skills`, skipping any that already exist):

```bash
./install.sh
```

Your study material lives in a workspace, `~/study` by default. Set `STUDY_HOME` to use another
folder.

## Workspace

```
$STUDY_HOME/
├── README.md                 topics table: topic, step, guide link
├── HISTORY.md                one line per thing done, newest first
└── <topic>/
    ├── guide/                src.html, map.json, <topic>.html, artifact.txt
    ├── notes.md              your questions as notes
    ├── review.md             spaced review questions, their box and due date
    └── katas/
        ├── README.md         ideas by level, in progress, links
        ├── catalog/          one statement per kata
        └── done/<kata>/      your code and its review
```

If you have the Artifact tool in Claude Code, guides are published as private pages; if not,
the built HTML file is the guide, and you open it in a browser.

## Repo layout

```
skills/
├── study/          conductor, CONVENTIONS.md, WRITING.md, workspace templates
├── study-learn/    build.py, map.py, templates/ (CSS + JS), reference/
├── study-ask/      questions
├── study-recap/    recap correction
├── study-kata/     katas, KATAS.md
├── study-notes/    notes, EXAMPLE.md, notes2guide.py
└── study-review/   spaced review with Leitner boxes
examples/
└── software-architecture/   a full topic: guide, map, notes, review deck, katas, a finished kata
```

Open `examples/software-architecture/guide/software-architecture.html` in a browser to see a
complete guide, including the questions, recap and notes sections filled in.

## Formats

| Format | File |
|---|---|
| Guide: structure, sections, quiz, vocabulary | `skills/study-learn/reference/architecture-src.html` |
| Design system: tokens and components | `skills/study-learn/reference/design-system.md` |
| Writing style | `skills/study/WRITING.md` |
| Katas: types, levels, ideas, statement, review | `skills/study-kata/KATAS.md` |
| Notes | `skills/study-notes/EXAMPLE.md` |
| Review deck | `skills/study-review/SKILL.md`, `examples/software-architecture/review.md` |

Code samples are TypeScript by default; ask `/study-learn` for another language. Colors and
type come from the tokens in `templates/base.css`. The skills were built for software
engineering topics, but nothing in them is tied to a single topic.

## License

MIT
