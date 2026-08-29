# Ko Thin Cha (ကိုသင်္ချာ) — DESIGN.md

Human-readable build contract for the visual system. **Paper → “Polished
Design Files” is the visual authority.** This document translates its
components into named tokens and implementation rules; it must be updated
whenever Paper changes. Do not redraw or infer values from lesson screenshots.

Where Paper and an older prototype, CSS export, or earlier decision disagree,
Paper wins. Record the resolved value here so a coding agent can implement the
system without needing to reverse-engineer the design file.

Lesson content, curriculum sequencing, and pedagogical scope are handled
in a separate document — out of scope here.

---

## 1. Color

### Core palette

| Token | Value | Use |
|---|---|---|
| `color-yellow` | `#F9C822` | Piece fill (diamond, all cut pieces). Canonical value from Paper → “Polished Design Files”. This supersedes the older `#F9C821` value. |
| `color-orange` | `#E25303` | Brand accent — slider thumb (active) and progress bar fill. It is not a comparison measurement-bracket color. |
| `color-black` | `#000000` | Body text, shape outlines, black bracket-ruler variant, slider end-ticks. |
| `color-white` | `#FFFFFF` | Base background, cut-line rendering (committed cut shown as solid white line over yellow fill). |

### Correct-state feedback (green)

| Token | Value | Use |
|---|---|---|
| `feedback-correct-panel-bg` | `#D8F7E1` | Feedback panel background. |
| `feedback-correct-accent` | `#2DCD5B` | CTA button, icon tile accent, green bracket-ruler variant. |
| `feedback-correct-icon-tile-bg` | `#C3DDC9` | Icon tile background behind character. |
| `feedback-correct-shadow` | `#13B542` | Hard-shadow color under the green CTA / icon tile. |
| `feedback-correct-icon-stroke` | `#222222` | Character icon stroke, full contrast. |

### Incorrect-state feedback (grey — deliberate, Brilliant-referenced)

This is a confirmed design decision, not a placeholder. No red, no jitter,
no X icon. The incorrect state uses desaturation against the same layout
and the same character — copy reads "မမှန်သေးပါ" ("not correct yet"), not
"wrong." Do not "fix" this toward a more neutral or a more alarmed
treatment without a deliberate design conversation first.

| Token | Value | Use |
|---|---|---|
| `feedback-incorrect-panel-bg` | `#EEEDEF` | Feedback panel background. |
| `feedback-incorrect-cta-bg` | `#D2CFD2` | CTA button, desaturated. |
| `feedback-incorrect-icon-tile-bg` | `#464646` | Icon tile background behind character. |
| `feedback-incorrect-shadow` | `#2D2D2D` / `#9B9A9A` | Hard-shadow under icon tile / under CTA respectively. |
| `feedback-incorrect-icon-stroke` | `#F6F6F6` | Character icon stroke, desaturated. |

### Reserved / restricted use

| Token | Value | Use |
|---|---|---|
| `color-red` | `#E54C50` | Restricted comparison-mismatch accent. Use only for the compact measurement bracket of the compared dimension when a multi-piece comparison fails. Do not use for a full-panel error treatment, jitter, X icon, or generic cut-flow feedback; the confirmed incorrect feedback panel remains grey/desaturated. |
| `color-red-shadow` | `#C01F2F` | Shadow pairing for the above. |

### Neutrals — controls & structure

| Token | Value | Use |
|---|---|---|
| `neutral-track-bg` | `#DDDDDD` | Fixed cut-ruler track background. |
| `neutral-thumb-inactive` | `#CBCACA` | Fixed cut-ruler inner handle disc when the ruler is locked after a cut. |
| `neutral-progress-track` | `#D9D9D9` | Lesson progress bar background. |
| `cta-check-bg` | `#464646` | Active pre-comparison “Check” control after a cut is committed. This is a neutral action state, not incorrect feedback. |
| `cta-check-shadow` | `#2D2D2D` | 4px hard shadow under the active pre-comparison “Check” control. |
| `text-body` | `#000000` | Instructional body text. |
| `text-feedback-title` | `#030100` | Feedback panel title text. |
| `text-cta-label` | `#1A1A1A` | CTA button label. |

