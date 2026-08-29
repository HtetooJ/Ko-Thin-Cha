# Cutting Interaction Rules

This document defines the reusable behavioral contract for cutting interactions. It contains no visual or UI specifications.

## 1. Configuration

Keep lesson-specific values in configuration rather than embedding them in event logic.

The configuration should define:

- The object geometry and fixed reference position.
- The available cut stops.
- Each stop's normalized cut ratio.
- Which stop is correct.
- The cut direction model: object-local or screen-relative.
- The comparison transition family.
- Sound identifiers for pickup, movement, lock, cut, correct, incorrect, and restart.

The correctness rule must always read from the configured stop data. Do not assume that the correct stop is at a particular array index.

Example contract:

```js
const correct = CONFIG.ruler.stops[state.cutStop].correct;
```

## 2. Input model

Use pointer events so the same interaction supports touch, pen, and mouse without making mouse behavior the design target.

Required behavior:

- Use `touch-action: none` on the interactive surface.
- Capture the pointer when a drag starts.
- Release the pointer on `pointerup` and cancel safely on `pointercancel`.
- Never require a precise pixel-sized hit.
- Make touch hit zones at least approximately 44 physical pixels where the platform allows.
- Keep visual targets separate enough that a finger cannot easily activate two controls at once.

## 3. Ruler interaction

The ruler is the source of cut-position selection.

- The ruler remains fixed in its lesson position until the cut is confirmed.
- The user may drag the ruler handle or its touch zone.
- The handle snaps to the configured stops.
- Continuous dragging may provide movement feedback, but the committed value is always one valid stop.
- While dragging, show a live dotted cut guide anchored to the handle centre.
  It follows the selected provisional cut coordinate and intersects the object
  along the same axis that the cut will use. Do not show the scissors yet.
- On handle release, snap to the nearest valid stop and enter `ready`.
- Entering `ready` preserves the exact guide axis/coordinate, but transfers
  its visible origin from the handle to the scissors cue. The result is the
  selected stop's **proposed-cut preview**: a dotted line through the object
  plus a scissors cue. See `DESIGN.md` for its visual contract.
- The preview line is the source geometry for the later cut: it must be
  derived from the selected stop and cut model, never drawn independently.
- The ruler may be above/below or beside the object. In every placement, the
  preview rule is identical: draw the cut perpendicular to the ruler track,
  intersect it with the transformed object, and orient the scissors with it.
- Ruler movement must not be ignored, forced to center, or converted into an unrelated default value.
- The selected stop is locked into `cutStop` at confirmation.
- After confirmation or comparison begins, the ruler is display-only and must not change the confirmed cut geometry.
- Reset returns the ruler to its configured initial stop and makes it interactive again.

## 4. Cut action

The cut action is available only in `ready`, after the learner has released
the ruler onto a snapped stop and the proposed-cut preview is visible.

- The **scissors cue is the cut action**. Do not render a separate cut-confirm
  button for this interaction.
- The visible scissors remains 24×24px as specified in `DESIGN.md`; provide
  an invisible hit zone of at least 48×48px around it.
- Use one shared geometry function for drawing and hit-testing the scissors
  activation area.
- Its visible icon must not overlap the object at any valid orientation; the
  expanded invisible hit zone may reach toward the object only when it cannot
  compete with another interactive target.
- Confirmation stores the current stop as `cutStop`.
- Confirmation must use the stored stop for every later stage: split geometry, comparison, correctness, and result feedback.
- A cut cannot be confirmed twice in the same run.
- Tapping anywhere other than the scissors does not commit the preview.
- The cut action uses the current step's fixed object geometry; this lesson
  does not expose a pre-orientation manipulation state.
- On confirmation, replace the dotted preview with independent logical piece
  geometry. Display those pieces in their original arrangement with a 2px
  visual gap along every committed cut edge.
- Lock all active ruler controls immediately after confirmation. Their
  disabled visual state is defined in `DESIGN.md`.
