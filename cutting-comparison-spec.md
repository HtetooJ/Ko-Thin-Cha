# Cutting Mechanic — Piece Comparison Display

## What this is

After a student cuts a shape along a straight line, the resulting pieces are
normalized and re-flowed into a stacked or side-by-side layout so the student
can visually compare piece sizes. This spec describes the *rule* that
generates each comparison frame — not fixed pixel values — so it works for
any shape, any cut angle, any number of pieces, and any size.

Do not hand the agent the raw Figma CSS export. It's absolute-positioned
output for one specific shape (diamond) and one specific set of values, and
an agent will treat those pixels as spec rather than as one sample of a
formula. Build the layout logic below instead; use the Figma frames only as
reference screenshots for visual QA of the diamond case specifically.

**Why this generalizes:** everything from §2 onward operates only on
*pieces* — polygons and bounding boxes that come out of a cut. Nothing past
§1 knows or cares whether the original shape was a diamond, a rectangle, or
a hexagon. That boundary is the whole point: adding shape #2 should mean
writing one new file that satisfies the interface in §1, not touching
layout, dashed lines, or brackets at all.

---

## 1. Shape layer — the only shape-specific code

Every shape implements the same small interface. This is the *only* place
shape identity exists in the system.

```
interface CuttableShape {
  id: string;                    // 'diamond', 'rectangle', 'circle', 'hexagon'...
  getBoundary(size: number): Polygon;      // shape outline at a given size
  restOrientation: number;                 // degrees to rotate for natural display (0 for most; 45 for diamond, since it's a square rotated 45°)
  cut(boundary: Polygon, cutLine: Line): Polygon[];  // splits boundary into pieces
}
```

- **Diamond** = square rotated 45°, `restOrientation: 45`. This is the case
  the current Figma frames document.
- **Rectangle** = `restOrientation: 0`, boundary is just the rect.
- **Circle** — same interface; `cut()` returns circular-segment polygons
  (approximated for rendering) instead of straight-edged ones.
- Adding a shape = implementing `CuttableShape` once. Everything in §2–§5
  is unaffected.

The one genuinely shape-specific *display* behavior worth naming: whatever
`restOrientation` is, pieces are always rotated so their **cut edge reads
horizontal or vertical** post-cut (see §4) — this rule itself is
shape-agnostic, it's just that the starting rotation differs per shape.

## 2. Layout modes (pick per frame based on cut orientation)

**Stack mode** — used when pieces are meant to show a *height* relationship
(e.g. a horizontal cut, or a diagonal cut compared to its mirror).
- Pieces are stacked vertically with a fixed gap (`gap-token`, e.g. 8px).
- Each piece keeps its natural width; stack is left-aligned.

**Row mode** — used when pieces are meant to show a *width* relationship
(vertical cut, or comparing two cuts side by side).
- Pieces sit in a horizontal row with a fixed gap.
- Each piece keeps its natural height; row is top-aligned.

A frame can combine both (see Frame 15/16/17 in the reference: pieces are
diagonal-cut triangles arranged so both a row ruler AND stacked dashed
lines appear) — treat this as "row of pieces, each annotated with its own
height dashed-lines," not as a special case.

## 3. Comparison annotations — the actual rule

### 3a. Dashed lines (congruence check)

- One dashed horizontal line is drawn at **every piece boundary** along the
  stack axis: top of stack, each gap between pieces, and bottom of stack.
- Line spans the **full width of the frame** (not just the piece under it) —
  this is what lets the student see "piece A's bottom edge lines up with
  piece B's top edge" even when pieces have different widths.
- Style: `1.5px dashed` using `line-dashed-guide` from `DESIGN.md`:
  `#000000` at `50%` opacity with dash pattern `4 4`.
- These guides are evidence, not feedback. They remain visible in both
  correct and incorrect states and must never change to green or red.
- Generation rule: `dashedLineYPositions = [0, ...cumulativeHeights, totalStackHeight]`
  — i.e., derive from the actual rendered piece heights, never hardcode.

### 3b. Measurement brackets (comparison result)

- A bracket is a horizontal or vertical line with a short perpendicular tick
  at each end. It marks a measured span; it is not a decorative ruler.
- Bracket length equals the actual rendered span it measures. Compute it from
  normalized geometry; never hardcode it from a reference frame.
- There is **no orange bracket state**.

#### Bracket color contract

| Result | Brackets | Meaning |
|---|---|---|
| All required measurements match | Green (`feedback-correct-accent`) | The complete partition is equal. |
| A required measurement differs | Black reference (`color-black`) + red compared measurement (`color-red`) | The red span differs from the black reference span. |

- Black means **stable reference**, not “correct piece.”
- Red means **the span currently being compared differs**; it is a compact
  diagnostic accent, not an error-panel treatment.
- Green is used only when the complete required comparison succeeds. Do not
  show a partly green/partly red result as though one pair being equal makes
  the full partition correct.
- Correct/incorrect panel colors remain governed by `DESIGN.md`; this bracket
  contract explains geometry before the panel appears.

#### Placement