### Dashed comparison / guide line

Canonical value confirmed against current build. Figma CSS had exported
`rgba(123, 123, 123, 0.6)` — that was the stale value; do not reintroduce it.

| Token | Value | Use |
|---|---|---|
| `line-dashed-guide` | `#000000` at `50%` opacity | Dashed comparison/guide lines (pre-cut preview, post-cut congruence lines). |
| `line-dashed-style` | `1.5px dashed`, dash pattern `4 4` | Confirmed consistent across all sources. |

---

## 2. Typography

Font family in actual use across all built components:
`"Pyidaungsu", "Noto Sans Myanmar", system-ui, sans-serif`

Pyidaungsu is now the approved primary Burmese font. The bundled project
assets are `fonts/Pyidaungsu-2.5.3_Regular.ttf` and
`fonts/Pyidaungsu-2.5.3_Bold.ttf`. Noto Sans Myanmar remains the fallback for
environments where the bundled font cannot load.

| Token | Family / weight | Size | Line height | Use |
|---|---|---|---|---|
| `type-body` | Pyidaungsu Regular | 24px | 30px | Instructional prompt text. |
| `type-feedback-title` | Pyidaungsu Regular | 24px | 30px | Feedback panel heading. |
| `type-cta` | Pyidaungsu Bold | 24px | 30px | Button labels, all CTAs. |

All observed text sizes so far are 24px/30px — no smaller/secondary type
scale has appeared yet in the sampled screens. Don't invent one; extend
this table when real smaller-text components show up.

---

## 3. Spacing & grid

Base unit: **8px**, confirmed consistent across every spacing value
observed (24, 16, 8 all divide cleanly).

| Token | Value | Use |
|---|---|---|
| `space-screen-top` | 24px | Top padding on every screen. |
| `space-section-gap` | 24px | Gap between top-level screen sections. |
| `space-group-gap` | 16px | Gap between nested elements within a section. |
| `space-tight` | 8px | Smallest spacing unit observed (padding inside CTA, icon tile gaps). |

### Touch targets

`touch-target-min` = **48px**, applies to all interactive controls,
including the slider thumb. The slider thumb's hit area as currently built
(38×38px) falls short of this and should be brought up to 48px — this is
the standard to build/audit against, not an exception.

---

## 4. Component dimensions

| Component | Dimensions | Notes |
|---|---|---|
| Lesson shell | 419×852px | Canonical Paper lesson-area frame. Treat as the reference mobile canvas for visual QA, not a fixed device-only viewport. |
| Diamond (piece shape, at rest) | 219×221px outer, 211×211px fill | 4–6px inset reserved for corner tick marks (present in rest/preview states, removed once a cut is committed). |
| Measurement-bracket unit | 117×6px | 2px end-ticks. Comparison variants: green `#2DCD5B` for complete success; black `#000000` for stable reference; red `#E54C50` for differing compared span. Same path shape, single component with a `color` prop. |
| CTA button | 335×69px | 12px border radius. |
| Feedback panel | 419px wide × 168px tall | Top corners only, 16px radius. |
| Feedback icon tile | 72×69px | 8px border radius. |
| Fixed cut-position ruler | 295×39px component envelope; 295×7px visible track | Exactly three stops: left, centre, right. It remains screen-fixed while the lesson presents the configured shape orientation. The centre stop is the only equal-half cut. The visible selection/handle changes by stop; it is not a continuous slider. Exact Paper artwork is specified below. |
| Progress bar | 360×14px track | 4px border radius, fill same radius. |

### Paper component variants to preserve

- **Cut ruler:** `Orange Ruler` is the active/manipulable state; `Black
  Ruler` is the neutral/reference state. Their exact artwork can evolve, but
  their semantic distinction must remain.
