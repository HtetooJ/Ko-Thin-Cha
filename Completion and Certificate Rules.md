# Completion and Certificate Rules

This document is the source of truth for the end-of-lesson experience. It
combines the learner flow, the optional certificate camera feature, and the
privacy/storage contract. Paper → `Polished Design Files` is the visual
authority; this document translates it into implementable behavior.

## 1. Intent

Finishing a lesson should feel special, but no child should need to provide
personal information or use a camera to receive credit for completing it.

- Lesson completion is the achievement.
- A selfie certificate is an optional moment of fun and delight.
- There is **no name-entry step** in this version.
- Downloading is optional and must never determine whether achievement is
  saved.

## 2. States and learner flow

```text
lesson complete
  → save completion record locally
  → show completion choice
      ├─ Continue → leave completion flow
      └─ Get Certificate → optional camera/certificate flow
            ├─ permission granted → framed selfie preview → capture
            │                         → save certificate record locally
            │                         → optional download / Continue
            └─ permission denied, unavailable, or dismissed
                                      → return to completion choice
```

### Completion choice

Paper reference: achievement frame `25B-0`.

- Show the completed-lesson heading and a lesson summary card.
- Primary CTA: `Certificate ယူမယ်` (Get Certificate), with camera icon.
- Secondary CTA: `ဆက်သွားမယ်` (Continue).
- Choosing Continue does not ask for camera permission and does not create a
  certificate image. The lesson completion record already exists. In the
  lesson sequence, Continue routes to the next available lesson; after the
  final lesson it routes to the lesson hub.

### Certificate card

Paper reference: achievement frame `29G-0`.

- The certificate is a special orange card, 327×447px in the Paper reference.
- The framed photo region is 299×305px within that card.
- Lesson title, lesson subtitle, completion marks, and download icon remain
  part of the generated certificate.
- The learner may download the generated certificate or simply Continue.

## 3. Camera and selfie rules

The camera is deliberately constrained to the certificate experience.

- Request camera permission only after the learner taps Get Certificate.
- Ask for the front-facing camera when available.
- Render live video only inside the certificate photo frame. Never open a
  full-screen camera surface or show the preview elsewhere in the lesson.
- Capture a single still image only after a clear learner action.
- Stop every camera media track immediately after capture, cancellation,
  denial, navigation away, or error.
- Do not offer photo-library upload in this version.
- Do not collect, request, or render a learner name in this version.

### Permission fallback

Camera use is optional. If permission is denied, unavailable, cancelled, or
the device has no usable camera:

- Keep the saved completion record unchanged.
- Return the learner to the completion choice without an error treatment that
  frames this as failure.
- The learner can Continue normally.

## 4. Privacy and local storage contract

- Do not upload the selfie, certificate, lesson completion data, or camera
  stream to any server.
- Do not make a network request as part of camera capture or certificate
  generation.
- Save the lesson completion record locally on the current device/browser.
- After a selfie is captured, save the completed certificate frame locally on
  that same device/browser even when the learner does not download it; this is
  the learner's progress/achievement record.
- Generate the optional download locally in the browser from the certificate
  canvas/image. Downloading does not add any data collection.
- Local records are device/browser-specific and may disappear if the user
  clears app or browser storage. Do not imply cross-device syncing.

Recommended implementation boundary:

```text
completion record        → local structured store
captured selfie          → local binary/blob store
rendered certificate     → local binary/blob store
download                 → locally generated file only
```

Use a local persistent browser store appropriate for binary images (for
example IndexedDB), rather than encoding large photos into ordinary key-value
preferences.

## 5. Visual handoff

Use the shared tokens in `DESIGN.md`. The Paper frame remains authoritative
for visual QA.

| Element | Rule |
|---|---|
| Completion heading | Paper `25B-0`: orange, Pyidaungsu Regular, 35px / 42px. |
| Choice panel | 327×294px, `#F6F6F6`, 11px radius. |
| Certificate primary CTA | Dark `#464646`, 12px radius, `0 4px 0 #2D2D2D` hard shadow; camera icon is white. |
| Continue CTA | 1px `#6A6A6A` outline, transparent/white background, medium dark text. |
| Certificate heading | Paper `29G-0`: black, Pyidaungsu Regular, 32px / 40px. |
| Certificate card | 327×447px, `#E25303`, 5px radius. |
| Photo frame | 299×305px, 3px radius, cover crop. |
| Download icon | White 24px icon inside the certificate card; this is an optional local-download action. |

## 6. Acceptance checklist

- Completing a lesson saves progress before any certificate decision.
- There is no name field or keyboard step.
- Certificate and selfie are optional.
- Camera permission is requested only after Get Certificate is tapped.
- Camera video is contained in the certificate photo frame, never full screen.
- Camera tracks stop after capture or exit.
- No camera or certificate data is uploaded.
- A captured certificate is saved locally even if never downloaded.
- A learner can Continue successfully when camera is unavailable or declined.
- Download is generated locally and does not affect progress storage.

## 7. Locked Chapter 4 achievement details

### Completion illustration

The middle completion card uses the exact Paper-derived dimensions and color:

| Element | Size | Color |
|---|---:|---|
| Upper rectangle | 158×53px | `#E25303` |
| Lower circle | 63×63px | `#E25303` |
| Lower square | 62×62px | `#E25303` |

The lower shapes align to the left and right edges of the upper rectangle so
the three illustrations read as one compact group. The Certificate and
Continue buttons sit together at the bottom of the completion screen.

### Icon behavior

- Use the supplied camera SVG only inside the certificate action.
- After capture, replace the capture action with the supplied retry SVG; no
  retry text is required.
- Preserve the Paper radii for the certificate card and photo frame.
- Include the progress marks in the generated/downloaded certificate, not
  only in the live DOM preview.
- The export renderer must reproduce the live certificate card exactly enough
  to preserve progress-mark size (9×18px), 2px radius, inset shadow,
  active/inactive colors, card radius (5px), and photo-frame radius (3px).
  Do not replace these with flat rectangles in the downloaded PNG.

## 8. Locked Android certificate layout and export behavior

- The certificate screen is fixed-height and must not scroll.
- Compact the heading/card/button spacing before shrinking the certificate card;
  preserve the Paper certificate card dimensions and corner radii whenever the
  target device can accommodate them.
- The full certificate frame must remain visible before capture and after
  capture. The two navigation actions must not squeeze or crop the card.
- The live selfie preview and the captured selfie must use the same orientation.
- Capture is optional. Retry replaces the capture control after a photo is
  taken and uses the supplied retry icon without retry text.
- On Android, generate the certificate PNG locally, save it to the app's local
  Documents area, and open the native share/save sheet when available. Keep a
  local browser download fallback for non-native execution.
- The download action must not depend on a network URL or an external server.
- Camera, photo, certificate, and completion state remain local to the device.

## 9. Acceptance checklist for future implementations

- [ ] No page scroll is possible during activity, result, or certificate states.
- [ ] Progress bar clears the Android status-bar safe area.
- [ ] Success/failure panel is centered and has no white strip below its action.
- [ ] Result pattern and action button are both visible and tappable.
- [ ] Certificate card is not cropped by the two navigation actions.
- [ ] Preview and captured selfie orientation match.
- [ ] Certificate can be saved/shared offline on Android.
- [ ] Haptics work through the native plugin when available and fail silently
      when unavailable.
