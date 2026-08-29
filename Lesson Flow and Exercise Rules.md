# Lesson Flow and Exercise Rules

This is the reusable lesson-delivery contract for the finalized Lesson 1,
Lesson 2, and fraction lesson hub. It is deliberately readable by a teacher
and precise enough for a coding agent. It governs pedagogy and screen flow;
visual tokens live in `DESIGN.md`.

## 1. Product boundaries

- Audience: Grade 3 learners; Android-first, offline, no learner accounts.
- Lessons are finite and reopenable. Completion is saved locally, but never
  locks a learner out of a completed lesson.
- A lesson screen is a single fixed viewport. Interaction, comparison,
  feedback, completion, and certificate states must not require scrolling.
- Use Pyidaungsu as the primary Burmese font and use supplied Paper SVGs for
  defined icons. Do not substitute a generic icon or redraw a component
  without a deliberate design update.

## 2. Fraction lesson hub

The hub is the entry point and the post-completion destination.

| Position | Lesson title | State rule |
|---|---|---|
| 1 | `ညီညီသောအပိုင်းများ ပိုင်းခြင်း` | Completed lessons show the supplied orange tick and remain clickable. |
| 2 | `အပိုင်းကိန်းမိတ်ဆက်` | Current/available lesson is white-filled, clickable, and uses the supplied orange right arrow. |
| 3 | `လေးပိုင်း ပိုင်းခြင်း` | Future lesson is visible as a muted preview. |
| 4 | `အပိုင်းကိန်းလေ့ကျင့်ခန်း` | Future lesson is visible as a muted preview. |

- Header copy: `တတိယတန်း` and `အပိုင်းကိန်း သင်ခန်းစာ`.
- Use the exercise dotted-grid background.
- Connector lines sit behind/between nodes and must never run over a card.
- Header and current-lesson cards have white fills, not transparent fills.
- Card icon boxes and title text are centred vertically and horizontally.

## 3. Lesson 1 — equal cutting sequence

The goal is equal partitioning, not freeform shape manipulation.

```text
circle: one equal-half cut
square: vertical → diagonal → horizontal
rectangle: vertical → diagonal → horizontal
```

- Each orientation is supplied by the lesson; do not offer rotation.
- Vertical and diagonal use the top ruler; horizontal uses the left ruler.
- Only the ruler for the current step is visible and active.
- The learner selects a left/centre/right stop, releases, then taps scissors
  to cut. Centre is the equal-half stop in this lesson.
- After comparison feedback, Continue advances exactly one configured step.
- A result is correct only when all required pieces for that cut are equal.

For precise input, comparison, feedback, and haptic rules, see
`Cutting Interaction Rules.md` and `cutting-comparison-spec.md`.

## 4. Lesson 2 — guided fraction introduction

### Teaching sequence

Use one long rectangle as the main explanation visual. Continue advances one
step at a time; the learner does not have to discover the next step by tapping
the visual.

1. Whole rectangle: label `တစ်ခု`.
2. Split into two equal pieces: label each piece `တစ်ပိုင်း` and introduce the
   pair as `နှစ်ပိုင်း`.
3. Mute one piece and highlight the other; place `နှစ်ပိုင်းတစ်ပိုင်း` below the
   highlighted piece.
4. Explain the fraction with a vertical Burmese fraction: numerator `၁`, a
   horizontal bar, denominator `၂`. Use `ပိုင်းဝေ` for numerator and `ပိုင်ခြေ`
   for denominator.

- New visual elements slide in smoothly from the right. Earlier elements keep
  their fixed position; no explanation element is pushed up from below.
- Do not show the explanatory description paragraph on explanation screens.
  The visual and concise title are the instruction, preventing small-device
  cropping.
- A back control is available on explanation and pre-exercise screens only.
  It is not present during an exercise answer screen.
- Never render `၁/၂` inline. Fractions are always numerator above bar above
  denominator.

### Interactive colouring

For a two-piece visual, changing the learner's selection changes the displayed
fraction immediately:

| Selected pieces | Visible fraction |
|---:|---|
| 0 | ၀ over bar over ၂ |
| 1 | ၁ over bar over ၂ |
| 2 | ၂ over bar over ၂ |

The learner may change the selected part; the fraction display is a teaching
aid, not a hidden scoring mechanic.

### Short checks

- Each exercise presents two blue (`#ABDCEC`) answer choices: one correct and
  one incorrect. Their order may be top/bottom random.
- Yellow is reserved for the explanation reference, never for multiple-choice
  answers.
- The answer options remain fixed when chosen—no bounce, no reflow, no crop.
- Immediate feedback appears in its reserved bottom region. Both options stay
  fully visible above it.
- Use the supplied lightbulb vector in feedback. Correct answers keep the
  established celebration sound; incorrect feedback stays calm and grey.

## 5. Completion and progression

```text
lesson completion → local progress save → completion choice
completion Continue → next available lesson
final lesson Continue → lesson hub
certificate → optional, local-only, never required for progress
```

- Lesson 1 certificate has one active completion mark; Lesson 2 has two active
  marks and two inactive marks. The lesson label on the card must match the
  completed lesson.
- The optional certificate is governed by `Completion and Certificate Rules.md`.

## 6. Minimum review checklist

- [ ] Every required screen fits without vertical scroll on Android.
- [ ] Text, cards, controls, and feedback are centred and inside the viewport.
- [ ] Bottom feedback never covers answer choices or comparison objects.
- [ ] A supplied SVG component is used where one exists.
- [ ] Explanation uses the specified Burmese terms and vertical fraction form.
- [ ] Correct exercise feedback plays the approved celebration sound.
- [ ] Completed lessons reopen from the hub and Continue follows the sequence.
