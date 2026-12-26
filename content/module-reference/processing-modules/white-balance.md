---
title: white balance
id: white-balance
weight: 10
---

{{< details summary="Technical information" class="technical-info" >}}

description
: scale raw RGB channels to balance white and help demosaicing.

purpose
: corrective.

input
: linear, raw, scene-referred.

processing
: linear, raw.

output
: linear, raw, scene-referred.

{{< /details >}}

---

**Note**: this page documents the _white balance_ module. In order to understand how white balancing is done in darktable, and how various modules work together, please read [setting white balance](../../overview/workflow/setting-white-balance.md).

---

Adjust the white balance of the image by altering the temperature and tint, defining a coefficient for each RGB channel, or choosing from list of predefined white balance settings.

The default settings for this module are derived from the camera white balance stored in the image's Exif data.

White balance is not intended for "creative" use. Its primary goal is to technically correct the white balance of the image ensuring that neutral colored objects in the scene are rendered with neutral colors in the image. For creative color operations (e.g. warming / cooling the image), it is usually better to use other modules such as [_color balance rgb_](./color-balance-rgb.md).

---

**Note**: The [_color calibration_](./color-calibration.md) module now provides a more accurate method, and, if desired, an alternative way of controlling white balance. The _color calibration_ module can be enabled by default for new images by selecting _scene-referred_ (using any of the supported tone mappers) in [preferences > processing > auto-apply pixel workflow defaults](../../../preferences-settings/processing.md). The _white balance_ module is still required by some early modules in the pipeline, and it is also possible to have it drive the computations performed by _color calibration_, ensuring a single point to control white balance.

---

# module controls

---