- Enable the Check action only after the cut has committed. Tapping Check,
  not the scissors, begins the comparison transition.

## 5. Object orientation

The finalized Chapter 4 cutting activity does **not** ask the learner to
rotate or reposition a shape. The lesson supplies each required orientation in
a fixed sequence. This removes an unnecessary motor-control task and makes
the cutting concept clearer.

- Do not render rotate handles, drag handles, corner markers, or arbitrary
  orientation snapping in this lesson family.
- Keep geometry stable: the step configuration chooses the presentation
  orientation; the learner controls only the active ruler stop and scissors.
- Rectangle diagonals use the configured aligned-diagonal model, preserving
  the rectangle's proportions while placing the relevant top and bottom
  corners on the same cut axis.
- A future lesson may explicitly opt into rotation, but it must define its own
  pedagogy, touch model, snap angles, and device QA; it cannot inherit it by
  accident from these cutting rules.

## 6. Cut geometry

The cut must be generated from the selected stop and the configured cut model.

For an object-local cut:

1. Convert the stop ratio into the object's local cut coordinate.
2. Draw the cut in local coordinates.
3. Transform the cut with the object.
4. Split the transformed object using the same stored coordinate.

For a screen-relative cut:

1. Convert the selected stop directly into the screen-space cut coordinate.
2. Intersect that line with the transformed object.
3. Clip the transformed polygon into the two resulting pieces.
4. Reuse the clipped polygons for preview, confirmed cut, comparison, and result.

The preview line and confirmed split must describe the same cut. There must be no separate hard-coded center geometry.

## 7. Comparison behavior

Comparison is button-driven once the cut is complete. For the current version,
tapping Check changes to the final comparison layout **immediately**: no
piece-travel animation, staggered guide reveal, or intermediate loading state.
Do not require the user to drag a piece as a second precision task unless a
future lesson explicitly opts into that behavior.

- The final layout must still declare a stable reference piece and a compared
  piece for semantic purposes, even though the current immediate transition
  shows no travel motion.
- The compared piece must finish in the intended comparison arrangement, using a consistent alignment edge and gap/overlap rule.
- If the lesson specifies left alignment, preserve left alignment throughout the final comparison.
- If the lesson specifies right-side placement, place the compared piece to the right while preserving the required overlap relationship.
- Do not use a visually convenient arrangement that changes which edges are being compared.

Transition family rules:

- Axis-aligned orientations use translation-only comparison.
- Diagonal orientations may use the configured 180-degree reorientation followed by translation.
- Do not apply the diagonal 180-degree transition to vertical or horizontal states unless configuration explicitly requests it.
- The moving piece must preserve its shape during comparison.

## 8. Mismatch feedback

For an incorrect cut, show the actual geometric mismatch.

- Compare the pieces after their final comparison transform.
- Use `cutting-comparison-spec.md` as the visual authority for the comparison
  frame: neutral dashed guides at 50% opacity plus black-reference/red-compared
  measurement brackets on a failed span.
- In the Chapter 4 two-cut activities, the result is globally incorrect if
  all four pieces are not equal. One matching pair does not make the result
  partly correct.
- Do not turn every piece or the whole screen red. The red bracket identifies
  the differing measurement; the black bracket is the stable reference.
- A transparent or patterned non-overlap overlay is optional supporting
  evidence only. It must not replace the bracket-and-guide explanation or
  obscure the underlying piece.
- Correct results use green measurement brackets and receive no mismatch
  overlay.

## 9. Correctness

- Correctness is determined from configuration data attached to the locked cut stop.
- The center stop may be correct for the initial equal-halves lesson, but this is a configuration choice, not a universal index rule.
- Every visual result marker, sound, message, and state transition must use the same correctness value.
- Reordering the stops must not change correctness behavior.

## 10. State model

A minimal state model should distinguish:

