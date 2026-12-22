# 01 New illuminant "from the white balance module", and the new default

## What changed

color calibration has a new illuminant, **"from the white balance module"**
(`src/common/illuminants.h:37`). Earlier names in notes and posts: "as set in
white balance module", "from white balance". Use the current label.

With it, color calibration takes its illuminant from whatever the white
balance module is set to: "as shot", a camera preset, the picker, the
temperature/tint or RGB sliders. The user sets the white balance in white
balance; color calibration then does the chromatic adaptation with that
illuminant.

It is the **default for new scene-referred edits of color raws**
(`channelmixerrgb.c:4274-4281`: scene-referred workflow, and the image's
as-shot illuminant can be computed). Monochrome images and images without a
color matrix don't offer it, as they don't offer "as shot in camera"
(`channelmixerrgb.c:4310-4311`). The display-referred and "none" workflows
are unchanged.

With the white balance module at its default ("as shot" with "prepare data
for color calibration" ticked), the result is what 5.6 gave with "as shot to
reference" + "as shot in camera", except for the automatic switch below
(thread #4, #94).

Other facts for the text:
- the GUI shows only the CCT readout and the swatch for this illuminant, no
  sliders; the **adaptation** (CAT space) dropdown is grayed out, as with "as
  shot in camera" (`channelmixerrgb.c:4544`)
- it follows white balance only when white balance's "prepare data for color
  calibration" is ticked. Unticked, it gives the same result as "as shot in
  camera" and both modules warn (issue 06, issue 07). It should not be used
  with white balance in "camera reference" (thread #1)
- existing edits keep the illuminant stored in their history

### The automatic switch to daylight/black body/custom

In 5.6 a new scene-referred edit started on "as shot in camera" and
immediately switched to daylight, black body or custom, whichever matched
the camera's white balance best. New scene-referred edits now start on
"from the white balance module" with no switch: the switch runs only when
"from the white balance module" is not the default
(`channelmixerrgb.c:4283-4284`).

Users who want the old start can auto-apply a color calibration preset with
"as shot in camera". That preset stays on "as shot in camera": it doesn't
switch to daylight/black body/custom by itself (thread #51, #104, #110).
Pascal declined a preference for the old default (thread #108-#109).

## Manual changes (lines at `4bc146ff`)

`module-reference/processing-modules/color-calibration.md`:
- [x] **:103-109, illuminant list**: add "from the white balance module": what it
  does, that it is the default for new scene-referred edits of color raws,
  that it needs "prepare data for color calibration" ticked in white balance
  (link to the white balance page), that it shows only the CCT, and that the
  adaptation dropdown is grayed out.
- [x] **:49-55, "By default, color calibration performs chromatic adaptation
  by..."**: describes the old default (Exif white balance corrected by the
  camera reference). Rewrite for the new default; keep the remark that
  defaults assume the standard input matrix, if still true.
- [x] **:63, "The default illuminant... initialised from the Exif metadata... 'as
  set in camera'"**: outdated for scene-referred edits.
- [x] **:67, "Select 'as shot in camera' to restore the camera defaults"**: no
  longer the default; reword, for example "to use the camera's white balance
  regardless of the white balance module".
- [x] **:77-80, "When one of the above illuminant detection methods is used, the
  module checks where the calculated illuminant sits... chooses the most
  accurate spectrum model"**: check against current behavior before editing.
  It still applies to the picker; it no longer applies to the default of new
  scene-referred edits.
- [x] add how to get the 5.6 start: an auto-applied color calibration preset with
  "as shot in camera" (link to presets), and that it doesn't switch to
  daylight/black body/custom.

## Questions users asked (thread)

- #3, #4: "is 'from the white balance module' auto-detected?" No, it is the
  new default.
- #22-#23, #65-#66, #100: "can I keep working in color calibration (custom, D
  with temperature) as before?" Yes: select that illuminant in color
  calibration.
- #51, #104, #110: the automatic switch to daylight/black body/custom is
  missing from the "as shot in camera" preset.

## Status (2026-12-13)

Written in `e41c3d70` and `4ab7e6cf`: `color-calibration.md:49-53` (the
default, the 5.6 start, why white balance still matters), `:61-65` (CAT tab
workflow), `:69` and `:75` (CCT readout, picker), `:108` (the illuminant
entry). The review of the first draft (2026-11-22, 16 points) is addressed,
except the preference name at `:47`. The old review text is in
`/tmp/dtdocs-issues-backup-2026-12-13/`.

Checked against darktable `dad43d1ae5`:
- `:69`, the CCT is lower than white balance's temperature because of the
  D65 to D50 conversion: matches the code. The illuminant computed from
  multipliers is adapted from D65 to D50 (Bradford) before its xy, and so its
  CCT, is computed (`illuminants.h:345-353`)
- `:75`, the picker sets "custom": correct (`channelmixerrgb.c:4782`). This
  settles the open point of the first version of this file
- `:75`, display-referred and "none" still choose daylight, black body or
  custom by themselves: correct (`channelmixerrgb.c:4278-4284`, `follow_wb`
  only in scene-referred workflows)

Left to do:
- [x] **`:47`** (`:55` in `315a096b`): named "auto-apply chromatic adaptation
  defaults" with "modern"/"legacy" values. Fixed in `93dbfc33`: it now names "auto-apply pixel workflow defaults" with
  the scene-referred options, and _display-referred (legacy)_ or _none_ for
  white balance without color calibration, linking to the preference's
  entry. Checked against `darktableconfig.xml.in:4264-4274` and
  `channelmixerrgb.c:413-426` (color calibration auto-applied only in the
  scene-referred workflows).
- [x] **`:61`** (`:69` in `315a096b`), "otherwise, the coefficients set in
  _white balance_ will be ignored by _color calibration_": no change needed.
  With the checkbox unticked, input color profile keeps white balance's
  multipliers in the data, and "from the white balance module" estimates the
  illuminant from the camera's as-shot multipliers rescaled by
  `D65coeffs / coeffs` (`_illuminant_xy_from_unprepared_wb()`,
  `channelmixerrgb.c:666-679`; `illuminants.h:497-503`). The two cancel: the
  result is the camera's as-shot white balance whatever white balance is set
  to (in darktable, moving its temperature changes only brightness: observed
  by the user, not tested by me). So "ignored" is what the user sees.
- [x] Optional, **`:61`** (`:69` in `315a096b`): say what is used instead, as
  the tooltip does ("it gives the same result as the 'as shot in camera'
  illuminant", `channelmixerrgb.c:2222-2229`).
- [x] Optional, **`:108`**: the entry doesn't say that the adaptation dropdown
  is grayed out (`channelmixerrgb.c:4544`), nor that every other illuminant
  locks white balance's controls (issue 03). The lock is now covered: the
  entry ends with "Other illuminants usually disable most controls in
  _white balance_" and a link to the workflow page. The grayed-out
  adaptation dropdown: done on 2026-12-22 (issue 06), as a note under the
  _adaptation_ entry naming both illuminants; the CAT warnings section
  links there.
- [x] Optional: option names appear in quotes in the new paragraphs
  (`:49-65`) and in italics in the illuminant list (`:104-108`) and on the
  workflow page.
