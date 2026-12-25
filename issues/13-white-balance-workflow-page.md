# 13 New page: white balance and color calibration in the workflow

## Why

Nothing in the manual describes the whole chain from white balance to color
calibration. Readers piece it together from the two module pages, which
point at each other, and from pages that are out of date:

- `input-color-profile.md` never mentions white balance, although input
  color profile replaces white balance's multipliers with the camera
  reference ones when "prepare data for color calibration" is ticked
  (`colorin.c:1565`, OpenCL `:910`)
- `color-calibration.md:43-57` explains part of the chain; `:45` still names
  "camera reference" as the setting of the modern workflow
- the white balance page explains another part in the "prepare data for
  color calibration" entry (the draft for issue 02)
- `process.md:31` says white balance's settings "normally should not be
  altered"; `:135` says the default uses the Exif white balance

Thread #62 asked for a written tutorial that starts with white balance
basics and continues to chromatic adaptation. Users who were told to leave
white balance alone (#10-#13) and users who never understood the modes (#8)
need the same text.

## The page

- **file**: `../content/overview/workflow/setting-white-balance.md`, weight 32
  (between process, 30, and tone mapping, 35). `tone-mapping.md` is the
  precedent: a page of its own for a basic topic that is too broad for the
  walkthrough in `process.md`
- **title**: "white balance and color calibration", the heading `process.md`
  already uses (open point below). Avoid plain "white balance": that is the
  module page's title, and search results would list two pages with the same
  name. `id: white-balance` is allowed: ids are not unique in dtdocs (15
  pages use `id: overview`)
- **order**: top-down, so a reader can stop after the first section

### Outline

1. **Where to set the white balance.** In the white balance module
   (temperature/tint, picker, camera presets, coefficients); color
   calibration follows it with "from the white balance module", the default
   for new scene-referred edits of color raws (issue 01). Alternatively in
   color calibration, with any other illuminant; white balance's controls
   then lock (issue 03). Both ways are valid (issue 04).
2. **When to set it in color calibration instead.** One sentence each, with
   a link to the module page:
   - mixed light, with masked instances (issue 05)
   - light far from daylight, where temperature/tint fails (issue 09)
   - the D65-screen workaround (issue 07)
3. **Why two modules.** A chromatic adaptation (CAT) cannot run where white
   balance runs:
   - before demosaic, each pixel has one channel value
     (`color-spaces.md:40`), so there is no color to adapt yet. Demosaic and
     highlight reconstruction work best when neutrals are neutral, so the raw
     data is balanced by scaling the channels
   - after demosaic, the data is still in camera RGB. A CAT works in a space
     based on the eye's cone responses (CAT16, the default, or Bradford). The
     pipeline reaches that space only through input color profile's matrix,
     and the matrix expects data balanced for the camera's reference (D65)
     white

   The second reason also covers raws that need no demosaic, such as linear
   DNG.
4. **The chain.** A list of the stages, each with what it does with the
   white balance:
   - white balance: scales the channels with the multipliers of the chosen
     setting; "prepare data for color calibration" asks input color profile
     to undo them later
   - highlight reconstruction, raw chromatic aberrations, demosaic, denoise
     (profiled): work on the balanced data
   - input color profile: with the checkbox ticked, replaces white balance's
     multipliers with the camera reference ones, then applies the camera
     matrix
   - color calibration: computes the illuminant (with "from the white balance
     module", from white balance's multipliers) and adapts all colors from it
     to the pipeline's D50 white

   With the checkbox unticked, white balance's multipliers stay in the data;
   "from the white balance module" then gives the result of "as shot in
   camera", and both modules warn (issue 06).

   A list, not a diagram: the `po/` catalogues translate text, not images.
5. **Other cases.** A short paragraph each, or one sentence saying they are
   out of scope:
   - display-referred and "none" workflows: color calibration is not applied
     by default (its auto-applied preset exists only for scene-referred
     workflows, `channelmixerrgb.c:406-426`); white balance alone sets the
     white balance
   - monochrome raws and images without a color matrix: color calibration
     offers neither "from the white balance module" nor "as shot in camera"
     (issue 01)
   - non-raw images: color calibration isn't auto-applied (its preset is
     limited to images with a color matrix, `FOR_MATRIX`,
     `channelmixerrgb.c:421-422`), and the checkbox starts unticked
     (issue 02)

### What stays on the module pages

The page explains the chain; the module pages describe their controls and
link to the page instead of explaining it again:

- color calibration keeps the CAT theory: what a CAT does that channel
  scaling doesn't (`:43`, `:53`), the CCT readout, the masking setup
  (issue 05), the warnings (issue 06) and the caveats (issue 07)
- white balance keeps the facts about the checkbox (issue 02), the lock
  (issue 03) and the limits of temperature/tint (issue 09)

## Manual changes

Line numbers at `f15188ea`.

- [x] **new** `../content/overview/workflow/setting-white-balance.md`, as above:
  first version in `60ddaef1`; what it still lacks is under "Status"
- `overview/workflow/process.md`:
  - [x] **:27-31**, "white balance and color calibration": two or three
    sentences (set the white balance in white balance; color calibration
    follows it) and a link to the page. Done on 2026-12-19 (now
    `:27-38`): what each module does, the recommendation, a link to the page
  - [x] **:119**, the note "assumes that the white balance... correctly captured
    by your camera... corrections in the color calibration module": point to
    the white balance module and the page. Removed on 2026-12-19
    with the filmic rgb steps; `:36-38` gives the recommendation and the link
  - [x] **:133-137**, "corrections > color calibration": rewrite or link to the
    page; `:135` describes the old default. Rewritten on
    2026-12-19 (now `:121-125`): the default follows white balance; the
    adaptation controls are for several light sources or cameras that need
    special handling
- `module-reference/processing-modules/white-balance.md`:
  - [x] **:34**, the note at the top (rewritten in `f15188ea`): add a link to the
    page. Done in `315a096b` by a separate note at the top (`:28`)
  - [x] **:65-68**, the "prepare data for color calibration" entry (draft): the
    chain (raw modules, the revert in input color profile, the final
    adaptation in color calibration) is now on the page; keep what issue 02
    lists. Done in `315a096b`; the entry links to the page's "input color
    profile" section
- `module-reference/processing-modules/color-calibration.md`:
  - [x] **:31**, first use case ("working in tandem with the white balance
    module... initial adjustments"): one sentence and a link to the page.
    Optional since `315a096b`: the note at the top (`:30`) links to the page.
    No change (decided 2026-12-20, issue 04)
  - [x] **:45**: the chain moves to the page; "camera reference" is no longer the
    modern workflow's setting (issue 04). Done on 2026-12-20 (now `:53`):
    links to the page's "the role of input color profile"
  - [x] Optional, **:49**: rewritten in `4ab7e6cf`; it keeps one sentence on
    why neutrals matter (demosaic, highlight reconstruction). Done on
    2026-12-25: it links to the page's "color calibration" section
- [x] `module-reference/processing-modules/input-color-profile.md`: **new
  sentence**: with "prepare data for color calibration" ticked in white
  balance, this module replaces white balance's multipliers with the camera
  reference ones before applying the matrix; link to the page.
  Done on 2026-12-25 as a pointer only (user's decision): the replacement is
  a technical detail with no control in this module, so the page says that
  the module plays a role and links to "the role of input color profile"
- [x] `preferences-settings/processing.md:39` and
  `guides-tutorials/batch-editing.md:46`: a link to the page, with the
  corrections listed (and ticked) in issue 04. `processing.md` done on
  2026-12-20; `batch-editing.md` corrected the same day, and links to the
  page only through color calibration's CAT section

## Effect on other issues

- **02**: the plain-words explanation of the checkbox goes to the page; the
  white balance page keeps what the checkbox does, the rule of thumb, where it
  is shown and when it is ticked automatically
- **03**: the white balance page keeps the rule, what is locked and how to
  unlock; the page says in one sentence that setting the white balance in
  color calibration locks white balance, and why
- **04**: the workflow guidance becomes sections 1 and 2 of the page; the
  corrections to the module, preferences and batch-editing pages remain in
  issue 04
- **05**: the page names mixed light as a reason to use color calibration;
  the setup stays on the color calibration page
- **06, 07, 09**: no change to their scope; the page links to them

## Questions users asked (thread)

- #8: "I never understood as shot / as shot to reference / camera reference
  and their relation to color calibration."
- #10-#13: "we were told to leave white balance alone; are we now advised to
  use it as the primary tool?"
- #62: a written tutorial in the manual, from white balance basics to
  chromatic adaptation.

## Status (2026-12-13)

First version written in `60ddaef1` (775 words; `tone-mapping.md` has 215):
`../content/overview/workflow/setting-white-balance.md`, title "setting white
balance", weight 32; renamed from `white-balance.md` in `315a096b`, now
`id: setting-white-balance`. Sections: "white balance for the
impatient", "white balance" (channel scaling, raw versus RGB images, why
scaling is not enough), "color calibration" (why chromatic adaptation can't
run before demosaic), "working in tandem" with "input color profile" (the
revert) and "finalizing white balance" (the default illuminant, mixed
light). Thread #175 linked the draft.

Checked against darktable `dad43d1ae5` and dtdocs:
- the checkbox's default for new scene-referred edits of color raws
  (`temperature.c:1724-1731`), the replacement in input color profile
  (`colorin.c:1565`), color calibration auto-applied in the scene-referred
  workflows (`channelmixerrgb.c:406-426`): correct
- the link `white-balance.md#prepare-data-for-color-calibration` resolves:
  `config.yaml:52` sets `autoDefinitionTermID`, so definition terms get ids.
  The entry it points at is finished in `315a096b` (issue 02)
- the link `color-calibration.md#white-balance-in-the-chromatic-adaptation-transformation-cat-tab`
  matches the heading at `color-calibration.md:41`

Missing compared with the outline:
- [x] **Section 2, setting the white balance in color calibration instead**:
  done on 2026-12-23 (see below), as decided that day: no section of its own, it would repeat "set the
  illuminant once". Suggested instead: a short paragraph in that section on
  why someone would set the illuminant in color calibration: a preference
  for its controls (e.g. hue and chroma of the _custom_ illuminant), or a
  camera-specific white balance preset (link to "caveats", issue 07: don't
  modify white balance, correct in color calibration). Mixed light is
  covered in the same paragraph. Light far from daylight is not a reason by
  itself either: white balance's picker and RGB coefficients still work
  (issue 09).
  Earlier notes: only mixed light is covered. The lock and its reason (issue 03) are in
  the new section "set the illuminant once" (`2d3add32`). Not
  mentioned: light far from daylight (issue 09); the
  D65-screen workaround (issue 07). "white balance for the impatient" says
  "normally" (reworded on 2026-12-19); the exceptions need a
  sentence each, or a link. Since 2026-12-20 the page puts practical
  advice before "technical details"; mixed light is inside it, in
  "finalizing white balance".
- [x] **The unticked checkbox**: what happens (same result as "as shot in
  camera", both modules warn; issue 06).
  Moved from `color-calibration.md:69` in `2d3add32` to the new "notes on
  interactions" section, subsection "when _prepare data for color
  calibration_ is unchecked"; the color calibration page keeps "it needs
  ... checked" and links there, and so does the white balance checkbox
  entry. The subsection notes the "camera reference" exception (checkbox
  hidden); "set the illuminant once" links to it. In `e5bfe6c2`:
  the subsection says the checkbox is checked by default for new
  scene-referred edits of color raw images, and the section intro's typo is
  fixed.
- [x] **Section 5, other cases**: display-referred and "none" (no color
  calibration by default), non-raw images (color calibration not
  auto-applied, checkbox unticked), monochrome raws. Done on 2026-12-25 as
  a separate section at the end of the page, "special cases"; checked
  against the source.
- **Links to the page**: ticked in "Manual changes" above. `process.md`
  links to it since 2026-12-19, `input-color-profile.md` since 2026-12-25.

Changed on 2026-12-19: the intro says the settings are in
two modules; "white balance for the impatient" says the processing spans
several modules (white balance, input color profile, color calibration),
recommends white balance with color calibration at its defaults, and says
beginners can skip the rest of the page. Built and link-checked.

Changed on 2026-12-20:
- "white balance for the impatient" has a second paragraph: white balance
  scales channels (in camera RGB for color raws) and ensures neutral grays
  and whites but not faithful colors; color calibration's chromatic
  adaptation does that, and by default follows white balance; chromatic
  adaptation can't run on raw data (reason in "color calibration")
- new section "creative" white balance (`:24-32`): neither white balance
  nor chromatic adaptation in color calibration is for tinting the image
  (clipping, or pure white out of reach); use color balance rgb. Answers
  thread #13, #15 (issue 04)
- new section "technical details" (`:34`): it opens with the "skip the
  rest" advice, moved from "for the impatient", and holds "white balance",
  "color calibration", "working in tandem" and "notes on interactions",
  each one heading level lower. The heading texts, and so the anchors the
  module pages and `process.md` link to, are unchanged
- built and link-checked: white balance, color calibration, this page,
  `process.md`, preferences > processing

Changed on 2026-12-23: the second paragraph of "for the impatient" is now a
section of its own, "scaling camera rgb vs human vision", slightly reworded;
the next heading is now 'on "creative" white balance' (no page links to its
anchor). Build and link check of this page, white balance and color
calibration: no problems.

Also on 2026-12-23: "set the illuminant once" got a paragraph (`:123-131`) on
when to set the illuminant in color calibration: mixed light, extreme light,
the "caveats" workaround. It also says that the checkbox must be unchecked
if color calibration does no chromatic adaptation. The mixed-light paragraph
left "finalizing white balance"; the setup is only on the color calibration
page now, in the new subsection "mixed lighting", followed by a new
subsection '"creative" white balance'. Build and link check of the three
pages: no problems.

Points from the thread (#135-#185) the page could answer:
- #165, #168, #174: the checkbox doesn't pass anything to color calibration;
  color calibration always reads white balance's settings, the checkbox
  tells input color profile to revert white balance's multipliers. The
  "the role of input color profile" section (named "input color profile"
  until 2026-12-20) says the second half; the first half would
  stop the misreading.
- #168-#169: setting the white balance in color calibration doesn't need
  "camera reference" in white balance; "as shot" is better.
- #147-#149: what white point the data has between input color profile and
  color calibration (the working space's D50; input color profile adapts
  from the camera reference). The page's "the role of input color
  profile" section could say it in one sentence.

Nit: the page italicizes option names (_from the white balance module_);
the new color calibration text puts them in quotes (issue 01).

## Open points

- **title**: settled as "setting white balance" (`60ddaef1`). The outline
  above still says "white balance and color calibration"
- **depth**: pages in `overview/workflow/` are short and non-technical
  (`tone-mapping.md` has 215 words; this page has 775 without sections 2
  and 5). If it grows to several screens, move the theory ("white balance",
  "color calibration", "the role of input color profile") to
  `special-topics/color-pipeline/` (after `color-spaces.md`, weight 50), and
  keep the practical sections here. On 2026-12-20 the page has about 1400
  words (`wc -w`, link targets included); the theory is now grouped under
  "technical details", so a move would take that section