```text
idle
placing / selecting
ready
cutting
split
verifying
incorrectReveal
resultCorrect
resultIncorrect
```

Recommended tracked values:

- Current configured step orientation.
- Current ruler stop.
- Whether the ruler has been touched.
- Confirmed cut stop.
- Cut geometry or cut coordinate derived from the confirmed stop.
- Comparison progress.
- Mismatch-reveal progress.
- Current comparison transition family.

State rules:

- `rulerStop` is provisional until confirmation.
- `cutStop` is immutable after confirmation until reset.
- The comparison transition must not mutate the cut geometry.
- Ruler input is ignored after confirmation.
- Reset clears all committed geometry and animation progress.

## 11. Sound behavior

Use only the approved, bundled sound-source assets. The earlier synthetic or
cartoony tones are retired. Attach audio to interaction meaning rather than
render events:

- Pickup: first valid touch on a ruler handle.
- Slide: crossing into a different ruler stop or meaningful movement increment.
- Lock: releasing onto a snapped ruler stop.
- Cut: confirming the cut.
- Correct: completing a correct comparison.
- Incorrect: completing an incorrect comparison.
- Restart: resetting the lesson.

Avoid replaying pickup or lock sounds on every render. Audio failure must not block the interaction.
Keep the established celebration sound for every correct exercise result and
for lesson completion; do not replace it with a new generic success sound.

## 12. Acceptance checklist

- The selected ruler stop changes the actual cut.
- Releasing a ruler stop reveals the dotted proposed cut and scissors cue.
- The proposed-cut geometry matches the later confirmed cut exactly.
- The cut remains unchanged after confirmation.
- The correct stop is read from configuration.
- The ruler stops snapping consistently on touch.
- The scissors cut action becomes available only after ruler release has
  produced the snapped proposed-cut preview.
- The ruler cannot alter the result after comparison begins.
- The comparison is button-driven.

## 13. Haptic feedback

Haptics are supportive feedback, never a requirement for completing an
activity. Use them at meaningful state changes only; never vibrate on every
pointer-move event.

```js
const hapticPatterns = {
  pickup: 8,
  slide: 12,
  lock: 18,
  cut: [18, 24, 18],
  correct: [12, 45, 24],
  incorrect: 28
};
```

- Pickup: light tactile acknowledgement when the ruler handle is first
  touched.
- Slide: short tick when the handle crosses to a different fixed stop.
- Lock: slightly stronger pulse when a ruler stop snaps on release.
- Cut: brief confirmation pattern when the scissors is tapped.
- Correct: two gentle pulses after a correct comparison.
- Incorrect: one soft pulse; never use an aggressive warning pattern.
- Browser haptics are capability-dependent. Unsupported devices must silently
  continue with sound/visual feedback. A future Android wrapper may map these
  semantic events to native haptic APIs.
- The stationary and moving pieces are unambiguous.
- Axis-aligned and diagonal transition rules are distinct.
- Incorrect feedback highlights only the real mismatch region.
- Reset returns the lesson to a clean initial state.
- All pointer-cancel paths leave the lesson usable.

## Appendix A — Interaction Intent

This specification is deliberately independent of visual style, colors, layout, typography, illustrations, and component appearance.

### Core learning intent

The user should understand that an object can be divided by choosing a deliberate cut position, and that the resulting pieces can be compared to determine whether the division is even.

The interaction should make the user feel in control of:

1. Choosing where the cut happens.
2. Confirming the cut only when ready.
3. Observing the physical consequence of the cut.
4. Comparing the resulting pieces without manually dragging them into place.

### Interaction principles

- Touch is the primary input method. Mouse support may work through pointer events, but the design must not depend on mouse precision.
- The user chooses a discrete cut position rather than an arbitrary continuous position.
- The cut position must affect the actual geometry; a selected ruler position must never be ignored or replaced by a default center cut.
- The object remains geometrically stable while the user chooses the cut: no accidental resizing, shearing, or free translation.
- A valid action must be reversible through restart/reset.
- Motion should explain which piece is being compared and what mismatch remains.
- Feedback should reinforce the geometric relationship rather than rely on text alone.

