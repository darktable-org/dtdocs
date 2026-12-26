# 17 PR review: copy and paste page

Source: anoderay's review of dtdocs PR #1346, comments of 2026-12-22. Line
numbers: 2026-12-26.

Page: `../content/module-reference/utility-modules/shared/copy-paste.md`.

## Manual changes

- [ ] **:62-75, a long, technical block of text**
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5022889508)):
  split it into paragraphs (each needs `: ` at the start), and replace the
  list of _color calibration_'s settings with a simple statement. Suggested
  paragraphs: the two modules; _color calibration_; _white balance_ and its
  coefficients; the "as shot" and "camera reference" modes.

  The proposed "color calibration is safe to be copied and pasted between
  photos of different cameras" needs two limits:
  - with _from the white balance module_, the white balance itself is set in
    _white balance_, so copying only _color calibration_ doesn't transfer it:
    the target's own _white balance_ settings are used
    (`channelmixerrgb.c:2375-2379`)
  - settings made with a color checker correct the profile of one camera
    (`color-calibration.md:47`), so they don't suit another. The current text
    ("can always be copied and pasted") has the same problem

  Suggested: "_color calibration_ can be copied and pasted between images,
  even if they were taken with different cameras. The exception is settings
  created using a [color checker](../../processing-modules/color-calibration.md#extracting-settings-using-a-color-checker),
  which are specific to the camera. Note that if the illuminant is
  _from the white balance module_, _color calibration_ will follow the
  _white balance_ settings of the target image."
- [ ] **:62, "via two modules in darktable:"** -> "via two modules working in
  tandem:"
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5022836697)).
- [ ] **:78-79, "The rules for needing _selective_ mode or not are:"**:
  remove
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5022939226)).
- [ ] **:83, selective copy and paste** -> "In all other cases, e.g.
  transferring the _white balance_ module between different camera models,
  _selective_ copy and paste can be used."
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5022970438)).
- [ ] **:84, syncing**
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5022978851)).
  The comment only shows "Syncing (`strg+x`) [...]" in a code block. It
  probably asks for the shortcut and a separate item. The key is `Ctrl` in
  the manual ("Strg" is the German name). Suggested: a list item of its own,
  "Syncing (`Ctrl+x`) in the darkroom also transfers _white balance_, if it
  was the last step in the history." The sentence after it ("For consistency,
  plain copy and paste always skip ...") belongs to the first item, on plain
  copy and paste.
- [ ] **:50, "Combining selective and plain operations"**: make it a note
  that starts with "Selective and plain operations can be combined."
  ([comment](https://github.com/darktable-org/dtdocs/pull/1346#discussion_r5022806225)).
  Recommended: `: **Note**: ...`, as on the white balance page. The proposed
  form, between `---` lines, also exists in the manual
  (`mem-performance.md:129-131`), but it ends the definition list, so the
  note would no longer belong to _selective paste_.
