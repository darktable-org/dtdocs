# 16 PR review: white balance page

Source: anoderay's review of dtdocs PR #1346, comments of 2026-12-22. Line
numbers: 2026-12-26.

Page: `../content/module-reference/processing-modules/white-balance.md`.

## Manual changes

- [ ] **:40, note on color calibration**: shorter text
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5022518299)).
  The proposal needs some corrections:
  - "new photos": _color calibration_ is applied automatically only to color
    raw images (`channelmixerrgb.c:406-427`, preset limited to `FOR_MATRIX`)
  - "method to white balancing" -> "method of white balancing"
  - the opening bracket of the preferences link is missing
  - its last sentence links to "setting white balance", as the note at `:28`
    already does. Leave the sentence out, or merge the two notes

  Suggested: "**Note**: The [_color calibration_](./color-calibration.md)
  module provides a more accurate method of white balancing. It is applied
  automatically to new color raw images if a _scene-referred_ workflow is
  selected in [preferences > processing > auto-apply pixel workflow
  defaults](../../preferences-settings/processing.md#auto-apply-pixel-workflow-defaults).
  The _white balance_ module is still required by some early modules in the
  pipeline. It can also drive the computations performed by
  _color calibration_, so you can control white balance in a single place."
- [ ] **:50-51, "should normally be controlled in one place, either in ..."**
  -> "should normally only be set in one of the two modules: either in
  _white balance_ or in _color calibration_"
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5022539017)).
  The workflow page has the same sentence (`setting-white-balance.md:108-109`):
  change both.
- [ ] **:103, long link label**: shorten to "setting white balance"
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5022612067));
  the link target stays. For consistency, also `:112` ("setting white balance
  > the role of input color profile").
- [x] **"by default" in "which, by default, is not the case in the
  _display-referred (legacy)_ and _none_ workflows"**: remove
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5022622303)).
  The sentence was rewritten since the review and no longer has it (`:107`).
- [ ] **:109, "remains unchecked by default in those cases"**: remove
  "by default"
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5022627759)).
- [ ] **:176, first two sentences of "a note on rgb coefficients"**: start
  from the sliders, which users know
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5022688687)).
  Use the proposed sentence. It is also more accurate than "the only
  parameters that are used internally": the selected mode and the checkbox
  are used too (`temperature.c:66-74`, `:562-573`).
- [ ] **:178, "an image made with one camera to an image made with
  another"** -> "taken with", twice
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5022704312)).
- [ ] **:178, last sentence** ("Such presets are actually transferred as
  coefficients ..."): use the proposed text
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5022789263)):
  "When such a preset is copied, only its coefficients are carried over. If
  they match a preset of the target image's camera model, darktable shows
  that preset; otherwise, it shows _user modified_." Checked, it describes
  the result correctly (`temperature.c:1391-1447`).