### Intended user sequence

1. Touch the ruler or its handle.
2. Move the ruler to an allowed cut position.
3. Release; it snaps to a stop and reveals the dotted proposed cut with its
   scissors cue.
4. Inspect the proposed cut.
5. Tap the scissors to confirm the cut.
6. Lock the selected ruler position into the cut result.
7. Start comparison using the comparison action.
8. Let the pieces move into a controlled comparison arrangement.
9. Receive correct or incorrect feedback.
10. Restart and repeat when needed.

### What the interaction should teach

- Position selection matters.
- The center position produces equal pieces for the initial lesson.
- Off-center positions produce unequal pieces.
- The same cutting logic applies to every supplied step orientation.
- Comparison is system-guided explanation, not a second precision-drag task.

### Reuse boundary

These rules may be reused for biscuits, rectangles, squares, folded paper, or other objects. A new lesson may change the shape, correct stop, comparison rule, or motion style through configuration without changing the fundamental interaction model.

## Appendix B — State Machine

```text
idle
  └─ ruler/handle pickup → selecting

selecting
  ├─ ruler movement → selecting
  └─ release → ready

ready
  ├─ ruler movement → ready
  └─ confirm cut → cutting

cutting
  └─ animation complete → split

split
  └─ compare action → verifying

verifying
  ├─ correct comparison complete → resultCorrect
  └─ comparison complete → incorrectReveal

incorrectReveal
  └─ mismatch highlight complete → resultIncorrect

resultCorrect / resultIncorrect
  └─ restart → idle
```

### State responsibilities

#### `idle`

- No cut is confirmed.
- The ruler may be touched.
- The configured step orientation is already visible and stable.
- The scissors cut action is inactive until a ruler release has produced a
  snapped proposed-cut preview.

#### `selecting`

- Provisional ruler movement is allowed.
- No result geometry is committed.
- The dotted guide is visible and anchored to the moving ruler handle; the
  scissors cue is not visible.
- Pointer capture remains active for the current gesture.

#### `ready`

- The current ruler stop is snapped and stable.
- The dotted guide keeps the same cut geometry, now anchored visually to the
  scissors cue rather than the handle.
- The cut action is active; the displayed cut is a preview only.

#### `cutting`

- Input that would change the ruler is ignored.
- The confirmed stop is copied to `cutStop` before animation starts.
- The two pieces are generated from the confirmed cut geometry.

#### `split`

- The cut is committed.
- The ruler is display-only.
- The compare action is available.
- The pieces remain geometrically faithful to the confirmed cut.

#### `verifying`

- The comparison transition runs.
- The user cannot drag either piece.
- The comparison result is derived from the configured stop.

#### `incorrectReveal`

- Only the mismatch region is animated or revealed.
- Underlying piece geometry does not change.
- The reveal completes into `resultIncorrect`.

#### `resultCorrect`

- Correct feedback is shown.
- Confirmed geometry remains available for review.
- Restart is the only state-changing action.

#### `resultIncorrect`

- Incorrect feedback and the actual mismatch are shown.
- Confirmed geometry remains available for review.
- Restart is the only state-changing action.

### Reset contract

Reset must:

- Return to `idle`.
- Clear `cutStop`.
- Clear comparison and mismatch progress.
- Clear ruler-touched state.
- Restore the configured initial stop and restart the configured lesson step.
- Cancel pending animation callbacks.
- Release any active pointer state.

## 14. Locked Chapter 4 prototype decisions

These rules supersede generic assumptions when implementing the Chapter 4
cutting lessons.

### Ruler and preview lifecycle

- The top ruler is screen-fixed and has exactly three stops: left, centre,
  and right. All three stop marks remain visible while the handle moves.