- **Cut-position handle:** exactly three named variants — `Position 1_Handle`
  (left), `Position 2_Handle` (centre), and `Position 3_Handle` (right).
  Do not create arbitrary intermediate positions in this lesson family.
- **Progress indicator:** orange fill `#E25303` over a light-grey
  `#D9D9D9` track. Width represents lesson progress; it is not a cut control.
- **Result groups:** `Button Gp_Right` and `Button Gp_Wrong` share geometry;
  only the confirmed success/incorrect feedback tokens in §1 may change.

### Fixed cut-position ruler — exact Paper contract

Source: Paper `Polished Design Files`, component `1PJ-0`, captured 16 Aug
2026. This is intentionally a fixed visual component. Do **not** replace it
with a generic range input or simplify its layered handle.

| Part | Exact visual rule |
|---|---|
| Outer layout | Centered horizontal flex group, 16px surrounding vertical padding; clip overflow. |
| Track | 295×7px; `#DDDDDD`; 2px radius; hard/near-hard shadow `0 1px 2px #00000033`. |
| Tick marks | Black `#000000`, each 3×7px. The component uses its Paper spacing layout (`padding-inline: 70px`) to place the visible fixed markers. |
| Visible handle, outer disc | 38×38px white `#FFFFFF` circle, centred on its chosen stop; shadow `0 0 3px #00000063`. |
| Visible handle, inner disc | 27×27px orange `#E25303` circle, inset 5.5px inside the outer disc. |
| Hit target | At least 48×48px. This is an invisible interaction target around the 38px artwork; it must not enlarge or alter the designed handle. |
| Motion | Drag/tap may move between **only** left, centre, and right. On release, snap to the nearest stop; no intermediate resting value is stored or displayed. |

The handle position is state, not a redesign: render the same layered handle
at `left`, `centre`, or `right`. The three Paper handle frames document those
states; the learner must never see a fourth position.

### Cut guide and proposed-cut preview — exact Paper contract

Sources: Paper `Polished Design Files`, drag frames `1LH-0` and `1QD-0`, and
released-preview frame `1PQ-0`, captured 16 Aug 2026. The cut guide has two
connected states: a **handle-anchored live guide** during dragging, then a
**scissors-anchored proposed-cut preview** on release.

| Part | Exact visual rule |
|---|---|
| Guide line | Black `#000000`, 1.5px, dash pattern `4 4`. It runs from its current visual origin, through the object, along the selected cut axis. |
| Drag origin | While the handle is being dragged, the guide begins at the handle centre. It moves with the handle and gives immediate evidence of where the cut would land. No scissors icon is shown in this state. |
| Released origin | On release, preserve the exact cut axis and coordinate, but replace the handle-origin cue with the scissors cue at the start of the cut beside the object. The guide now visibly begins at the scissors. |
| Scissors cue | 24×24px black scissors icon. It sits at the beginning of the proposed cut, immediately outside/above the object edge so the icon does not hide the shape. It is the tap target that confirms the cut, with an invisible touch target of at least 48×48px. |
| Direction | The line is perpendicular to the ruler track. A ruler above/below the object produces a vertical preview line; a ruler beside it produces a horizontal preview line. Rotate the scissors to read with that cut direction. |
| Reference frame | Preview geometry is screen-relative, just like the fixed ruler. It intersects the step's fixed object orientation at the chosen screen-space stop. |
| State | The handle-anchored guide is visible during dragging. The scissors-anchored preview is visible after a snapped release and before the cut is committed. Tapping the scissors confirms the cut; remove the preview when the confirmed cut replaces it. |

The line is never decorative: the handle guide, scissors preview, and
confirmed cut all share one cut-axis geometry. Only the guide's visual origin
changes on release.

### Committed-cut state — exact Paper contract

Sources: Paper `Polished Design Files`, one-cut frame `1R7-0` and two-cut
frame `22L-0`, captured 16 Aug 2026. This begins immediately after the
learner taps the scissors.

