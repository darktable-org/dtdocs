# 15 PR review: wording of the workflow page

Source: anoderay's review of dtdocs PR #1346, comments of 2026-12-22 and
2026-12-23. Line numbers: 2026-12-26, after the hard line wraps were removed.

Page: `../content/overview/workflow/setting-white-balance.md`. GitHub marks
some of these comments as outdated, but only because lines moved: only the
ticked ones are addressed.

## Manual changes

- [ ] **:7, introduction**
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5023121901)):
  use the proposed text, with "easier then" corrected to "easier than". It
  says that two modules work in tandem, links to "technical details" for the
  reasons, and says that you usually need only one of the two. `:11` then
  repeats it ("Even though the color processing ... is spread across multiple
  modules") and can be shortened.
- [x] **:11, "you should"** -> "you can"
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5023133975)).
- [x] **:13, "Stick to the default" (was "at its defaults")**: name the default
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5023146288)).
  Suggested: "leave the illuminant of _color calibration_ at its default,
  _from the white balance module_". The recipe says "Stick to the default"
  since 2026-12-26: leave _color calibration_ at its default, no need to open
  it. The option's name is not given; that is enough for a quick recipe.
- [ ] **:21, "which does not match human vision"** -> "which does not match
  how human vision adapts to different lighting conditions"
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5023153350)).
- [ ] **:21, "_white balance_ can drive the whole process"**: start a new
  paragraph and reword
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5023166989)).
  The proposed text no longer says that this is the default; keep that.
  Suggested: "The _white balance_ module can drive the whole process: by
  default, _color calibration_ follows its settings, and performs the more
  accurate _chromatic adaptation_."
- [ ] **:35, "Even that simple processing happens in one of two ways"** ->
  "This happens in one of two ways"
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5038025924)).
- [ ] **:35, temperature/tint and the coefficients**: add 1-3 sentences on
  how they are related
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5038051468)).
  Suggested, after the first sentence: "The _temperature_ and _tint_ sliders
  describe the color of the light. From that, darktable calculates the
  coefficients that make a neutral object lit by such light gray. For raw
  images, the calculation depends on the camera's color profile, so the same
  temperature and tint result in different coefficients for different
  cameras." (Checked: `temperature.c:466-500`; non-raw images are treated as
  sRGB, `:1529-1535`.)
- [ ] **:36, "each scaled according to the white balance coefficients"** ->
  "which are scaled by the module according to the white balance coefficients"
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5038043219)).
- [ ] **:39, "Scaling RGB components this way is the method darktable used
  before version 3.4"**: remove
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5038067948)).
- [ ] **:41, "However, this solution is not ideal:"**
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5038089501)).
  Proposed: "This allows for turning grays, gray but is not ideal:".
  Suggested, easier to read: "This makes neutral objects gray, but it is not
  ideal:".
- [ ] **:61-63, "finalizing white balance"**: answer the question first, then
  explain
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5038125648)).
  Suggested, for the text after the question: "Set it in the _white balance_
  module. With its default illuminant, _from the white balance module_,
  _color calibration_ calculates the illuminant from those settings, and
  performs the final, perceptually more accurate chromatic adaptation. You
  don't have to set white balance twice and keep the two in sync, and
  _demosaic_ and the other early modules also get correctly balanced data."

Found after the hard line wraps were removed (2026-12-26):
- [x] `:41`: the space after "_camera reference_" is missing ("_camera
  reference_RGB coefficients"), so the page shows the underscores instead of
  italics
- [x] `:53`, `:58`, `:75`: a line break is left inside the paragraph
  (harmless in the output); `:11` has two spaces in "often  ignore"
