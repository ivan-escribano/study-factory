---
name: study-ask
description: "Questions phase of the Study Factory flow: answers the questions left after reading a topic's guide and, if the learner wants, adds them to the guide. Use with /study-ask, 'I have questions about X', 'I do not get this part of the guide', 'one thing is still unclear'."
---

# Study-ask: the questions the guide leaves

Runs after the learner has read the guide and taken its quiz. Conventions (workspace, topic,
updating the guide, finishing): `../study/CONVENTIONS.md`.

## Answer in the chat

The learner has read the guide: do not repeat it, answer the question. Each answer:

1. **One line that places it** in its section of the guide.
2. **The rule in bold**, in one sentence.
3. The explanation, the minimum to make it click. If it does not click, change the image (an
   everyday analogy, an ASCII diagram) rather than saying the same thing longer.
4. **A `>` quote** with the nuance that stops them from applying it wrong.
5. **The trick** for the next time they open the code.

Close all answers with a single `REMEMBER:` block of three arrows. If a question comes from a
wrong idea, say so and correct it first. If they mention quiz questions they missed, note them
for `study-review`.

Then ask: **Do you want me to add these questions to the guide?**

## Add them to the guide

Only after a yes. They go in the `#questions` section, after the quiz, grouped by section, with
the question in the learner's words and a link to review its section. Copy the markup from
`#questions` in `../study-learn/reference/architecture-src.html` (ASCII diagrams get `data-hl`).

**Same content as in the chat, nothing lost**: compare sentence by sentence before publishing.
