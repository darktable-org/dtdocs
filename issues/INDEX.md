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
- the darktable source at master `dad43d1ae5` (2026-12-12); master
  `d6d030cac9` (2026-12-19) has no user-visible string changes in
  `temperature.c` or `channelmixerrgb.c` since then. Issues 06, 07 and 08
  were re-checked against `d6d030cac9` on 2026-12-22, with its line numbers
- the user discussion on discuss.pixls.us,
  [color calibration for any white balance (PR merged)](https://discuss.pixls.us/t/color-calibration-for-any-white-balance-pr-merged/61958),
  posts 1-191, last read on 2026-12-26 (text copy:
  `/tmp/pixls-61958/thread-2026-12-26.txt`; #190 is missing from it). Posts are cited as "thread #N";
  append `/N` to the thread URL to open one. The issue files were written from
  posts 1-134; posts 135-185 were added on 2026-12-13, 186-191 on
  2026-12-26 (nothing new to document). The thread began with
  PR #20304 alone: the copy/paste changes came later (from post 68 on).

Line numbers in notes up to 2026-12-13 refer to dtdocs `f15188ea` and
darktable `dad43d1ae5`, unless an issue file says otherwise. Notes about
`315a096b` give its line numbers; it added 8 lines near the top of
`color-calibration.md`, so that page's later lines moved down by 8. The
dtdocs branch is rebased repeatedly, so these hashes and the other branch
hashes in the issue files no longer exist on it: read them as labels for
that day's work, and their line numbers as approximate (search for the
quoted text). Notes from 2026-12-19 on give a date and the line numbers on
that date. Hashes on dtdocs master and darktable master stay valid.

## What's next (handoff, 2026-12-26)

The user writes the manual text. The agent reviews it, suggests wording in
chat, runs the link check and keeps these issue files up to date.

**To do: anoderay's review of PR #1346** (comments of 2026-12-22 and
2026-12-23, read on 2026-12-26), in this order:
1. [14 structure of the workflow page](14-review-workflow-page-structure.md):
   a practical recipe, two parts, a diagram (to decide)
2. [15 wording of the workflow page](15-review-workflow-page-wording.md)
3. [16 white balance page](16-review-white-balance-page.md)
4. [17 copy and paste page](17-review-copy-paste-page.md)

The review is not finished: anoderay hasn't commented on the color
calibration page yet. The comment on preferences > processing is praise only.

Before the PR is merged: remove `issues/` from it, as its description
promises.