| Part | Exact visual / behavioral rule |
|---|---|
| Ruler(s) | Lock every ruler used in the cut. Keep the track and stop markers visible, but change the inner handle disc to disabled grey `#CBCACA`; no ruler or handle remains interactive. |
| Cut result | Remove the dotted guide and scissors. Render the resulting pieces in their original lesson position/orientation with a small **2px white physical gap** along every committed cut. This is a separation between pieces, not a dotted line. |
| One cut | Render two independent logical pieces, separated by the 2px white gap along their common cut edge. |
| Two cuts | Render four independent logical pieces. The two 2px gaps form the visible cross of the two committed cuts. Do not collapse the result into a single uncut shape for later comparison logic. |
| Check control | Enable the full-width 335×69px `စစ်​ဆေးမယ်` (“Check”) CTA. Background `#464646`, 12px radius, white bold label, hard shadow `0 4px 0 #2D2D2D`. It is a neutral next-step action, not success or incorrect feedback. |
| Next transition | Tapping Check begins the system-guided piece comparison defined in `cutting-comparison-spec.md`. |

The slight gap is pedagogically important: it lets the learner perceive that
the object is now separate pieces before the app rearranges them to explain
whether they are equal.

---

## 5. Depth / shadow

Shadows in this system are **hard offset shadows** (solid color, no blur)
— a pressed-button / physical-instrument look, consistent with the
Precision Tactility direction. Two depths in use, not one:

| Token | Value | Use |
|---|---|---|
| `shadow-deep` | `0px 4px 0px` | Large CTAs, feedback icon tiles — primary interactive surfaces. |
| `shadow-shallow` | `0px 1px 0px` | Slider thumb, bracket-rulers — smaller or secondary elements. |

Shadow color is not a fixed neutral — it's a darker tone of the surface
it's attached to (e.g. green CTA `#2DCD5B` → shadow `#13B542`; grey CTA
`#D2CFD2` → shadow `#9B9A9A`). Pair shadow color to surface color per the
tables in §1, don't default to a generic black/grey shadow.

---

## 6. Motion / interaction states (from cut-flow screens)

Confirmed sequence for a single cut, in order:

1. **Rest** — shape shown, the screen-fixed ruler is at one of its three
   stops (left, centre, right), CTA disabled as appropriate.
2. **Choose cut position** — moving the ruler handle only selects one of the
   three stops. The shape remains in the fixed orientation supplied by the
   current lesson step.
3. **Released preview / cut confirm** — on handle release, show the dotted
   proposed cut and scissors cue defined above. Tapping the scissors is the
   cut action; there is no separate cut-confirm button.
   Corner tick marks disappear from the shape at this point.
4. **Cut committed** — remove the preview. The object becomes independent
   logical pieces, displayed in place with a 2px white gap along each cut.
5. **Check activates** — lock the ruler(s) in their grey disabled state and
   enable the dark `စစ်​ဆေးမယ်` Check CTA.
6. **Comparison begins** — pressing Check changes immediately to the final
   comparison frame: no travel animation or staged guide reveal in this
   version. Correct/incorrect feedback appears only after this explanation,
   under the rules in `cutting-comparison-spec.md`.

---

## 7. Related documents

- Implementation tokens and shared lesson components: `design-system.css` and
  `lesson-components.css`. New app lessons should import these first, then add
  only lesson-specific geometry or interaction CSS.
- Cutting-mechanic geometry, shape-agnostic component contract, and piece
  comparison layout rules: see `cutting-comparison-spec.md`.
- Completion, optional selfie certificate, camera containment, and local-only
  progress storage: see `Completion and Certificate Rules.md`.
- Lesson content, curriculum sequencing, fraction scope: separate document,
  not yet written.

## 8. Locked Chapter 4 prototype decisions

These decisions are verified against `Lesson1-cutting-prototype.html` and the
latest Paper references. They refine the general component contract above and
must be reused by later Chapter 4 lessons.

