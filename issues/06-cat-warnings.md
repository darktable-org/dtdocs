# 06 CAT warnings

## What changed

The warnings that color calibration sets on itself and on white balance
(`channelmixerrgb.c:2193-2337`):

1. **New pair: "not prepared for color calibration's illuminant"** (white
   balance) and **"white balance is not prepared for this illuminant"** (color
   calibration). Shown when color calibration uses "from the white balance
   module" while white balance's "prepare data for color calibration" is
   unticked. In that state the illuminant gives the same result as "as shot
   in camera". Fix: tick the checkbox; or, for the D65-screen workaround,
   select another illuminant (issue 07). Not shown in "camera reference".
2. **"white balance applied twice" / "white balance module error"**: now
   shown only when color calibration adapts, white balance is enabled, the
   checkbox is unticked, and white balance is not "camera reference". The
   manual says they appear whenever white balance isn't "camera reference".
   The tooltips now say: tick the checkbox, set camera reference, or turn
   chromatic adaptation off; ignore if the coefficients were measured on a
   D65 screen.
3. **"white balance missing"** (both modules): white balance is switched off
   on an image that needs it, while color calibration adapts. Exists in
   5.6.2 too, but the manual doesn't list it.
4. **"double CAT applied"**: unchanged.

## Manual changes

`module-reference/processing-modules/color-calibration.md`, "CAT warnings"
(:138-152):
- [ ] **:142**: rewrite the condition (item 2) and the remedies (tick "prepare
  data for color calibration" first). Keep "can be ignored" only for the
  D65-screen workaround.
- [ ] add item 1 and item 3.
- [ ] where the section names "prepare data for color calibration", link it to
  `./white-balance.md#prepare-data-for-color-calibration` (issue 02).
- **:148**: still correct, no change.

`module-reference/processing-modules/white-balance.md`:
- [ ] Optional: mention the warnings, as they appear there too.

## Status (2026-12-13)

Not started. The conditions and texts are unchanged in `dad43d1ae5`. What
the unticked checkbox does is now explained on the workflow page
(`setting-white-balance.md`, "when _prepare data for color calibration_ is
unchecked", 2026-12-13); the CAT tab text links there. Warning 1 can link
there instead of repeating it.

## Questions users asked (thread)

- #11, #52: users struggle with the "applied twice" warning.
- #1: the new warning reminds users who forget the checkbox.
- #131, #134: two red warnings with the checkbox unticked (Sigma
  workaround); warnings can be turned off in preferences (`:152` already
  says so).
