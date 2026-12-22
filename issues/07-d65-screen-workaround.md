# 07 D65-screen workaround ("caveats")

## What changed

The workaround in color calibration's "caveats" (cameras whose standard
matrix gives wrong neutrals: measure white balance coefficients on a
D65-calibrated screen, save them as an auto-applied white balance preset)
still works, but the steps as written now give a preset that **silently does
nothing** to the colors:

- new scene-referred edits start with "prepare data for color calibration"
  ticked, and picking doesn't change it (`temperature.c:1270-1277`: only
  leaving "camera reference" sets it)
- the saved preset stores the ticked checkbox; with it ticked, input color
  profile replaces the measured coefficients with the camera reference
  ones, which are what the workaround is meant to replace

In the workaround, white balance's coefficients don't balance the image:
they replace the camera's wrong reference multipliers. The white balance is
then set in color calibration, with any illuminant except "from the white
balance module" (thread #1, #4, #6).

Note: thread #1 says that turning color calibration off "disables (and
hides)" the checkbox. The code doesn't do that: the checkbox is only hidden
in "camera reference", and nothing unticks it (`temperature.c:1283-1284`).
Don't copy that step into the manual.

### Steps for the manual

1. (unchanged) display a white surface on the D65-calibrated screen
2. (unchanged) take a blurry photo of it
3. open it; if white balance's controls are locked, turn color calibration
   off (this unlocks them, issue 03). Pick the white balance on the center of
   the image
4. **untick "prepare data for color calibration"**
5. save a white balance preset and auto-apply it to color raws from that
   camera. Loading the preset works even while the controls are locked
6. in edits using the preset, color calibration must use an illuminant other
   than "from the white balance module". "as shot in camera" gives the result
   the workaround gave before

What the user then sees:
- new edits start on "from the white balance module", so until another
  illuminant is selected both modules show "not prepared..." (issue 06).
  That state renders like "as shot in camera"
- with another illuminant, "white balance applied twice" and "white balance
  module error" appear; their tooltips say to ignore them for measured
  coefficients
- white balance's sliders are locked with any illuminant other than "from
  the white balance module"; this is expected, the coefficients must stay
  fixed
- presets saved in 5.6 or earlier keep working: they load with the checkbox
  unticked

### Not verified: an auto-applied color calibration preset

To avoid the "not prepared" warnings on every new edit, the user could also
save a color calibration preset with "as shot in camera" and auto-apply it
for the same camera; a user's auto-applied preset for a module replaces the
built-in one when it matches the image (`presets.c:1879-1893`, in
`dt_presets_stage_auto_apply()`; source reading only). Thread #4 and #179
recommend the same. **Test this in darktable before documenting it.**

## Manual changes

`module-reference/processing-modules/color-calibration.md`, "caveats"
(:473-484, line numbers checked 2026-12-22; the steps are `:481-484`):
- [x] steps 3-4: add the unlock, the untick, and the color calibration
  illuminant as above. Done on 2026-12-22: now 8 steps (turn color
  calibration off, untick, pick, save the white balance preset, then an
  auto-applied color calibration preset with "as shot in camera"), followed
  by: don't modify white balance, correct casts in color calibration.
- [x] add what the user sees (warnings, locked sliders). Done on 2026-12-22:
  "will trigger some warnings, which you can safely ignore" (links to "CAT
  warnings"); the preset paragraph says the color calibration preset locks
  white balance.
- [x] add that existing presets keep working. Done on 2026-12-22: converted
  automatically; a color calibration preset is still recommended (the
  default illuminant gives the same result but doesn't lock white
  balance).
- [x] Optional: the color calibration preset, once tested. Documented on
  2026-12-22 as step 8. Source reading agrees (a matching user auto-preset
  replaces the built-in one, `presets.c:1859-1895`; "as shot in camera" is
  computed per image, `channelmixerrgb.c:2360-2373`); a test in darktable
  is not recorded here.

`module-reference/processing-modules/white-balance.md`:
- [x] the "prepare data for color calibration" entry (issue 02) should name
  this workaround as the case for unticking. Done on 2026-12-22: a note
  that the checkbox must stay unticked with the workaround, linked to
  "caveats". The same day the page got a "warning messages" section
  pointing to color calibration's "CAT warnings", and "usage warning" was
  renamed "a note on rgb coefficients" (no page linked to its anchor).

## Status (2026-12-22)

Done on 2026-12-22. The code paths above were re-checked the same day.

## Questions users asked (thread)

- #3-#7: a user with per-camera screen presets and an auto-applied "as shot
  in camera" color calibration preset asked which combination is right.
  (Keep both; locked white balance is expected.)
- #20-#21, #24-#25: the workaround is why the checkbox can be unticked.
- #44-#49: "why not fix the profiles instead?"; out of scope for the manual.
- #176-#177: a smartphone with a broken camera reference; the same
  workaround applies.
- #179: for cameras that need the workaround: a white balance preset with
  the measured multipliers, as before, plus an "as shot in camera" color
  calibration preset ("this is new").