### Activity field and manipulation

- The activity field is white with a subtle mathematical dotted grid; it must
  not have a yellow tint.
- Square and rectangle orientation lessons show **one ruler at a time**. The
  top ruler is used for vertical and diagonal cuts; the left ruler is used for
  the horizontal cut. The unused ruler is hidden, not merely disabled.
- The top and left rulers use the same three-stop handle artwork, but maintain
  independent saved stop positions. Moving one must never move the other.
- Lesson objects remain yellow during manipulation.
- Rotation, object dragging, and corner-marker manipulation are not learner
  interactions in the finalized cutting lesson. Each step supplies the needed
  object orientation automatically; do not reintroduce a rotate-arrow icon.
- Circles do not require orientation practice.
- Square practice requires diagonal and vertical orientations.
- Rectangle practice requires horizontal, diagonal, and vertical orientations.
- Special diagonal rectangle geometry keeps the relevant top and bottom
  corners aligned on the same cut axis.

### Achievement illustration

The completion card uses one unified group:

| Illustration | Size | Color | Placement |
|---|---:|---|---|
| Upper rectangle | 158×53px | `#E25303` | centered above the lower pair |
| Lower circle | 63×63px | `#E25303` | aligned to the rectangle's left edge |
| Lower square | 62×62px | `#E25303` | aligned to the rectangle's right edge |

The Certificate and Continue buttons remain together at the bottom.

### Icons and controls

- The scissors uses the supplied source SVG, points downward for a top ruler,
  and has a visible 24×24px icon with a minimum 48×48px touch target.
- Scissors handle rings render open/transparent rather than as asymmetrical
  solid black fills.
- The progress indicator uses 9×18px marks, 2px radius, 13px spacing,
  active white, inactive `#A03800`, and the specified inset shadow.

### Haptic feedback

Use subtle haptics only at semantic interaction events: pickup, stop change,
release lock, cut confirmation, correct result, and incorrect result. Never
vibrate continuously during dragging. Haptics are optional and must not block
the lesson when the device or browser does not support them.

## 9. Related documents

- Cutting behavior and state machine: `Cutting Interaction Rules.md`.
- Comparison geometry and measurement display: `cutting-comparison-spec.md`.
- Completion, certificate, camera, and local export: `Completion and Certificate Rules.md`.
- Lesson sequencing, guided fraction explanation, exercise behaviour, and hub:
  `Lesson Flow and Exercise Rules.md`.
- Android packaging and offline runtime: `mobile/README.md`.

## 10. Locked mobile viewport and feedback layout

The Android lesson is a fixed-viewport experience. It must not become a
scrolling page during the cutting activity or result feedback.

- Use `100dvh` for the app viewport and `overflow: hidden` on the document and
  app shell.
- Add `env(safe-area-inset-top)` to the top padding so the progress bar never
  enters the Android status-bar area.
- Add `env(safe-area-inset-bottom)` to bottom spacing so controls do not enter
  the navigation area.
- The success/failure panel is bottom-anchored, centered to the viewport, and
  must use no negative horizontal margins. Its background extends through the
  bottom safe area; its buttons remain above that area.
- The feedback panel must remain fully visible and tappable on the smallest
  supported Android screen. Do not solve clipping by restoring page scroll.
- Certificate screens use compact vertical spacing so the full 327×447px card,
  capture/download controls, and navigation actions fit together.

### Result-space budget — mandatory on Android

Treat a result panel as reserved layout space, not as an overlay that happens
to sit above the activity. A fixed panel without an equal reserved region is
the root cause of the previous answer-card and comparison cropping issues.

```css
/* Baseline verified in Lesson 2; tune as one system after device QA. */
:root {
  --feedback-core-height: 150px;
  --feedback-space: calc(var(--feedback-core-height) + env(safe-area-inset-bottom));
}
.app.feedback-reserved { padding-bottom: calc(22px + var(--feedback-space)); }
.feedback-panel { height: var(--feedback-space); }
```

