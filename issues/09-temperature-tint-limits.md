# 09 Limits of temperature/tint

## Why this needs explaining now

With white balance as the recommended place to set the white balance (issue
04), more users will rely on its temperature/tint sliders in difficult
light. The thread shows they hit the model's limits and don't know why.

## Facts

- temperature/tint is reliable near the daylight/black body locus; far from
  it (strongly colored artificial light), tint is ambiguous, and some white
  balances have no meaningful temperature/tint at all (thread #104-#106)
- the RGB coefficients are what the module stores. When they have no exact
  temperature/tint equivalent, the displayed temperature is the nearest
  representable value, and moving the slider away and back gives different
  coefficients than the picker produced (thread #104, example at 1901 K, the
  slider's minimum). This came from "from image area"; it is not the "user
  modified" bug that also showed 1901 K (#23285, fixed in `0180286036`)
- the lowest reachable temperature depends on the camera matrix (thread
  #106)
- for such light, white balance's picker and RGB coefficients still work;
  color calibration's custom illuminant (hue/chroma) and picker are the
  alternative, and white balance then locks (issue 03). Hue/chroma in white
  balance is planned for after 5.8 (thread #102); don't mention it
- background: the article by color calibration's author,
  [white balances](https://ansel.photos/en/resources/white-balances/)
  (saved copy: `/tmp/ansel-white-balances/`), section "GUI: obfuscating
  white with temperature": a correlated color temperature is meaningless
  far from the Planckian locus (the CIE discourages it there), temperature
  and RGB don't round-trip exactly, and color calibration defaults to
  "custom" (hue/chroma) when the light is far from daylight or a black body

## Manual changes

`module-reference/processing-modules/white-balance.md`, "a note on rgb
coefficients" (called "usage warning" until 2026-12-22; `:143-149` on that
date):
- [x] the first paragraph (the second until 2026-12-22) already says
  coefficients may have no valid temperature/tint equivalent. Extend it: what the user sees (a temperature
  that doesn't round-trip), and the advice for light far from daylight
  (agreed on 2026-12-23): first white balance's own means, "from image area"
  on a neutral spot or the RGB coefficients directly; color calibration's
  custom illuminant (hue and chroma) is the alternative, for example when
  there is no neutral spot to pick.

Later, not for the 5.8 manual: hue and chroma controls are planned for white
balance. When they are added, revise this advice and the paragraph suggested
for "set the illuminant once" on the workflow page (issue 13).

## Status (2026-12-23)

Done. The advice is a note after "channel coefficients" on the white balance
page (`:115-119`). "a note on rgb coefficients" (`:155`) now says that very
high or very low temperatures may have no valid equivalent, and that using
temperature/tint after editing coefficients may give odd results; that is
enough about values that don't round-trip. Build and link check: no problems.

### Earlier (2026-12-13)

`color-calibration.md:69` now says that temperature/tint can be
set in white balance, and that the CCT is meaningless far from daylight;
the white balance page doesn't say it yet.

## Questions users asked (thread)

- #99, #104, #110: temperature/tint can't represent an orange light; values
  don't round-trip.
- #105: "tint is only reliable for small adjustments and normal
  temperatures."
- #38, #42, #49: sliders too sensitive; extreme values give errors.
- #142-#143: picking the same gray in white balance or in color calibration
  gives the same result (#143: "yes"); far from daylight, picking works
  where temperature/tint doesn't, and color calibration's controls are
  friendlier.