**Note**: most controls in _white balance_ are disabled if _color calibration_ is used for chromatic adaptation
and no such instance has the [_illuminant_](./color-calibration.md#illuminant) set to _from the white balance module_.
The reason is that white balance should normally be controlled in one place, either in _white balance_ or in
_color calibration_; for details, see
[set the illuminant once](../../overview/workflow/setting-white-balance.md#set-the-illuminant-once).
When controls are disabled, the module displays the message "the white balance is controlled in the color calibration module".
Controls that remain available are specifically mentioned below. Generic controls, such as the module's reset button and
preset list, remain available at all times.

---

## scene illuminant temp

This section provides scene-illuminant _temperature_ and _tint_ controls to adjust the white balance of the image. Click on the _scene illuminant temp_ section label to cycle between 3 different [color modes](#colored-sliders) for the temperature/tint sliders.

temperature
: Set the color temperature in kelvin. Each scroll or arrow-key step changes it by 1 [mired](https://en.wikipedia.org/wiki/Mired).
This ensures that scrolling with the mouse wheel or adjustments made using the arrow keys result in steps that
have a similar visual effect. A 4 K step at 2000 K changes the color about the same way as a 25 K change does at 5000 K,
or a 100 K step at 10000 K. A fixed step size, for example 50 K, would be too coarse at low temperatures, and would make
hardly any difference at the high end of the range. The usual modifiers (Ctrl, Shift) can be used to make the step
size smaller or larger, respectively.

tint
: Alter the color tint of the image, from magenta (tint < 1) to green (tint > 1).

## white balance presets

settings
: Choose from a predetermined list of white balances. The available settings are derived from the presets available in
the camera used to take the photograph. The presets depend on the camera model, and typically include choices like
_direct sunlight_, _shade_, _cloudy_, potentially more. The following options are provided in addition to any such
camera-defined white balance presets.

: - _as shot_: The white balance as reported by the camera. This is the default.

: - _from image area_: Draw a rectangle over a neutral color in the image to calculate white balance from that area.

: - _user modified_: The most recently modified setting. Manual adjustment of temperature, tint or r/g/b channel coefficients will automatically select this option. Choose this setting after selecting any other preset to return parameters to the most recent user-modified state

: - _camera reference_: Set the temperature to the camera reference white point, which is assumed to be D65 (or ~6502K). The white balance channel multipliers are calculated such that pure white in the camera colorspace is converted into pure white in sRGB D65 (where pure white means that each color channel has an equal value).

: For convenience these modes can also be set by clicking on one of the buttons in the [button bar](#button-bar) above the _settings_ drop-down.

: **Note**: When _color calibration_ is used for chromatic adaptation, and its illuminant is not set to _from the white balance module_,
only _as shot_, _user modified_ and _camera reference_ are available; all camera-specific presets are disabled.

prepare data for color calibration
: The _settings_ above, except for _camera reference_, can be combined with _prepare data for color calibration_.
When _white balance_ is set to _camera reference_ mode, the checkbox is not applicable and is therefore hidden.

: This option should normally be checked when the _color calibration_ module is used to perform chromatic adaptation
(a more exact method of applying white balance), and is therefore checked by default if using one of the
_scene-referred_ workflows.
See
[setting white balance > when _prepare data for color calibration_ is unchecked](../../overview/workflow/setting-white-balance.md#when-prepare-data-for-color-calibration-is-unchecked)
for what happens if it is unchecked.

: On the other hand, _prepare data for color calibration_ only makes sense if _color calibration_ does chromatic adaptation.
The workflows _display-referred (legacy)_ and _none_ assume only _white balance_ is used
(see [preferences > processing > auto-apply pixel workflow defaults](../../preferences-settings/processing.md#auto-apply-pixel-workflow-defaults)).
Therefore, _prepare data for color calibration_ remains unchecked by default in those cases.

: For the technical background, please see
[setting white balance > the role of input color profile](../../overview/workflow/setting-white-balance.md#the-role-of-input-color-profile).

: **Note**: Previous versions of darktable also supported the mode _as shot to reference_. Since
_prepare data for color calibration_ now covers all relevant modes, _as shot to reference_ has been removed. The
equivalent setting is _as shot_ with _prepare data for color calibration_ checked.

: **Note**: this control remains available even when _color calibration_ is used for chromatic adaptation with an
illuminant other than _from the white balance module_. In that case, _white balance_ would normally be set to _as shot_
with the checkbox ticked. Another typical scenario is the use of the matrix [workaround](color-calibration.md#caveats),
when it must be unticked.


finetune
: Finetune a camera-specific white balance preset. This is only shown if it is available for the camera in question. The direction of adjustment is dependent on the provided presets. If your camera doesn't have white balance presets available, check [this guide](https://github.com/darktable-org/darktable/wiki/White-balance-presets) to see how you can submit your own.

## channel coefficients

The RGB channel coefficients are automatically calculated from the above parameters and, as such, are hidden by default. You can expand/collapse the channel coefficients section by clicking on either the _channel coefficients_ label or the adjacent triangular button.

red/green/blue
: Set the value of each RGB channel coefficient from 0 to 8

---

**Note**: under extreme lighting conditions, such as colored LEDs, _temperature_ and _tint_ may not
be sufficient to counter the color cast. You may use the _from image area_ mode and pick a suitable neutral spot,
or adjust RGB coefficients directly. Alternatively, switch _color calibration_ to the
[_custom_ illuminant](color-calibration.md#illuminant), and use the [_hue_](color-calibration.md#hue) and [_chroma_](color-calibration.md#chroma) controls to
neutralize the scene.

---

# additional functionality

## colored sliders

By default the module's sliders are monochrome. However, two flavors of colored sliders can be enabled by clicking on the _scene illuminant temp_ section label in the module.

no color (default)
: The background of the sliders is not colored.

illuminant color
: The slider colors represent the color of the light source (the color you are adjusting to in order to achieve neutral white).

effect emulation
: The slider colors represent the effect the adjustment would have had on the scene. This is how most other raw processors show temperature/tint sliders colors.

## button bar

The button bar is simple addition that allows one-click access to the internal white balance settings. You can disable this by editing your `darktablerc` file. Find the line that says

```
plugins/darkroom/temperature/button_bar=TRUE
```

and change `TRUE` to `FALSE`.

# warning messages

Certain combinations of _white balance_ and _color calibration_ produce warnings. These are documented in the description
of [_color calibration_](color-calibration.md#cat-warnings).

# a note on rgb coefficients

The only parameters that are used internally by this module's operation are the _rgb channel coefficients_. The _temperature_ and _tint_ sliders are provided as a more user-friendly way to adjust those parameters. The mathematical relationship between the two sets of values is not straightforward. It is possible to set the channel coefficients such that there is no valid equivalent temperature and tint setting (mainly where very high or very low temperature values are calculated from the sliders). Editing white balance using temperature and tint on an image previously edited using channel coefficients may therefore give odd results, at least where extreme temperature values are involved.

Additionally, the relationship between the channel coefficients and temperature/tint sliders depends on characteristics specific to the camera used to take the photograph. This means that applying user-modified white balance settings from an image made with one camera to an image made with another will, in general, not give consistent results. The same is true for camera-specific presets such as _daylight_ and _cloudy_. Such presets are actually transferred as coefficients, and matched to presets by comparing the copied coefficients to those belonging to the target image's camera model; a failed match will set _user modified_ mode.

When the module is in _as shot_ or _camera reference_ mode, settings are safe to transfer between color raw images, even
if taken using different cameras. Similarly, coefficients are safe to transfer between non-raw images, as long as they
share a color space. For details, see the notes under
[copying, pasting and syncing white balance](../utility-modules/shared/copy-paste.md#copying-pasting-and-syncing-white-balance).