- Toggle the reserved space from explicit lesson state (for example,
  `.feedback-reserved`), not from CSS feature detection such as `:has()`.
  This is reliable in the Android WebView.
- Before feedback, place both answer choices inside the remaining activity
  budget. After feedback, do not move, resize, crop, or replace either choice.
- If the two choices do not fit, scale the entire choice system deliberately:
  title/prompt gap, card height, illustration maximum size, card gap, and
  stage inset. Do not solve it by hiding the lower choice or covering it with
  the panel.
- On the short Android breakpoint, the finalized Lesson 2 baseline is a
  142px feedback core, 128px choice cards, 96px maximum answer illustration
  height, an 8px card gap, and a 24px stage top inset. The normal baseline is
  150px / 140px / 108px / 10px / 30px respectively.
- Validate the unanswered, correct, and incorrect states at the shortest
  supported Android viewport. Both choices and the complete feedback action
  must remain 100% visible and tappable without scrolling.

## 11. Platform runtime contract

- Android is the first supported platform; iPhone is out of scope for this
  build.
- Lesson assets, fonts, sound, completion data, and certificate generation are
  bundled or local. The lesson must work with no internet connection and no
  learner account.
- Request camera access only inside the certificate flow. Keep the camera
  contained inside the certificate photo frame.
- Use native Capacitor Haptics when available, with a safe browser vibration
  fallback. Haptics are short semantic events, never continuous drag vibration.
- Certificate export uses native local file saving/share on Android, with a
  browser download fallback. No certificate, selfie, or progress data is
  uploaded.

## 12. Lesson harness and design handoff contract

Use one shared mobile lesson harness before implementing any new lesson screen.
The harness is part of the product surface, not a temporary testing aid.

- Canonical QA viewports are `360×800`, `360×720`, and one tall Android viewport
  with Android navigation visible. The primary Figma frame should be `360×800`.
- Every lesson screen uses the same zones: progress/header, prompt/description,
  flexible learning canvas, reserved inline feedback row, and fixed action
  button above the safe-area bottom.
- The feedback row is always reserved. It is visually empty before feedback and
  shows text/icons only in feedback states. It must not move choices, canvases,
  rulers, shapes, comparison pieces, or buttons.
- Shared assets must resolve from the shared script or app root, never from a
  nested lesson page path. This prevents iframe/module audio and image failures.
- Add or preserve a `?debug=1` inspection mode for interactive lessons when
  geometry changes. It should show safe-area bounds, shell zones, SVG bounds,
  object bounds, ruler tracks, handle hitboxes, scissors cue points, and
  comparison bounds.
- Cutting screens must use one geometry source for object display, committed
  pieces, equality calculation, comparison layout, ruler stops, guide lines, and
  scissors cues. Do not create comparison-only geometry.
- For Figma/Paper handoff, provide both visual layout and numeric geometry:
  viewport, canvas size, object bounds, ruler bounds, intended cue positions,
  minimum clearances, comparison gap, and all required states.
- Lesson modules may be built as isolated prototypes for design approval, but
  the final test target should be one combined lesson runtime file or a single
  host with shared state. Do not leave approved modules disconnected from the
  completion path.

### Ordered orientation progression

For square and rectangle orientation tasks, orientation is a guided sequence:

1. Vertical: present the object in its fixed vertical orientation and show
   only the top ruler.
2. Diagonal: present the object in its fixed diagonal orientation and show
   only the top ruler; rectangles use the aligned diagonal geometry.
3. Horizontal: present the object in its fixed horizontal orientation and show
   only the left ruler.

The learner receives one prompt at a time. A successful cut followed by
Continue advances in the fixed order vertical → diagonal → horizontal. Object
rotation and object dragging are not interactions in this lesson: each step
supplies the required orientation. The top and left handles keep independent
stop positions, but only the handle belonging to the current step is
interactive. This is the source-of-truth contract for future lessons.
