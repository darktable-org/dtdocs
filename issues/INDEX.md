# User manual to-do: white balance and color calibration (darktable 5.8)

Work list for documenting the changes from PR #20304 (color calibration for
any white balance) and its follow-ups (#23089, #23237, #23298 and others).
Each issue file covers one user-visible change and lists every manual page it
touches. Tick an item here when its manual text is written. Inside the issue
files, each change to make has its own checkbox (`- [ ]`), in "Manual
changes" and in the review lists of "Status"; tick it in place when done.

Sources:
- the issue notes in the darktable checkout
  (`dt-colorcalibration-also-for-manual-wb/issues/`)
- the darktable source at master `dad43d1ae5` (2026-12-12)
- the user discussion on discuss.pixls.us,
  [color calibration for any white balance (PR merged)](https://discuss.pixls.us/t/color-calibration-for-any-white-balance-pr-merged/61958),
  posts 1-185, last read on 2026-12-13 (text copy:
  `/tmp/pixls-61958/thread-2026-12-13.txt`). Posts are cited as "thread #N";
  append `/N` to the thread URL to open one. The issue files were written from
  posts 1-134; posts 135-185 were added on 2026-12-13. The thread began with
  PR #20304 alone: the copy/paste changes came later (from post 68 on).

Line numbers refer to dtdocs `f15188ea` (branch
`color-calibration-also-for-manual-wb`, rebased onto origin/master `19710e9e`)
and darktable `dad43d1ae5`, unless an issue file says otherwise. Notes about
`315a096b` give its line numbers; it added 8 lines near the top of
`color-calibration.md`, so that page's later lines moved down by 8.

## State on 2026-12-13

Written in dtdocs commits `e41c3d70`, `4ab7e6cf`, `60ddaef1` and `f15188ea`:
- color calibration: the new default and illuminant (01), the mixed-light
  setup (05), the CAT tab workflow, the picker and the CCT readout
- the new page `overview/workflow/setting-white-balance.md` (13), first version
- white balance: the note at the top (04), "as shot to reference" removed, and
  an unfinished draft of the "prepare data for color calibration" entry (02)

Then in `315a096b`:
- white balance: the "prepare data for color calibration" entry finished
  (02), the dropdown renamed "settings" as in darktable
- the workflow page renamed to `setting-white-balance.md` (`id:
  setting-white-balance`); notes at the top of the white balance and color
  calibration pages link to it (04, 13)

Then in `64bf6645`, `19fbd602`, `2d3add32` and `e5bfe6c2`:
- color calibration: links to the checkbox (02), the adaptation option
  renamed _none (bypass)_ as in darktable
- the workflow page: new section "notes on interactions" with "set the
  illuminant once" (03) and "when _prepare data for color calibration_ is
  unchecked" (13); the module pages link there instead of repeating them
- white balance: the "prepare data for color calibration" entry split into
  paragraphs, its display-referred wording revised (02)

The branch is rebased repeatedly, so the branch commit hashes cited above
and in the issue files no longer exist on it: read them as labels for the
work of that day, and their line numbers as approximate. New notes give a
date instead. Hashes on dtdocs master and darktable master stay valid.

Then on 2026-12-19:
- `process.md`: "white balance and color calibration" recommends setting
  the white balance in white balance and links to the workflow page; the
  old note on correcting the camera's white balance in color calibration
  is gone; "corrections > color calibration" is rewritten (04, 13)
- the workflow page: "white balance for the impatient" reworded (13)

A Hugo 0.170.1 build of `315a096b` (the version `flake.lock` pins) has no
broken links in the English pages, `#section` links included.

Each issue file has a "Status (2026-12-13)" section: what is left, and a
review of the text written so far.

Since the list was written, issues 10 (mired step) and 11 (plain paste
includes white balance) were merged into darktable; both are now under
"Shipped in master". Issue 11's manual changes are listed in issue 08.

## New page: the overview the module pages link to

- [ ] [13 New page "setting white balance" in the workflow section](13-white-balance-workflow-page.md)
  `overview/workflow/setting-white-balance.md`: first version written (`60ddaef1`);
  both module pages link to it (`315a096b`). New section "notes on
  interactions" (the lock, the unticked checkbox). `process.md` links to it
  (2026-12-19). Missing: setting the white balance in color
  calibration instead, the "other cases" section, and a link from
  `input-color-profile.md`.

## Shipped in master: must be documented

- [x] [01 New illuminant "from the white balance module", and the new default](01-from-wb-illuminant-and-new-default.md)
  written; the outdated preference name (`color-calibration.md:47`) is fixed
  after `315a096b`. Three optional points left.
- [x] [02 "prepare data for color calibration" replaces "as shot to reference"](02-prepare-data-checkbox-replaces-as-shot-to-reference.md)
  written (`315a096b`); linked from `color-calibration.md:69` and `:116`.
  The entry links to the workflow page's unchecked-checkbox subsection
  (`2d3add32`), and is split into paragraphs (`e5bfe6c2`). One optional
  point left; the link from "CAT warnings" waits for issue 06.
- [ ] [03 white balance controls are locked unless color calibration follows white balance](03-white-balance-controls-lock.md)
  explanation moved to the workflow page's "set the illuminant once"
  section (rule, reason, how to unlock); white balance keeps a short note
  (rule, reason, label), color calibration one sentence and a link
  (`2d3add32`). Missing on the white balance page: what stays available.
- [ ] [04 Where to set the white balance now (workflow guidance)](04-where-to-set-white-balance.md)
  the white balance note is rewritten and the module pages link to the
  workflow page; `process.md` is updated (2026-12-19). White
  balance `:30`, color calibration `:31` and `:45`, preferences > processing
  and batch editing still describe the old workflow.
- [x] [05 Mixed lighting with masked color calibration instances](05-mixed-lighting-masked-instances.md)
  written (`color-calibration.md:57`, the workflow page). An optional
  pre-existing inaccuracy is left.
- [ ] [06 CAT warnings](06-cat-warnings.md)
  color calibration page, "CAT warnings". Not started.
- [ ] [07 D65-screen workaround ("caveats")](07-d65-screen-workaround.md)
  color calibration page, "caveats". Not started; the color calibration
  preset step is still untested.
- [ ] [08 Copy/paste, styles and presets of white balance](08-copy-paste-styles-presets.md)
  rewritten on 2026-12-13 for PR #23298: plain paste now includes white
  balance between raws of one camera model and between non-raw images.
- [ ] [10 Temperature sliders step in mired](10-conditional-temperature-mired-step.md)
  merged (PR #23237). One sentence per module, if at all.
- [ ] [11 Plain paste includes white balance between images of the same camera](11-conditional-plain-paste-same-camera.md)
  merged (PR #23298). The manual changes are in issue 08.

## Recommended: better explanation, asked for in the thread

- [ ] [09 Limits of temperature/tint](09-temperature-tint-limits.md)
  white balance page, "usage warning": the displayed temperature can be
  meaningless far from daylight; when to use color calibration instead.

## Needs a decision first

- [ ] [12 4-color raws: "from the white balance module" ignores the 4th multiplier](12-four-color-raws-limitation.md)
  document the limitation, or wait for a code change. Low priority. Unchanged
  in master `dad43d1ae5`.

## Considered, no manual change needed

- Bug fixes with release-note entries only: late correction applied with
  white balance switched off; "as shot to reference" params pasted from
  another image; raw denoise on X-Trans depending on the checkbox; #23133
  (pre-4.8 edits, camera preset matches); #22679/#22680; "user modified"
  starting at 1901 K (#23285, fixed in `0180286036`).
- "introspection error" messages at extreme slider values (thread #38-#41):
  predate the change, not specific to these modules.
- Sigma Quattro linear DNG cast (thread #128-#133): a camera-specific bug,
  darktable #16586. Unticking the checkbox works around it, but a workaround
  for one bug is not manual material.
- Brightness difference between "as shot" without color calibration and the
  modern workflow (thread #55-#57): predates the change.
- Quick access panel showing white balance by default (thread #27): a
  feature request, not documentation.
- An existing edit whose color calibration history row has empty params
  (only from an auto-init style applied in the lighttable) gets the new
  default when first opened: accepted as rare; release notes at most.
- A shortcut to white balance's picker flashes and does nothing while white
  balance is locked (thread #160-#164): a bug, darktable #23336 (open).
- Hiding color calibration from the module list (thread #144-#145): module
  groups do that, and the manual already documents them.
- A custom input matrix compared with the D65-screen workaround (thread
  #181-#182): out of scope.
- Color calibration's monochrome presets switch the illuminant to "same as
  pipeline (D50)" (thread #155, point 4): by design, a separate step after
  the white balance (thread #157).