- Square and rectangle orientation lessons show exactly one ruler at a time.
  The top ruler is used for vertical and diagonal steps; the left ruler is used
  for the horizontal step.
- The visible ruler owns the preview and scissors cue. The other ruler is not
  shown or interactive.
- Once the scissors commits a cut, that ruler is locked until the learner
  checks the result and advances to the next configured step.
- Stop spacing is intentionally narrower than the original prototype so the
  outer stops do not create impractically tiny pieces. The exact prototype
  coordinates are top `[125, 179.5, 234]` and left `[239.5, 310, 380.5]` in
  the 359×510 activity coordinate system.
- The handle follows the pointer continuously and snaps to the nearest stop
  on release. The centre stop is the equal-half cut.
- During dragging, the dotted guide begins at the handle and extends through
  and beyond the object.
- On release, the guide origin transfers to the scissors. The scissors and
  guide remain at the released ruler coordinate until the learner begins a
  new ruler drag or confirms the cut.
- A new ruler drag clears the previous released cue and creates a new one.
- The object remains fixed in `ready`; tapping the scissors is the only action
  that commits the cut.
- The scissors has a minimum 48×48px invisible touch target.

### Orientation configuration

```js
{
  shape: 'circle' | 'rectangle' | 'square',
  rulerPosition: 'top',
  stops: ['left', 'centre', 'right'],
  correctStop: 'centre',
  stepOrientation: 'vertical' | 'diagonal' | 'horizontal' | 'none'
}
```

- Circle: `stepOrientation: 'none'`.
- Square: vertical → diagonal → horizontal, in that order. Use the top ruler
  for the first two steps and the left ruler only for the final horizontal
  step.
- Rectangle: vertical → special aligned diagonal → horizontal, in that order.
  Use the top ruler for the first two steps and the left ruler only for the
  final horizontal step.
- The step configuration supplies the visible orientation; no learner-driven
  rotation is present.

### State acceptance

```text
idle → selecting → ready → cut → compare → resultCorrect/resultIncorrect
```

`ready` is the released-preview state: the object remains fixed, the scissors
is visible, and the scissors-anchored guide remains fixed. `cut` is entered
only by tapping the scissors. `Check` begins comparison after the cut has been
committed.

## 15. Locked mobile result-state behavior

These rules apply to every future lesson that reuses the Chapter 4 cutting
surface.

### Fixed viewport

- The activity surface is one fixed screen, not a scroll container.
- Reserve the Android status-bar and navigation-bar safe areas.
- The progress bar must remain below the status bar.
- The result panel must not be placed with negative side margins or allowed to
  overflow the viewport.

### Result panel

- Success and failure panels are bottom-anchored and horizontally centered.
- The panel background reaches the bottom edge, including the bottom safe area;
  the action row stays above system navigation controls.
- The complete pattern/idea component and its action button must be visible and
  tappable together.
- Keep the panel's internal spacing from the Paper component, but do not leave
  an accidental white strip under the button row.

### Feedback acceptance

- On success, show the green feedback component and its Continue action.
- On failure, show the grey feedback component and its Try Again action.
- These controls must remain reachable without scrolling or changing the
  browser zoom.

## 16. Ordered orientation progression

Square and rectangle tasks are step-locked. The learner is prompted one
orientation at a time:

1. Vertical — fixed vertical object orientation; top ruler only.
2. Diagonal — fixed diagonal object orientation; top ruler only. Rectangles
   use the special aligned diagonal geometry so corresponding corners line up.
3. Horizontal — fixed horizontal object orientation; left ruler only.

Each step requires a centred cut and a successful check before Continue
advances to the next step. The order is locked: vertical → diagonal →
horizontal. The learner cannot rotate, drag, or otherwise manipulate the
object; each step presents the required orientation automatically. The unused
ruler is not shown or interactive. Handle stop positions remain independent
between top and left rulers.
