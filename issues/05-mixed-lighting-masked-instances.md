# 05 Mixed lighting with masked color calibration instances

## What changed

Masked color calibration instances still handle mixed lighting. The new
illuminant allows a setup that keeps white balance's controls usable:

- set white balance (in the white balance module) for the main light
- one color calibration instance on "from the white balance module", masked
  to the area lit by the main light
- other instance(s) with their own illuminant (custom, daylight...) and the
  complementary mask, for the other light(s)

(thread #9, with a screenshot.) Because one instance uses "from the white
balance module", white balance stays unlocked (issue 03). The order of the
instances doesn't matter for the lock; it doesn't have to be the first
instance.

The main light's white balance also feeds the early modules (demosaic,
highlight reconstruction) for the whole image. That is the reason to give
white balance the main light rather than using custom illuminants
everywhere.

The 5.6 way (every instance with its own illuminant, white balance left at
its default) still works; white balance is then locked.

## Manual changes

- [x] `module-reference/processing-modules/color-calibration.md:57-59` (at
  `4bc146ff`): the paragraph on masks describes two instances with inverted
  masks. Add the "from the white balance module" variant above, and which
  instance should use it.
- [x] the new workflow page (issue 13) names mixed light as a reason to set
  the white balance in color calibration, and links here; the setup itself
  stays on the color calibration page.
- [x] Optional, a pre-existing inaccuracy at **:144** (was `:145`): the
  "double CAT applied" warning is not shown on an instance that uses a mask
  (`!g->is_blending`, `channelmixerrgb.c:2274`, also in 5.6.2), while the
  text says it is shown and can be ignored. Done on 2026-12-25: "unless it
  uses a mask", with a link to "mixed lighting".
- [x] `color-calibration.md:205-208`, same paragraph: no further change
  (user's decision, 2026-12-26). "Mixed lighting", which it links to, already
  describes the complementary masks. That darktable shows no warning for one
  instance without a mask plus one with a mask is a code issue, recorded in
  `/tmp/dt-issues/open/`.

## Status (2026-12-13)

Done in `4ab7e6cf`: `color-calibration.md:57` describes the setup (white
balance for the dominant light, one instance on "from the white balance
module" masked to its area, other instances with their own illuminants and
complementary masks), says that white balance stays unlocked, and that the
early modules get the dominant light's white balance. The workflow page
(`60ddaef1`, "finalizing white balance") has the short version and links
here. Both match the facts above.

Nothing left.

## Questions users asked (thread)

- #9: the recommended setup for mixed lighting.
- #99, #101: one masked instance, or a second instance at reduced opacity,
  as common uses.
