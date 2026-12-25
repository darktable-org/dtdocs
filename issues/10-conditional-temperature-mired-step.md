# 10 Temperature sliders step in mired

## Status

Merged on 2026-11-23: PR #23237 (`9bdd928b99`), release note
`RELEASE_NOTES.md:325-330` (UI/UX Improvements). Documented on
2026-12-25; nothing left.

## What it changes

Since 6a553fc8b2 (PR #21856, never released) the temperature sliders of
white balance and color calibration scrolled in fixed kelvin steps (white
balance 100 K, color calibration 50 K): too coarse at low temperatures, too
fine at high ones (thread #81-#87, #122). Now one scroll notch or key press
moves by 1 mired (1,000,000/K) in both modules (`temperature.c:2273`,
`channelmixerrgb.c:4913`, `_slider_add_step()` in `bauhaus.c`), so a step
has about the same visual effect anywhere on the scale: about 4 K at 2000 K,
25 K at 5000 K, 100 K at 10000 K. 5.6 stepped by 1 K, so every step is now
larger. Dragging and typed values are unchanged; params are unchanged.

## Manual changes

- [x] `module-reference/processing-modules/white-balance.md:44-45` and
  `color-calibration.md:110-113` (temperature): one sentence each on the
  step, if at all. Done on 2026-12-25: white balance explains the step,
  color calibration has a short version and links there.
- The manual documents no per-slider step sizes elsewhere:
  `darkroom/processing-modules/module-controls.md:38-43` only describes the
  Shift (x10) and Ctrl (/10) modifiers, which apply to the mired step too.

## Questions users asked (thread)

- #81-#84: the temperature step became coarse in the nightly; fine steps were
  possible in 5.6.2.
