# 02 "prepare data for color calibration" replaces "as shot to reference"

## What changed

The white balance mode **"as shot to reference" is gone**. white balance has
a new checkbox, **"prepare data for color calibration"**
(`temperature.c:73`). "as shot" with the checkbox ticked is exactly what "as
shot to reference" was; old edits in "as shot to reference" are converted to
that when loaded. The checkbox is the "to reference" part, now available for
every mode except "camera reference" (thread #1, #4, #94).

### What the checkbox means, in plain words

The white balance module's multipliers serve two purposes:

1. They balance the raw data for the modules that come before input color
   profile: demosaic, highlight reconstruction, raw chromatic aberrations,
   denoise (profiled). These work best on data where neutral colors are
   neutral (thread #1, #67).
2. They set the starting point of the colors after input color profile.

The chromatic adaptation in color calibration expects data balanced for the
camera's reference (D65) white. With the checkbox ticked, input color
profile replaces white balance's multipliers with the camera reference
ones, so color calibration gets the data it expects, whatever white balance
was set to. White balance's setting still benefits the early modules, and
color calibration does the final adaptation (with "from the white balance
module", using white balance's setting as the illuminant).

Rule of thumb for the text: **keep it ticked whenever color calibration does
chromatic adaptation.** Untick it only for the D65-screen workaround (issue
07), or when color calibration does no chromatic adaptation.

The checkbox's tooltip (`temperature.c:2294-2296`, unchanged) was criticized as too
technical (thread #38, #46). The manual should give the explanation the
tooltip lacks; the tooltip may change before string freeze.

### Where it is shown

In every mode except "camera reference", where it would convert reference to
reference and has no effect (`temperature.c:1283-1284`, thread #1). Turning
color calibration off neither hides nor changes it.

### When it is ticked automatically

- **new scene-referred edits of color raws**: ticked by default. Non-raw
  images: unticked
- **display-referred workflow**: ticked by default when color calibration
  does chromatic adaptation; also when white balance is reset in that state
  (5.6's reset gave plain "as shot"). Checked in the GUI
- **leaving "camera reference"** for "as shot" or a camera preset: set to
  whether color calibration does chromatic adaptation
  (`temperature.c:1274-1277`). Leaving it for "user modified" or "from image
  area" keeps the previous state
- color calibration never changes it otherwise

## Manual changes

Line numbers at `315a096b`.

`module-reference/processing-modules/white-balance.md`:
- [x] "as shot to reference (default)": deleted (`f15188ea`). The note for users
  who know it is at `:74`: "as shot" with the checkbox ticked is the
  equivalent.
- [x] **new entry "prepare data for color calibration"** (`:71-72`, `315a096b`): which
  settings it combines with (all except "camera reference"), the rule of
  thumb (ticked when color calibration does chromatic adaptation), the
  defaults (ticked in the scene-referred workflows, unticked in
  "display-referred (legacy)" and "none"), and a link to the workflow page's
  "input color profile" section for what it does.
- [x] **button bar sentence**: back under "settings" (`:69`, `315a096b`).
- [x] Optional (done on 2026-12-26, without the checkbox part): say that "as shot" (`:61`) is the default mode, with
  the checkbox ticked in scene-referred edits of raws. `:34` already says the
  defaults come from the camera's white balance.

`module-reference/processing-modules/color-calibration.md`:
- [x] link the checkbox name to
  `white-balance.md#prepare-data-for-color-calibration` where "from the white
  balance module" is described (`:69`, `:116`; issue 01) and in "CAT
  warnings" (issue 06). Done at `:69` and `:116`. "CAT warnings" linked on
  2026-12-22 (issue 06), in its first two warning bullets.

## Status (2026-12-13, `315a096b`)

Ticked: the entry is written, and every point of the review of `f15188ea`
is resolved (broken markup, the button-bar sentence, the camera presets,
the repetition, the "camera reference" advice, the spelling). The entry no
longer explains the mechanism itself; it links to the workflow page
(issue 13), which does.

Checked against darktable `dad43d1ae5`:
- ticked by default for new edits of color raws in the scene-referred
  workflows (`temperature.c:1726-1731`); unticked in "display-referred
  (legacy)" and "none" (`dt_is_scene_referred()`, `utility.c:1277-1283`).
  Exception, not worth a sentence: also ticked there when the image's
  history already has color calibration switched on
  (`temperature.c:1636-1647`)
- hidden in "camera reference" (`temperature.c:1281-1284`)
- with the checkbox ticked and no color calibration, input color profile
  still replaces the multipliers (`format.h:104-107`, `colorin.c:1565`), so
  the image ends up at camera reference: "should be turned off" in
  display-referred and "none" is right
- the 5.6 mode converts to "as shot" with the checkbox ticked
  (`temperature.c:198-206`)

Rendered with Hugo 0.170.1: the entry is a proper definition list entry
(`id="prepare-data-for-color-calibration"`), and its three links resolve,
the `#auto-apply-pixel-workflow-defaults` and `#the-role-of-input-color-profile`
anchors included.

Changed after `315a096b`:
- `2d3add32`: the entry links to the workflow page's new subsection "when
  _prepare data for color calibration_ is unchecked" (issue 13), which now
  holds what `color-calibration.md:69` said about the unticked checkbox.
- `e5bfe6c2`: the entry is split into four paragraphs, each
  starting with `: ` (checked when color calibration adapts, with the link;
  display-referred and "none"; technical background; the "as shot to
  reference" note). The display-referred paragraph now says the checkbox
  "only makes sense if _color calibration_ does chromatic adaptation", which
  by default it doesn't there. Rendered and link-checked: one definition,
  no broken links.

Users read the checkbox as passing white balance's settings to color
calibration (thread #165, #168, #170, #174). The module page no longer says
anything that suggests it; the workflow page should rule it out (issue 13).

## Questions users asked (thread)

- #8: "I never understood as shot / as shot to reference / camera reference
  and their relation to color calibration."
- #18-#19: why a checkbox and not more modes? (It would need a "to reference"
  twin for every mode and camera preset.)
- #20-#21, #26: why not always "to reference"? (The D65-screen workaround and
  backward compatibility need the unticked state.)
- #38, #44, #46: "what is being prepared, and what happens if I don't
  prepare?"; the tooltip is too technical.
- #67: "as long as prepare data is checked, you can use whatever mode you want
  in color calibration."