- A width bracket is horizontal and sits above its measured column/span.
- A height bracket is vertical and sits to the left of its measured row/span.
- Brackets sit outside the dashed guide bounds and never cover a piece.
- In a failed two-axis comparison, the normalized left/top span is the
  compared span (red) and the normalized right/bottom span is the stable
  reference (black). These roles are semantic roles after normalization, not
  a claim that the screen-left/top piece “caused” the error.

## 4. Piece re-flow: rotation-to-layout mapping

For each piece produced by `shape.cut()`, regardless of shape:
1. Piece comes back as a polygon in the shape's local coordinate space
   (this space already accounts for `restOrientation` — see §1).
2. Determine piece's natural orientation for flat display (the angle that
   makes its cut edge horizontal or vertical, whichever reads clearest).
   For curved pieces (circle segments), use the chord angle.
3. Rotate piece to that orientation.
4. Place into stack or row per §2, using actual rendered bounding box
   (not the pre-rotation bounding box) for gap/position math.

This replaces needing separate hardcoded `matrix()` transforms per piece
per frame — the agent should compute the rotation from the cut angle, not
copy one of the seven `matrix(0.71, -0.71, -0.71, -0.71, 0, 0)`-style
values out of the CSS. This step is identical no matter which shape the
piece came from — it operates purely on the output polygon.

## 4a. Two-cut, four-piece partition comparison

This is the required comparison model for the Chapter 4 two-cut activities.
The learner makes two crossing straight cuts, producing four logical pieces.
The goal is not merely to find two matching pairs: **all four pieces must be
equal for the result to pass.**

### Normalize first

1. Keep cut calculations in shape-local coordinates.
2. Rotate/reflow the result so the first cut reads as the local horizontal
   axis and the second cut reads as the local vertical axis.
3. Tag the resulting pieces by normalized logical cell:
   `topLeft`, `topRight`, `bottomLeft`, `bottomRight`.
4. Render them as a logical 2 × 2 comparison arrangement. Their visual
   silhouettes may differ (especially for a diamond or circle), but their
   logical row/column relationship must remain stable.

### Correctness rule

The definitive pass condition is geometric equality of all four pieces:

```text
area(topLeft) ≈ area(topRight) ≈ area(bottomLeft) ≈ area(bottomRight)
```

Use a configured numerical tolerance suitable for the renderer and input
model. Do not declare success just because one pair matches another pair.

For symmetric shapes with two orthogonal cuts (the current diamond and
rectangle cases), the comparison display exposes the two diagnostic causes:

```text
top measured height    = bottom measured height
left measured width    = right measured width
```

Both conditions must hold. A centered vertical cut with an off-center
horizontal cut is still incorrect, even if the two pieces in each row match.

### Display rule

- Draw 50%-opacity dashed guide lines at the top and bottom of each normalized
  row, and at the left and right of each normalized column as required by the
  active measurement.
- The guides span the relevant comparison area so matching or non-matching
  edges can be read across adjacent pieces.
- On success, render every required width and height bracket green.
- On failure, show the black reference and red compared bracket for each
  measurement that differs. The guides remain neutral black at 50% opacity.
- Never make every piece or the entire screen red. The geometry, guides, and
  one red-vs-black measurement relationship explain the issue calmly.

### Shape reuse boundary

- **Diamond / rotated square:** use the normalized local cut axes, never the
  rotated screen bounding box.
- **Rectangle / square:** the same two-axis rules apply directly in local
  coordinates.
- **Circle:** use area equality as the pass condition. The displayed height
  and width/chord diagnostics must be configured per circle comparison frame;
  do not pretend that a bounding-box match alone proves equal circular
  segments.

## 4b. One-cut, two-piece comparison

This is the comparison model whenever the learner makes exactly one straight
cut. There are two resulting logical pieces. The learner succeeds only when
those two pieces are equal.

### Normalize and choose the active measurement

1. Keep the cut and piece geometry in shape-local coordinates.
2. Rotate/reflow the pieces so the cut edge (or, for a circle, its chord)
   has a consistent reading direction.
3. Choose the layout and diagnostic measurement from that normalized cut:
   - A cut that reads **horizontal**: stack the pieces and compare their
     perpendicular **heights**.
   - A cut that reads **vertical**: place the pieces in a row and compare
     their perpendicular **widths**.
   - A **diagonal** cut: rotate the local comparison frame until the cut
     edge reads horizontal, then stack the pieces and compare the extents
     perpendicular to that edge. Never compare raw screen-space heights.
4. Name the pieces by their normalized position: `top` / `bottom` in stack
   mode, or `left` / `right` in row mode.

### Correctness rule

The definitive condition is area equality:

```text
area(pieceA) ≈ area(pieceB)
```

Use the configured geometric tolerance. The selected height or width is the
student-readable explanation for the result; it must not replace the area
test for shapes where equal bounding dimensions could still hide unequal
areas.

For the Chapter 4 symmetric straight-edged shapes (diamond, square, and
rectangle), a centred one-cut partition has matching active dimensions and
equal areas. For a circle, calculate equality from the two segment areas;
the chord-normal extent is a diagnostic guide only.

