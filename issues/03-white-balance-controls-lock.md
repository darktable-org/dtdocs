# 03 white balance controls are locked unless color calibration follows white balance

## What changed

When color calibration does chromatic adaptation with its own illuminant
("as shot in camera", daylight, custom...), most white balance controls are
disabled, so that the white balance is not set in two places (thread #1,
#39).

### The rule

white balance is locked when at least one active color calibration instance
does chromatic adaptation and **no** instance uses "from the white balance
module" (`dt_dev_cat_overrides_wb()`, `temperature.c:1243`). Masked instances
count; disabled instances don't. So it is unlocked when:
- an instance uses "from the white balance module" (order and masking don't
  matter)
- color calibration is off, or its adaptation is "none (bypass)", or its
  illuminant is "same as pipeline (D50)"
- there is no color calibration at all (display-referred edits)

### Locked

temperature, tint, the RGB(E) coefficient sliders, finetune, the picker,
"from image area", and the camera-specific entries of "settings" (shown
dimmed) (`temperature.c:1245-1256`).

### Still available

"as shot", "camera reference", "user modified", the "settings" dropdown
itself, "prepare data for color calibration", reset, and module presets. A
loaded preset still applies its coefficients: the D65-screen workaround
relies on this (`temperature.c:1234-1237`).

The locked values keep working: the multipliers still balance the data up to
input color profile (thread #9, #15). The sliders show their values grayed
out.

### What the user sees

The label "the white balance is controlled in the color calibration module",
with the tooltip "to use these controls, select the illuminant 'from the
white balance module' in color calibration, or turn chromatic adaptation off
there" (`temperature.c:2298-2305`).

## Manual changes

`module-reference/processing-modules/white-balance.md`:
- [x] new section (after module controls, or a note at the top): the rule, what
  is locked and what is not, the label, the two ways to unlock, and the
  reason (one place to set the white balance).

`module-reference/processing-modules/color-calibration.md`:
- [x] a short cross-reference at the illuminant description (issue 01): any
  illuminant other than "from the white balance module" locks white balance's
  controls.

`overview/workflow/setting-white-balance.md` (issue 13):
- [x] mention the lock in one sentence, with the reason, where the page
  describes setting the white balance in color calibration. Its first
  version (`60ddaef1`) doesn't. The details above stay on the white balance
  page.

## Status (2026-12-13)

The code is unchanged in `dad43d1ae5` (rule, locked controls, label and
tooltip).

Restructured in `2d3add32`: the explanation and the ways to
unlock moved to a new section "set the illuminant once" on the workflow
page, so that the module pages don't repeat it.
- color calibration: the note after the illuminant list (the rule and the
  reason) is removed; the _from the white balance module_ entry ends with
  "Other illuminants usually disable most controls in _white balance_; see
  set the illuminant once".
- white balance: a note at the start of "module controls" gives the rule,
  the reason, the label, and links to the new section. Not covered: what
  stays available.
- workflow page: section "set the illuminant once" (under "notes on
  interactions") gives the rule, the reason, and the two ways to unlock
  (more than the one sentence planned). Ticked above. The part on setting
  the white balance in color calibration (issue 13, section 2) is not
  written yet; when it is, it can link to this section.

On 2026-12-25 the white balance page got what stays available: the generic
controls (reset, presets) in the note under "module controls", the three
modes under _settings_, and the checkbox in its own entry, with the two
typical setups while the controls are locked (_as shot_ with the checkbox
ticked; the "caveats" workaround with it unticked). Nothing left.

## Questions users asked (thread)

- #8-#9: are the RGB coefficient sliders grayed out too with custom? (Yes.)
- #3: "show the numbers greyed out" (they are).
- #38-#40: the grayed-out picker is confusing; the tooltip should explain.
  Suggested label: "white balancing is performed in the color calibration
  module". The manual should give the reason, whatever the label ends up as.
- #165, #168-#169: a user thought the checkbox hides color calibration's
  sliders. What happens: white balance's controls are disabled unless color
  calibration uses "from the white balance module" (#169); color calibration
  hides its own illuminant sliders with "from the white balance module" and
  "as shot in camera".
- #160-#164: a shortcut to white balance's picker flashes and does nothing
  while the controls are locked: a bug (darktable #23336, open), not manual
  material.
