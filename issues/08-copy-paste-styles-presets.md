# 08 Copy/paste, styles and presets of white balance

Rewritten on 2026-12-13: PR #23298 (issue 11) was merged on 2026-12-02, so
plain paste now includes white balance in some cases. This file holds the
manual changes for both PRs.

## What changed

### "as shot" and "camera reference" transfer the intent (PR #23089, merged)

When white balance in "as shot" or "camera reference" is pasted, or applied
through a style or preset, the target uses **its own** as-shot or reference
multipliers, not the source's (`RELEASE_NOTES.md:700-710` in darktable).
This also changes existing edits that received such a white balance from
another image: a series pasted from an "as shot" image in 5.6 now uses each
image's own as-shot multipliers. To give several images the same
multipliers, switch the source to "user modified" first, then copy
(thread #113).

All other modes ("user modified", "from image area", camera presets such as
"daylight") paste their multipliers. Multipliers are camera-specific, so
they are only meaningful between images from the same camera model; the
white balance page's "usage warning" (`:136`) already says this for
temperature/tint. A camera preset pasted to another camera does not become
that camera's preset (thread #115-#118, #155).

Thread #68-#71: users expected styles with "as shot" to follow each image;
that is now the case.

### Plain copy/paste includes white balance within one camera model (PR #23298, merged)

`Ctrl+c` / `Ctrl+v` now include white balance when source and target are:
- raw files from the same camera model, or
- both non-raw images (JPEG, TIFF...)

Between different camera models, or between a raw and a non-raw image, white
balance is skipped, as before (`IOP_FLAGS_INPUT_SPECIFIC_COPY`,
`temperature.c:292`; `_input_specific_copy_allowed()`, `history.c:787-822`;
release note `RELEASE_NOTES.md:305-308`). Raws without maker and model in
their metadata never match each other. Color calibration is always included.

Why it matters: with "from the white balance module", a pasted color
calibration follows the **target's** white balance. Between cameras, plain
paste therefore carries color calibration but not the white balance, and
each target keeps its own white balance (thread #112-#114, #127, #153-#154).

### Selective paste and `Ctrl+x`

- **Selective paste is unchanged.** After a plain `Ctrl+c`, `Ctrl+Shift+v`
  opens the dialog with every module ticked, white balance included, and
  pastes the ticked items without the camera check (`_gui_is_set()`,
  `hist_dialog.c:149-154`; the selected-items branch in `history.c:878-925`
  applies no skip filter). So `Ctrl+Shift+c` is not needed, although
  `copy-paste.md:24` says so. Checked in the source, not run.
- **`Ctrl+x`** (darkroom, "sync the last change to all selected images")
  passes the last history item as a selected item
  (`_darkroom_do_synchronize_selection_callback()`, `darkroom.c:2692-2737`),
  so it syncs white balance to every selected image, whatever its camera
  model. Checked in the source, not run. This settles the open question of
  the first version of this file.

## Manual changes

`module-reference/utility-modules/shared/copy-paste.md`:
- [x] **:14-24**: take white balance out of the excluded list (`:21`); add that
  copy and paste include it between raw files of the same camera model and
  between non-raw images, and skip it otherwise. Say why the rule exists
  (multipliers are camera-specific) and why it matters with "from the white
  balance module" (color calibration is pasted, and follows the target's
  white balance). Correct `:24`: `Ctrl+Shift+v` after a plain `Ctrl+c` is
  enough to include an excluded module.
  Done on 2026-12-21: white balance is out of the list, and a new entry
  after `Ctrl+x`, "copying, pasting and syncing white balance", covers the
  rule, color calibration's "from the white balance module" option, and the
  color space caveat for non-raw images. `:23` (was `:24`) now says
  "_selective copy_ or _selective paste_", and a paragraph under selective
  paste explains how plain and selective copy/paste combine (2026-12-21).
- [x] the intent rule for "as shot" / "camera reference", and "user modified"
  for identical multipliers. Done on 2026-12-21: in the new entry's first
  paragraph, and the series paragraph.
- [x] Optional, **:51-55, `Ctrl+x`**: one sentence: it also syncs white balance
  to images from other cameras, where the multipliers don't fit. Done on
  2026-12-21, in the new entry: syncing transfers white balance between
  camera models when it was the last change.

`module-reference/processing-modules/white-balance.md`:
- [x] **:134-136, "usage warning"**: add the intent rule, and that the other
  modes carry multipliers, valid only within one camera model. Cover styles
  and presets as well as copy/paste; plain paste now follows the same rule.
  Done on 2026-12-22: the first paragraph covers user-modified settings and
  camera presets (copied as multipliers; on another camera model the module
  shows the matching preset or "user modified"); a new last paragraph says
  "as shot" and "camera reference" are safe between raws of any camera,
  coefficients between non-raw images with the same color space, and links
  to the copy-paste section.

No change needed: `lighttable/overview.md:27-31` (lists the shortcuts, links
to copy-paste.md) and `module-reference/utility-modules/lighttable/history-stack.md`
(brief descriptions, links to copy-paste.md).

## Status (2026-12-22)

Note: on 2026-12-22 white balance's "usage warning" was renamed "a note on
rgb coefficients" (issue 07); this file still uses the old name.

Done: `copy-paste.md` (2026-12-21) and white balance's "usage warning"
(2026-12-22).

## Questions users asked (thread)

- #27-#29, #33, #36: "Ctrl+c / Ctrl+v gives warnings / doesn't copy white
  balance."
- #68-#71: styles store the temperature, not "as shot" (fixed by #23089).
- #112-#121: series workflow; camera presets not transferred as presets.
- #153-#154: white balance missing from the default copy was a reason to set
  the white balance in color calibration; others used selective copy.
- #155-#158: between two camera models, the multipliers are copied, so the
  temperature shown differs; camera presets must be applied per model.
  Workaround from the user: type the same temperature/tint per model.
- #183-#185: pick in white balance and copy/paste white balance, as long as
  the images come from the same camera (#185).
