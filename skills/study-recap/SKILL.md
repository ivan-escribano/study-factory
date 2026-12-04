---
name: study-recap
description: "Recap phase of the Study Factory flow: corrects the recap the learner writes or dictates from memory, without rewriting it, and if they want saves it in the guide. Use with /study-recap, 'correct my recap', 'here is my summary', 'this is what I understood about X'."
---

# Study-recap: correct the recap without taking it away

The learner writes the recap **from memory**, in their own words, often dictated. Correct it
**gently and without rewriting it**: writing it is the point, and a perfect rewrite stops
being theirs. Conventions: `../study/CONVENTIONS.md`.

## Correct it in the chat

1. **One opening sentence** with the best of it: the order, the idea they got right.
2. **What is right:** 3 to 5 points, each with what they said and why it matters.
3. **What to fix:** 3 at most, the ones that matter. The mistake, the right version in bold,
   a short table if it helps. If the same mistake showed up in another topic, say so.
4. **What is missing:** 1 or 2 essentials of the 80/20. Details do not count.
5. **Verdict** in one line: ready for the kata, or what to review first.

Then ask: **Do you want me to save your recap in the guide?**

## Save it in the guide

Only after a yes. It goes in `#recap`, after `#questions` (or the quiz); a newer recap replaces
the old one.

- **Their text, their words.** Fix only dictation noise, split it into paragraphs and mark with
  `<mark>` each sentence that gets a correction. The correction goes below, not inside.
- Copy the markup from `#recap` in `../study-learn/reference/architecture-src.html`: their
  text, the correction by blocks, the verdict and links to the sections to review.

The «What to fix» points later become `study-review` questions.