All items of issues 01-13 are done (details under "Progress"). Only optional
additions are left, the user's choice:
   - 04: pointers from highlight reconstruction and demosaic. Recommended to
     skip: both pages already mention white balance
   - input color profile: where the camera matrix comes from (shipped with
     darktable, or stored in a DNG's metadata; thread #188-#189). `:30` says
     only that it is specific to the camera model. Not a white balance topic

The forum thread was read up to #191 on 2026-12-26. Check it again before the
manual is finished.

Related code issue, not manual work: the missing "double CAT applied"
warning is tracked in darktable #23586 (added by the user on 2026-12-26);
local notes, not reproduced:
`/tmp/dt-issues/open/channelmixerrgb-double-cat-warning-ignores-unmasked-plus-masked-instances/`.
If the warning changes in darktable, revise "double CAT applied" in
`color-calibration.md`.

Settled, don't reopen: "double CAT applied" stays as reworded on 2026-12-25,
as "mixed lighting", which it links to, already describes the complementary
masks (user's decision, 2026-12-26); color calibration's first use case
(`color-calibration.md:39`) stays as it is; the workflow page's sentence on
mixed lighting (`:123`) stays too, as it links to the detailed description;
no separate section on when to use color calibration instead of white
balance (it is a paragraph in "set the illuminant once"); input color
profile's page only points to the workflow page, without the replacement of
the coefficients (13); the 4-color limitation is a bug, not something to
document (12); the planned hue and chroma controls of white balance
are not for the 5.8 manual (issue 09 lists what to revise later). Small code
problems found on the way (tooltips) are tracked in darktable issue #23586.

Also:
- after each change, build and check the links:
  `/tmp/dtdocs-linkcheck/run.sh <pages>` (Hugo 0.170.1, as `flake.lock`
  pins; without arguments it checks the white balance, color calibration
  and workflow pages). `process.md` and preferences > processing also link
  into the workflow page: check them too after changing its headings
  (`en/overview/workflow/process`, `en/preferences-settings/processing`).
  Definition entries with several paragraphs need
  `: ` on each paragraph; the link check doesn't catch a broken list, so
  look at the built HTML. Nor does it catch a link whose target contains a
  space (such as an `AGENT:` note inside the parentheses): Markdown doesn't
  render it as a link at all
- PDF: `/tmp/dtdocs-pdf-build/build-en-pdf.sh` builds the English PDF the
  way `tools/build-pdf.sh` does, but only English and into `/tmp`
  (`/tmp/dtdocs-pdf/darktable_user_manual.pdf`, about 40 s). The PDF theme
  prefixes every id with the page's id, so `#section` and definition-term
  links (`#adaptation`) work in the PDF; the per-page HTML files of that
  build are not used for the PDF and their definition-term links don't
  work, which is expected. On 2026-12-22 the links in the PDF worked in a
  PDF reader (tested by the user)

## Progress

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

Then on 2026-12-19:
- `process.md`: "white balance and color calibration" recommends setting
  the white balance in white balance and links to the workflow page; the
  old note on correcting the camera's white balance in color calibration
  is gone; "corrections > color calibration" is rewritten (04, 13)
- the workflow page: "white balance for the impatient" reworded (13)

Then on 2026-12-20:
- `preferences-settings/processing.md`: "auto-apply pixel workflow
  defaults" rewritten: no longer filmic-centered, options in the GUI's
  order, white balance's role left to the workflow page (04, 13)
- the workflow page: new section "creative" white balance (neither module
  is for tinting the image; use color balance rgb); white balance's
  "creative" sentence no longer suggests color calibration, and color
  calibration's CAT section ends with a matching paragraph (04). "For the
  impatient" gained a paragraph on the difference between the modules;
  the sections after "creative" white balance are grouped under the new
  "technical details", which the "skip the rest" advice now introduces;
  "input color profile" is renamed "the role of input color profile" (13)
- color calibration: the "This technical white balancing" paragraph
  (`:53`) no longer names camera reference as white balance's setting:
  color calibration works on data scaled with the camera reference
  coefficients by input color profile, with links to the workflow page and
  to "caveats" (04, 13)
- batch editing: the note under "profiling the series" names the
  scene-referred workflows instead of "modern chromatic adaptation" and no
  longer asks for camera reference in white balance (04)
- highlight reconstruction (`:124`) links to the scene-referred workflows
  instead of naming "modern chromatic adaptation"; `process.md:30`
  reworded; white balance's link to the workflow page uses the renamed
  section

On 2026-12-21:
- copy and paste (08): white balance is out of the list of modules that
  plain copy leaves out; a new entry, "copying, pasting and syncing white
  balance", covers when plain copy/paste includes it, selective copy/paste
  and sync, the "as shot" / "camera reference" rule, and series. `:23`
  now says "selective copy or selective paste", and a new paragraph under
  selective paste explains how plain and selective copy/paste combine.
  Build and link check of the page: no problems.

On 2026-12-22:
- white balance's "usage warning" (08): camera presets are copied as
  multipliers like user-modified settings; "as shot" and "camera
  reference" are safe between cameras, coefficients between non-raw
  images with the same color space; a link to the copy-paste section.
  Build and link check of the page: no problems.
- CAT warnings (06): each warning a bullet titled with its messages; the
  "applied twice" pair now names the checkbox first and says how to disable
  chromatic adaptation; new bullets for the "not prepared" pair and "white
  balance missing" (raws only; fix: enable white balance); the intro points
  to the tooltips and the workflow page; a note under _adaptation_ says the
  menu is greyed out with "as shot in camera" and "from the white balance
  module". Build and link check of the color calibration page: no
  problems.
- caveats (07): the D65-screen steps now untick the checkbox and add an
  auto-applied color calibration preset with "as shot in camera"; notes on
  old presets and the warnings. White balance: a note that the checkbox
  stays unticked with the workaround, a "warning messages" section, and
  "usage warning" renamed "a note on rgb coefficients". Build and link
  check of both pages: no problems.

On 2026-12-23:
- white balance: a note on extreme light after "channel coefficients", and
  "a note on rgb coefficients" extended to very low temperatures (09)
- the workflow page: new heading "scaling camera rgb vs human vision",
  'on "creative" white balance' renamed; when to set the illuminant in color
  calibration, in "set the illuminant once" (13)
- color calibration: new subsections "mixed lighting" and '"creative" white
  balance' (05, 13)
- build and link check of both pages and color calibration: no problems.

On 2026-12-25:
- white balance: what stays available while the controls are locked, in the
  note under "module controls", under _settings_ and under _prepare data for
  color calibration_ (03)
- links to the workflow page from input color profile (a pointer, without
  the replacement of the coefficients) and from color calibration's "Having
  correct neutrals helps" (13)
- the workflow page: new section "special cases" (monochrome raws, non-raw
  images, display-referred and "none" workflows) (13)
- white balance and color calibration: the temperature sliders' mired step
  (10)
- the workflow page, "set the illuminant once": "broken profile matrices"
  reworded to match "caveats"
- color calibration: "double CAT applied" is not shown on masked instances
  (05)
- build and link check of the changed pages: no problems.

On 2026-12-26:
- highlight reconstruction, '"guided laplacians" mode and filmic's highlight
  reconstruction': desaturating clipped highlights to white is no longer
  called impossible, but problematic unless white balance and color
  calibration use the same illuminant (04)
- white balance: _as shot_ is named as the default (02)
- build and link check of both pages: no problems.

On 2026-12-20 a Hugo 0.170.1 build had no broken links, `#section` links
included, in the white balance, color calibration, setting white balance,
process, preferences > processing, batch editing and highlight
reconstruction pages. On 2026-12-22 the same held for the white balance,
color calibration and copy and paste pages.

Each issue file has a "Status" section: what is left, and a review of the
text written so far. Most are dated 2026-12-13; 06, 07 and 08 were updated
on 2026-12-22, 09 on 2026-12-23, 03 on 2026-12-25, and 04 and 13 have notes from 2026-12-19
on (13 up to 2026-12-23).

Since the list was written, issues 10 (mired step) and 11 (plain paste
includes white balance) were merged into darktable; both are now under
"Shipped in master". Issue 11's manual changes are listed in issue 08.

## Review of PR #1346

- [ ] [14 Structure of the workflow page](14-review-workflow-page-structure.md)
- [ ] [15 Wording of the workflow page](15-review-workflow-page-wording.md)
- [ ] [16 White balance page](16-review-white-balance-page.md)
- [ ] [17 Copy and paste page](17-review-copy-paste-page.md)

## New page: the overview the module pages link to

- [x] [13 New page "setting white balance" in the workflow section](13-white-balance-workflow-page.md)
  `overview/workflow/setting-white-balance.md`: first version written (`60ddaef1`);
  both module pages link to it (`315a096b`). New section "notes on
  interactions" (the lock, the unticked checkbox). `process.md` links to it
  (2026-12-19), and so does preferences > processing (2026-12-20). New on
  2026-12-20: a paragraph in "for the impatient" on the difference between
  the modules, the section "creative" white balance, and the theory grouped
  under "technical details". On 2026-12-23: when to set the
  illuminant in color calibration. On 2026-12-25: a link from
  `input-color-profile.md`, and the section "special cases".

## Shipped in master: must be documented

- [x] [01 New illuminant "from the white balance module", and the new default](01-from-wb-illuminant-and-new-default.md)
  written; the outdated preference name (`color-calibration.md:47`) is
  fixed. No optional points left (the last, the greyed-out _adaptation_
  dropdown, done on 2026-12-22).
- [x] [02 "prepare data for color calibration" replaces "as shot to reference"](02-prepare-data-checkbox-replaces-as-shot-to-reference.md)
  written (`315a096b`); linked from `color-calibration.md:69` and `:116`.
  The entry links to the workflow page's unchecked-checkbox subsection
  (`2d3add32`), and is split into paragraphs (`e5bfe6c2`). "CAT warnings"
  links to it since 2026-12-22 (issue 06). Nothing left.
- [x] [03 white balance controls are locked unless color calibration follows white balance](03-white-balance-controls-lock.md)
  explanation moved to the workflow page's "set the illuminant once"
  section (rule, reason, how to unlock); white balance keeps a short note
  (rule, reason, label), color calibration one sentence and a link
  (`2d3add32`). What stays available is on the white balance page since
  2026-12-25.
- [x] [04 Where to set the white balance now (workflow guidance)](04-where-to-set-white-balance.md)
  the white balance note is rewritten and the module pages link to the
  workflow page; `process.md` is updated (2026-12-19). On 2026-12-20:
  preferences > processing rewritten, white balance's "creative" sentence
  reworded (color balance rgb only) and mirrored at the end of color
  calibration's CAT section, color calibration's first use case kept as
  it is, its "This technical white balancing" paragraph (`:53`) rewritten,
  and the batch editing note corrected. Optional pointers from highlight
  reconstruction and demosaic left.
- [x] [05 Mixed lighting with masked color calibration instances](05-mixed-lighting-masked-instances.md)
  written (`color-calibration.md:57`, the workflow page). "Double CAT
  applied" was reworded on 2026-12-25; nothing left.
- [x] [06 CAT warnings](06-cat-warnings.md)
  color calibration page, "CAT warnings": done on 2026-12-22, including the
  optional mention on the white balance page.
- [x] [07 D65-screen workaround ("caveats")](07-d65-screen-workaround.md)
  color calibration page, "caveats": done on 2026-12-22, including the
  color calibration preset step (checked in the source; a test in
  darktable is not recorded).
- [x] [08 Copy/paste, styles and presets of white balance](08-copy-paste-styles-presets.md)
  rewritten on 2026-12-13 for PR #23298: plain paste now includes white
  balance between raws of one camera model and between non-raw images.
  `copy-paste.md` done on 2026-12-21, white balance's "usage warning" on
  2026-12-22.
- [x] [10 Temperature sliders step in mired](10-conditional-temperature-mired-step.md)
  merged (PR #23237). One sentence per module, if at all.
- [x] [11 Plain paste includes white balance between images of the same camera](11-conditional-plain-paste-same-camera.md)
  merged (PR #23298). The manual changes are in issue 08, done on
  2026-12-21 and 2026-12-22.

## Recommended: better explanation, asked for in the thread

- [x] [09 Limits of temperature/tint](09-temperature-tint-limits.md)
  white balance page: done on 2026-12-23, a note after "channel
  coefficients" on what to use under extreme light, and "a note on rgb
  coefficients" now covers very low temperatures too.

## Decided: no manual change

- [x] [12 4-color raws: "from the white balance module" ignores the 4th multiplier](12-four-color-raws-limitation.md)
  a bug, not a feature to document (user's decision, 2026-12-25). Still open
  in the darktable issue notes, low priority.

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
