# 06 CAT warnings

## What changed

The warnings that color calibration sets on itself and on white balance
(`_set_trouble_messages()`, `channelmixerrgb.c:2178-2338`):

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
(:148-162, line numbers checked 2026-12-22):
- [x] **:152**: rewrite the condition (item 2) and the remedies (tick "prepare
  data for color calibration" first). Keep "can be ignored" only for the
  D65-screen workaround. Done on 2026-12-22: condition "not set to provide
  data scaled with the camera reference (D65) coefficients"; remedies:
  tick the checkbox (linked), camera reference, or disable chromatic
  adaptation; "can be ignored" links to "caveats". For the new item 1
  bullet: with "from the white balance module", the "not prepared" pair
  appears instead of this one (`channelmixerrgb.c:2203-2231` is checked
  first).
- [x] add item 1 and item 3. Done on 2026-12-22: each warning is now a
  bullet titled with its messages (color calibration's first); item 1
  falls back to the as-shot illuminant, fix: tick the checkbox, or with the
  D65-screen workaround choose another illuminant; item 3 only on raws,
  fix: enable white balance (turning chromatic adaptation off is not
  offered, although the tooltips still suggest it: tracked in darktable
  issue #23586). The intro says every message has a tooltip and links to
  the workflow page. The first bullet now says how to disable chromatic
  adaptation (module off, or _none (bypass)_).
- [x] where the section names "prepare data for color calibration", link it to
  `./white-balance.md#prepare-data-for-color-calibration` (issue 02). Done
  in the first two bullets on 2026-12-22; item 3's bullet doesn't name the
  checkbox.
- [x] **:158** (now after the warning bullets): "can be disabled by either
  setting the _adaptation_ to _none (bypass)_ or setting the _illuminant_
  to _same as pipeline (D50)_". With the illuminants "as shot in camera"
  and "from the white balance module" (the default since 5.8), the
  _adaptation_ menu is greyed out (`channelmixerrgb.c:4545`; CAT16 is used,
  `:3460-3461`), so _none (bypass)_ can only be chosen after selecting
  another illuminant. Already so for "as shot in camera" in 5.6. On
  2026-12-22 a note under _adaptation_ ("CAT tab controls") explains this,
  and the sentence links to `#adaptation` and `#illuminant`. The
  2026-12-13 version of this file had "still correct".

`module-reference/processing-modules/white-balance.md`:
- [x] Optional: mention the warnings, as they appear there too. Done on
  2026-12-22: a "warning messages" section linking to "CAT warnings".

## Status (2026-12-22)

Done on 2026-12-22: all four warnings documented, the checkbox linked, the
greyed-out _adaptation_ menu explained (note under _adaptation_ in "CAT tab
controls"). The optional mention on the white balance page was added the same day. Code
items found on the way (tooltips) are in darktable issue #23586.

## Questions users asked (thread)

- #11, #52: users struggle with the "applied twice" warning.
- #1: the new warning reminds users who forget the checkbox.
- #131, #134: two red warnings with the checkbox unticked (Sigma
  workaround); warnings can be turned off in preferences (`:152` already
  says so).