### Display rule

- Draw the active dashed guide boundaries using the canonical black, 50%
  opacity, `1.5px dashed` (`4 4`) style from §3a.
- On success, draw both brackets for the active measurement in green.
- On failure, draw the normalized `top` or `left` span in red and the
  normalized `bottom` or `right` span in black. Black is the stable
  reference; it does not label that piece as morally “right.”
- Show no green bracket in a failed result, even if another non-required
  visual dimension happens to match.
- Keep the treatment compact: do not colour either whole piece or the
  screen red.

## 5. Component boundary for the agent

Build one component: `<PieceComparisonFrame>` — takes cut output, knows
nothing about shapes.

Props:
- `pieces: {polygon, area, orientation}[]` — output of the cut engine,
  shape-agnostic by the time it reaches this component
- `layoutMode: 'stack' | 'row'`
- `showDashedLines: boolean`
- `comparisonMode: 'single-cut' | 'two-cut-partition'`
- `measurementAxes: ('width' | 'height')[]`
- `result: 'pending' | 'correct' | 'incorrect'`
- `referenceRoles: { width: 'right'; height: 'bottom' }` for the current
  normalized Chapter 4 layout — used for both a one-cut comparison and the
  corresponding column/row comparison in a two-cut partition

Separately, build `<CuttableShapeRenderer shape={CuttableShape} />` — the
only component allowed to know shape identity, responsible for drawing the
pre-cut shape and calling `shape.cut()`. It hands pieces off to
`<PieceComparisonFrame>` and never the reverse.

Internals compute all positions from actual rendered piece dimensions at
runtime (via ref measurement or precomputed geometry), never from
hardcoded per-frame pixel values. This is the one thing to be strict about
in review — a coding agent left unchecked will often copy the Figma
`left`/`top` values directly because they're right there in the CSS, which
silently reintroduces the brittleness this spec exists to avoid, and would
also silently reintroduce shape-specific hardcoding if left unchecked when
a second shape is added later.

## 6. Adding a new shape later — the actual workflow

1. Implement `CuttableShape` for the new shape (§1). This is the only new
   code.
2. Run it through `<CuttableShapeRenderer>` — no changes needed there or
   in `<PieceComparisonFrame>`.
3. Visual QA pass: confirm dashed-line and bracket placement still reads
   clearly for the new shape's piece proportions (e.g. circle segments are
   a different visual rhythm than triangles — the *rule* still applies,
   but worth an eyeball check, not a redesign).
4. No new Figma frames required unless the QA pass surfaces a genuine
   layout problem specific to that shape's geometry.

## 7. Open items to confirm before build

- Exact configured tolerance for area equality and displayed dimension equality.
- Circle segment implementation: arc-inclusive paths versus sampled polygon
  approximation, plus which chord/height diagnostics are shown per frame.
- Whether a failed two-axis state with only one mismatching axis should show
  only that red/black pair or both configured diagnostic pairs. The global
  result remains incorrect either way; this is a presentation decision.

## 8. Locked Chapter 4 comparison decisions

These decisions refine the generic comparison model for the current lessons.

### One-cut display

- Keep the two compared pieces side by side with a small visible gap.
- The right piece is transformed to follow the reference orientation; do not
  leave the right piece in the original cut orientation if that makes the
  comparison harder to read.
- For length comparison, place both measurement brackets at the top on the
  same horizontal line. Do not stack the brackets vertically.
- For height comparison, top-align both pieces and keep the single height
  ruler in the fixed left column. Never place the ruler between the pieces or
  beside the second piece.
- Equal-height pieces retain the established full-height ruler treatment.
- Unequal-height pieces show one ruler spanning only the height gap, with two
  horizontal dotted boundary lines.
- Height dotted lines are horizontal, black at 50% opacity, and use the
  canonical `4 4` dash pattern. Do not add a third decorative dotted line.
- Keep the height ruler in the fixed left measurement column in every state;
  it must never drift between pieces. Keep comparison groups within the
  available mobile stage and scale them proportionally before allowing overlap
  or off-screen cropping.

### Two-cut display

- Keep all four pieces logically distinct and side by side/within the
  normalized comparison arrangement.
- Apply the configured orientation transform to each comparison piece. For
  the established square case, the corresponding top-right, bottom-left, and
  bottom-right pieces use the required horizontal/vertical/both-axis flips.
- Never allow comparison pieces to overlap; scale the complete comparison
  group down when necessary while preserving aspect ratio.

### Result semantics

- All pieces must be equal for success. Matching only one pair is insufficient.
- Use green only for a complete success. On failure, use the calm black
  reference versus red differing measurement treatment; do not turn the
  whole screen or whole pieces red.

### Comparison invariants for review

```text
pieces are visible            = true
pieces overlap                = false
right/reference orientation   = normalized to the comparison model
height ruler column           = left and screen-fixed
height-guide count on mismatch = 2 horizontal guides
all required piece areas equal = success
```

These checks are deliberately implementation-neutral. A coding agent may use
SVG, CSS, canvas, or DOM shapes, but must preserve the same learner-visible
comparison evidence.
