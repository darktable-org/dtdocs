# 04 Where to set the white balance now (workflow guidance)

## What changed

Until 5.6 the manual told scene-referred users to leave white balance alone
("camera reference" or "as shot to reference") and to set the white balance
in color calibration. Now there are two valid ways, and the first is
recommended:

1. **Set the white balance in the white balance module** (temperature/tint,
   picker, camera presets, RGB coefficients), with color calibration on "from
   the white balance module" (the default). This is the familiar way from
   other software, and it gives the right white balance to the modules
   before input color profile: demosaic, highlight reconstruction, raw
   chromatic aberrations, denoise (profiled). Example: highlight
   reconstruction makes a blown area neutral using white balance's
   multipliers; if color calibration later applies a different illuminant,
   the rebuilt highlights get a cast (thread #41, #67).
2. **Set it in color calibration**, as before: "as shot in camera",
   daylight, black body, custom or the picker there. white balance stays on
   "as shot" with the checkbox ticked, and its controls lock (issue 03).
   Needed for masked instances with their own illuminants and for light far
   from daylight (issue 05, issue 09).

Other points from the thread worth a sentence:
- color calibration is not for "creative" white balance: use color balance
  rgb (thread #13, #15)
- changing white balance re-runs the whole pipeline (demosaic, denoise...),
  so it responds more slowly than color calibration (thread #48, #50, #102)
- the camera's white balance setting when shooting (auto, a preset, a custom
  measurement) doesn't matter: both modules read the multipliers stored in
  the file (thread #123-#124)

No technical depth is needed about the other modules: saying that they
benefit from a correct white balance is enough.

## Manual changes

The workflow guidance above (the two ways, the points from the thread) is
written once, on the new workflow page (issue 13, sections 1 and 2). The
pages below get corrections and a link to that page, not their own copy of
the guidance.

- `module-reference/processing-modules/white-balance.md`:
  - [ ] **:30** ("not intended as a creative module... it is usually better to
    use color calibration or color balance rgb"): keep the creative part,
    but white balance is now the recommended place for the technical white
    balance
  - [x] **:34, the note**: rewritten in `f15188ea` (see the status below)
- `module-reference/processing-modules/color-calibration.md`:
  - [ ] **:31**, first use case ("white balance module makes some initial
    adjustments... color calibration then calculates a more
    perceptually-accurate white balance")
  - [ ] **:45** ("technical white balancing ('camera reference' mode) is a flat
    setting..."): "camera reference" is no longer the setting of the modern
    workflow
  - [x] **:47**: "auto-apply chromatic adaptation defaults" with "modern"/"legacy"
    no longer exists; the preference is "auto-apply pixel workflow defaults"
    (`darktableconfig.xml.in:4262-4275`), and `:75` of the same page already
    links to it. Done after `315a096b` (issue 01)
- [ ] `preferences-settings/processing.md:39`: "the white balance module needs to
  be active and set to 'Camera Reference' mode" is wrong now, and the CCT
  picker in color calibration is no longer the only way.
- [x] `overview/workflow/process.md:31`: "white balance module is still enabled
  in this approach, but its settings normally should not be altered" is wrong
  now. Also check :135. Tracked in issue 13, together with :119. Done on
  2026-12-19: all three are fixed; see issue 13
- [ ] `guides-tutorials/batch-editing.md:46`: "assumes hard-setting the white
  balance to a D65 (camera reference) illuminant": update ("as shot" with the
  checkbox ticked gives color calibration the same data).
- [ ] Optional: `module-reference/processing-modules/highlight-reconstruction.md:42`
  (was `:36`; the page changed upstream in `d9e0d60a`), `demosaic.md:94`: a
  pointer that a correct white balance in the white balance module helps
  these modules.

## Status (2026-12-13)

Done: the note at the top of the white balance page (`:34`, `f15188ea`). It
describes color calibration as the more accurate method and white balance as
able to drive it. In `315a096b` the typo "comuptations" was fixed (now
`:40`), and a new note at the top of both module pages (white balance `:28`,
color calibration `:30`) links to the workflow page.

Color calibration `:47` was fixed after `315a096b` (issue 01).

Still unchanged since `4bc146ff`: the white balance page `:30`, color
calibration `:31`, `:45`, `preferences-settings/processing.md:39`,
`guides-tutorials/batch-editing.md:46`.

Done on 2026-12-19: `overview/workflow/process.md`
recommends setting the white balance in white balance and links to the
workflow page; the old note and the "corrections > color calibration" text
are fixed (issue 13). The workflow page's "white balance for the impatient"
answers "which way is right?" (thread #135, #138-#139, #165, #178).

New material from the thread (#135-#185):
- #139: "why should I prefer one way over the other?" Answer in #141 and
  #167: setting it in white balance gives a correct white balance from the
  start, which helps demosaic and highlight reconstruction; "it's not a day
  and night difference, it just helps a bit" (#167).
- #168-#169: a user believed that setting the white balance in color
  calibration needs white balance on "camera reference". It doesn't: "as
  shot" (the default, checkbox ticked) is the better choice; "camera
  reference" is rarely useful now (#169). Way 2 above already says "as shot";
  the text should make it explicit.
- #183-#185: the 5.6 way ("as shot to reference", then color calibration's
  picker or a color checker) still works unchanged. Picking in white balance
  and pasting white balance works too, within one camera model (issue 08).
- #155 (point 3): "area color mapping" is still in color calibration. It
  works through color calibration's own picker, so it means setting the white
  balance in color calibration (custom illuminant, white balance locked).

## Questions users asked (thread)

- #10-#13: "we were told to leave white balance alone; are we now advised to
  use it as the primary tool?" (Yes: set it as early as possible.)
- #22-#23, #65-#66, #99-#102: "must I change my color calibration
  workflow?" (No.)
- #30-#32: "can I use the temperature/tint sliders instead of color
  calibration's hue/chroma?" (Yes.)
- #34-#35: color checker workflow: set exposure and white balance on the gray
  patch, then "calibrate with color checker".
- #48, #50: white balance sliders respond slowly.
- #62: asked for a written tutorial in the manual, starting with white
  balance basics and continuing to chromatic adaptation.
- #123-#124: does the camera need auto white balance? (No.)
- #135, #138-#139, #165, #178: users are confused by having two places to set
  the white balance, and ask which is "right".
