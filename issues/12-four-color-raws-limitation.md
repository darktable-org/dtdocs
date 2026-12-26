# 12 4-color raws: "from the white balance module" ignores the 4th multiplier

## Status

Decided on 2026-12-25: no manual change. The user considers it a bug, not a
feature to document. The bug is still open, low priority (4-color CYGM/RGBE
cameras are very rare). Recorded in
`/tmp/dt-issues/open/channelmixerrgb-from-wb-illuminant-ignores-fourth-multiplier/`.
Still the case in master `dad43d1ae5`: the illuminant is offered for every
raw with a color matrix (`channelmixerrgb.c:4310-4311`), and
`find_illuminant_xy_from_wb_coeffs()` reads 3 multipliers
(`illuminants.h:463-483`). No upstream issue or PR.

## Facts

- on 4-color raws, "from the white balance module" derives the illuminant
  from the first 3 multipliers only; the 4th (emerald) slider never changes
  it (`find_illuminant_xy_from_wb_coeffs()` in `illuminants.h`)
- it is the default for these raws too
- late correction ("prepare data for color calibration") was already wrong on
  4-color raws with "as shot to reference" in 5.6; the checkbox lets every
  mode reach it

Options in the code notes: hide the illuminant for 4-color raws
(recommended there), support 4 channels, or document the limitation.

## Manual changes, if documented

- [x] No change (decided 2026-12-25). Was: `module-reference/processing-modules/color-calibration.md:108`, at the
  new illuminant (issue 01): one sentence that on 4-color raws it ignores the
  4th channel, and to use another illuminant there. Skip if the code changes
  first.
