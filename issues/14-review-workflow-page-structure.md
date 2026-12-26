# 14 PR review: structure of the workflow page

Source: anoderay's review of dtdocs PR #1346, comments of 2026-12-22 and
2026-12-23. Line numbers: 2026-12-26; those in the first item are from before
the hard line wraps were removed from the page that day.

Page: `../content/overview/workflow/setting-white-balance.md`.
Do this before issue 15: it moves text that 15 rewords.

## Manual changes

- [x] **:10-14, "white balance for the impatient": make it a practical
  recipe** ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5023215373)).
  The section only says where to set the white balance, not how. The reviewer
  offers the recipe from the blog post. It fits, with these corrections:
  - "Stick to the new default": drop "new", which is only news in 5.8
  - "Weird light? Use _color calibration_": issue 09 settled another order:
    first _from image area_ or the RGB coefficients in _white balance_, then
    the _custom_ illuminant, for example if there is no neutral spot to pick.
    "Deep shade" is a wrong example: it is well within the temperature
    slider's range (1901-25000 K, `temperature.c:49-50`). "Colored LEDs", as
    at `white-balance.md:136`, is a good one
  - "Setting _color calibration_ to anything but _from the white balance
    module_ will disable the temperature/tint controls": true with a single
    instance that does chromatic adaptation. They stay enabled if another
    instance follows _white balance_, or if _color calibration_ does no
    chromatic adaptation (`develop.c:3889-3919`,
    `channelmixerrgb.c:2162-2176`). Say "usually disables", with a link to
    "set the illuminant once"
  - "Mixed light": link to `color-calibration.md#mixed-lighting` for the
    setup

  Suggested text:

  ```
  - **Keep the default.** Leave the illuminant of _color calibration_ set to _from the white balance module_, and set the white balance in the _white balance_ module.
  - **Pick a neutral area.** If there is something gray or white in the image, use _from image area_ in _white balance_ to select it. This is often all you need.
  - **Fine-tune.** Adjust _temperature_ and _tint_ until the image looks right.
  - **Strongly colored light**, such as colored LEDs: _temperature_ and _tint_ may not be sufficient. If there is no neutral area to pick, set the illuminant in _color calibration_ to [_custom_](../../module-reference/processing-modules/color-calibration.md#illuminant), and adjust _hue_ and _chroma_. This usually [disables most controls](#set-the-illuminant-once) in _white balance_.
  - **Mixed light**, such as daylight and a warm lamp in the same room: use [several masked instances](../../module-reference/processing-modules/color-calibration.md#mixed-lighting) of _color calibration_.
  ```

  Written on 2026-12-26 as "how to set white balance" (`:16-24`). For strongly
  colored light, it says to set neutrals as well as possible in
  _white balance_, then switch to _color calibration_ (user's choice, instead
  of the order above). Left to fix:
  - [x] `:23`, "Strongly colored or non-daylight sources ... fall outside what
    the temperature/tint approach can reach": incandescent light is not
    daylight, but temperature/tint handles it (black body model below 4000 K,
    `temperature.c:406-418`). Suggested: "Strongly colored light (sodium
    street lamps, colored LED lighting) can fall outside ..."
  - [x] `:23`, "Setting _color calibration_ to anything but _from white
    balance module_ will disable the temperature/tint controls": not always
    true (several instances, or no chromatic adaptation), but those details
    are too early here (user, 2026-12-26). Describe only the step just taken:
    "Note: after this change, most controls in _white balance_ are disabled,
    because white balance is now controlled in _color calibration_." This
    also removes the misspelled option name (missing "the")
  - [x] `:24`, mixed light: say that one instance keeps _from the white
    balance module_. No change (user, 2026-12-26): "mixed lighting" on the
    color calibration page, which the item links to, already says it
  - [x] `:21`, "the _white balance_ picker": add its name,
    _from image area_. No change (user, 2026-12-26): the picker has an easily
    visible icon, and two names in the GUI (the button's tooltip differs from
    the entry under _settings_)
  - [x] `:12-14` and the first item of the recipe now say the same: keep one.
    Done: the introduction is shorter, and the recipe is directly under "for
    the impatient" (now `:9-17`)

- [ ] **Whole page: two parts, practical and technical**
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5038269670)).
  "technical details" (`:29`) already starts the second part, but theory
  stands before it and "special cases" after it. Suggested:
  - "scaling camera rgb vs human vision" (`:19`): move it into "technical
    details", as its first `##` section
  - 'on "creative" white balance' (`:23`): keep it in the practical part, as
    `##` under "for the impatient"; it is advice
  - "special cases" (`:85`): make it a `##` section of "technical details"

  No page links to the anchors of these three sections, and the headings stay
  the same anyway.

- [ ] **"working in tandem" (`:51`): show how the modules interact**
  (same comment, which suggests the blog post's
  [flowchart](https://www.darktable.org/2026/12/meet-new-wb-workflow/05-new-workflow.svg),
  perhaps as ASCII in a code block). To decide:
  - **a picture with numbers, and a numbered list below it (recommended).**
    `contributing/styles-conventions.md` asks for this: no words in images,
    because they can't be translated. `the-anatomy-of-a-module.md` is an
    example. anoderay has the source of the drawing and could export a
    version with numbers. PNG is safer than SVG: the manual has no SVG images
    so far, and this SVG stores its labels as embedded HTML, which the PDF
    build may not show (not tested)
  - only the numbered list: no picture to maintain (issue 13 planned this)
  - ASCII: code blocks are translatable (they are in the `po/` files), but
    each translator would have to realign the boxes and arrows

  The flowchart agrees with the source. Don't copy its label "late
  correction (hidden)": it is an internal name. Suggested list:

  ```
  1. _white balance_ scales the RGB channels, so that neutral objects become gray.
  2. _highlight reconstruction_, _raw chromatic aberrations_ and _demosaic_ work on this balanced data.
  3. _input color profile_ replaces the coefficients of _white balance_ with the camera reference ones (if _prepare data for color calibration_ is checked), and converts the data to the working color space.
  4. _color calibration_ calculates the illuminant from the settings of _white balance_, and performs the chromatic adaptation.
  ```
