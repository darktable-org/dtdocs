---
title: setting white balance
id: setting-white-balance
weight: 32
---

Setting the white balance is an important step when developing an image. In darktable this is, somewhat confusingly, done by two modules working in tandem: [_white balance_](../../module-reference/processing-modules/white-balance.md) and [_color calibration_](../../module-reference/processing-modules/color-calibration.md). There are good reasons for this as explained [below](#technical-details). In practice setting the white balance is easier than it might seem, as you usually only need to interact with one of the two modules.

# white balance for the impatient

Use the following recipe to quickly get white balance right.

- **Stick to the default.** On most images, simply use the _white balance_ module, leaving _color calibration_ at its default; you don't even need to open that module. Using _white balance_ also gets you the _temperature_ and _tint_ sliders you may know from other tools.
- **Pick a neutral.** If there's a gray or white patch in the frame (or you shot a gray card), use the _white balance_ picker on it. That gives you a trustworthy starting point in one click.
- **Fine-tune by hand.** Nudge temperature and tint until the image looks right.
- **Weird light? Use _color calibration_.** If the controls in _white balance_ are not sufficient, do not waste much time there. Set neutrals as well as you can (this will help modules early in the pipeline), or simply switch back to _as shot_, and then switch to _color calibration_. Set its [_illuminant_](../../module-reference/processing-modules/color-calibration.md#illuminant) to _custom_ and dial in the color to correct against via its _hue_ and _chroma_ controls. Strongly colored artificial light sources, such as sodium street lamps and colored LED lighting, fall outside what the temperature/tint approach can reach. Note: once you switch to the _custom_ illuminant, most controls in _white balance_ will be disabled, as now _color calibration_ will take care of white balancing. See [set the illuminant once](#set-the-illuminant-once) below. 
- **Mixed light? Use masked instances of _color calibration_.** When a single white balance can't cover the whole frame (daylight through a window and a warm lamp in the same room), use multiple masked _color calibration_ instances. See [mixed lighting](../../module-reference/processing-modules/color-calibration.md#mixed-lighting). 

# scaling camera rgb vs human vision

The difference between _white balance_ and _color calibration_ is that the former scales RGB channels (in the case of color raw files, using the camera's color space), which does not match how human vision adapts to different lighting conditions, while the latter performs an operation called _chromatic adaptation_, which is modeled after human vision. _white balance_ can ensure neutral grays and whites, but not faithful color reproduction, which is why proper _chromatic adaptation_, performed by _color calibration_, is needed. _white balance_ can drive the whole process; by default, _color calibration_ is set to follow _white balance_, adjusting colors as needed. For technical reasons explained further below, _chromatic adaptation_ cannot be performed directly on raw data.

# on "creative" white balance

Neither the _white balance_ module nor chromatic adaptation in _color calibration_ is intended for "creative" use. Their primary goal is to technically correct the white balance of the image ensuring that neutral colored objects in the scene are rendered as neutral in the image, and that colors are also represented accurately. Using either to tint the image would cause clipping, or would mean that it is impossible to reach pure white, wasting dynamic range of the display or print.

For creative color operations, for example warming / cooling or otherwise tinting the image, it is usually better to use other modules, such as [_color balance rgb_](../../module-reference/processing-modules/color-balance-rgb.md). 

# technical details

The following sections explain the processing details and how the two modules work together; you will only need to be aware of their interaction for more advanced processing. Feel free to skip the rest of this page if you are new to darktable; come back and refer to it later as needed, or if you are interested in the exact mechanism. 

## white balance

_white balance_ is a module that works by scaling the RGB channels. That is not how we describe light sources; we would use the words "tint" and "color temperature". It is also not how we speak about light conditions ("bright daylight", "cloudy", "warm light from an incandescent bulb"); similar terms are used for in-camera white balance options. The _white balance_ module provides both kinds of controls (temperature and tint, as well as the camera's white balance options, if available), but applies both as RGB coefficients (numbers used to scale the color channels).

Once the coefficients are determined, processing happens in one of two ways:
- for RGB images, such as JPEG and TIFF files, each pixel already provides all three components. The pixels' channels are then scaled independently according to the white balance coefficients.
- for most raw images, each pixel (sometimes called a _sensel_, '**sen**sor **el**ement') provides only **one** channel's reading, which is scaled by the coefficient belonging to the sensel's color channel.

In both cases, we aim to ensure that for a neutral (gray) element in the scene, the corresponding pixels' RGB values end up equal, R=G=B. That is the definition of gray (neutral, achromatic) for RGB images. Scaling RGB components this way is the method darktable used before version 3.4.

However, this solution is not ideal: the scaling takes place in the input color space, for example in sRGB for JPEGs, in the camera color space for raw images. Since neither of those reflects human vision, color shifts occur; the further the illuminant from daylight, the stronger the shifts. Also, the camera profile used by [_input color profile_](../../module-reference/processing-modules/input-color-profile.md) was made for data scaled with specific _camera reference_ RGB coefficients. If the coefficients set in _white balance_ (for example, those read from the Exif information) are used instead, the rendered colors are less accurate.

To solve this, darktable does an extra step in _input color profile_, and provides another module, _color calibration_. It is applied automatically in the scene-referred workflow, darktable's default.

## color calibration

The _color calibration_ module can perform _chromatic adaptation_, a kind of white balancing that takes human vision into account. Chromatic adaptation works on colors. While this seems like a trivial statement, it explains why it cannot be used directly for mosaiced color raw images, which make up an overwhelming majority of all raw images: those only have data for one channel at each sensel. The _white balance_ module can scale that value (it works by applying a separate coefficient for each channel), but chromatic adaptation, which requires color pixels reconstructed by _demosaic_, cannot be performed that way.

One option would be to apply chromatic adaptation only after demosaicing. However, [_highlight reconstruction_](../../module-reference/processing-modules/highlight-reconstruction.md) and [_raw chromatic aberrations_](../../module-reference/processing-modules/raw-chromatic-aberrations.md) work on raw data, before [_demosaic_](../../module-reference/processing-modules/demosaic.md); both of them, and _demosaic_ itself, too, benefit from having correctly balanced input (meaning neutral grays and whites).

## working in tandem

The solution implemented by darktable is to scale RGB channels in _white balance_, ensuring proper neutrals and approximately correct colors, and then refine that in _color calibration_. An important step connecting the two modules is _input color profile_.

The diagram illustrates the flow for color raw images, using the scene-referred defaults. The center column shows processing steps and the data passed between them; the arrows on the sides show the _white balance_ settings that _input color profile_ and _color calibration_ read.

```goat
                                             raw data
                                                |  sensor R/G/B readings
                                                v
                        .----------------------------------------------.
           .------------+                white balance                 +-------------.
           |            |             scales the channels              |             |
           |            '-----------------------+----------------------'             |
           |                                    |  balanced R/G/B values             |
           |                                    v                                    |
           |            .----------------------------------------------.             |
           |            |           highlight reconstruction           |             |
                        '-----------------------+----------------------'             |
       checkbox                                 |  balanced R/G/B values             |
         state                                  v                                    |
                        .----------------------------------------------.             |
           |            |                   demosaic                   |             |
           |            '-----------------------+----------------------'
           |                                    |  RGB pixels                  white balance
           |                                    v                              coefficients
           |            .----------------------------------------------.
           |            |             input color profile              |             |
           |            |                                              |             |
           |            |  1. if "prepare data for color calibration"  |             |
           '----------->|     is checked in white balance, replaces    |             |
                        |     the white balance coefficients with the  |             |
                        |     camera reference ones                    |             |
                        |  2. applies the profile                      |             |
                        '-----------------------+----------------------'             |
                                                |  RGB pixels in the                 |
                                                |  working color space               |
                                                v                                    |
                        .----------------------------------------------.             |
                        |              color calibration               |             |
                        |          calculates the illuminant,          |<------------'
                        |                adapts colors                 |
                        '-----------------------+----------------------'
                                                |  white balanced pixels
                                                v

                                          later modules
```

### the role of input color profile

This module maps color representation from the input color space to darktable's working space. The use of the working space helps isolate processing from differences between inputs. Additionally, and this is important for the white balancing workflow, _input color profile_ can undo the channel scaling performed by _white balance_, and re-scale the data using the camera reference coefficients, which the camera profile and _color calibration_ need. This replacement is performed if the [_prepare data for color calibration_](../../module-reference/processing-modules/white-balance.md#prepare-data-for-color-calibration) checkbox is ticked in _white balance_ (the default for new scene-referred edits of color raw files).

### finalizing white balance

So, after all that description: where should you set white balance, if you use the scene-referred workflow?

The effective white balance depends on the illuminant (light source) set in _color calibration_. Its default illuminant, _from the white balance module_, is calculated from the settings of the _white balance_ module, so you don't have to set white balance twice and keep the two in sync. Even though white balance is finalized in _color calibration_, you drive it through _white balance_, which helps _demosaic_ and the other modules, too.

## notes on interactions

Since _white balance_ and _color calibration_ are coupled, the following section collects some notes that apply to both. You may wish to skip this section on a first read, and refer back to it when linked by the individual modules' documentation.

### set the illuminant once

To avoid confusion, most controls in _white balance_ are disabled if _color calibration_ does chromatic adaptation, unless at least one instance of _color calibration_ has the illuminant set to _from the white balance module_. The reason is that white balance for the only or dominant illuminant should normally be set only once, either in _white balance_ or in _color calibration_. Since _from the white balance module_ hands that control over to _white balance_, no illuminant control is possible in _color calibration_, and the sliders of _white balance_ are active. Conversely, if no _color calibration_ instance tasked with chromatic adaptation uses the illuminant _from the white balance module_ setting, all white balancing is done in _color calibration_, and there is no point in changing illuminant settings in _white balance_, so its controls are disabled.

If you would like to set the image's white balance in the _white balance_ module, make sure there is an instance of _color calibration_ performing chromatic adaptation with its illuminant set to _from the white balance module_ (this is the scene-referred default for new edits, so normally you don't need to change this), or do not use _color calibration_ for chromatic adaptation (you may still use it as a [channel mixer](../../module-reference/processing-modules/color-calibration.md#channel-mixing)). In the first case, _prepare data for color calibration_ must also be checked in _white balance_ (see [below](#when-prepare-data-for-color-calibration-is-unchecked)); in the second, it must be unchecked.

Setting the illuminant in _color calibration_ is still needed to handle mixed light sources, where the ability to use [several masked instances](../../module-reference/processing-modules/color-calibration.md#mixed-lighting) of _color calibration_ makes it possible to deal with them separately. Furthermore, for extreme lighting, where _white balance_'s _temperature_ and _tint_ controls are not sufficient, there is no neutral spot to pick, and adjusting the RGB coefficients directly proves difficult, the use of _color calibration_'s [custom illuminant](../../module-reference/processing-modules/color-calibration.md#illuminant) can be useful.

Finally, for some cameras the standard profile matrix gives wrong colors when used with _color calibration_, and requires a [workaround](../../module-reference/processing-modules/color-calibration.md#caveats), which involves setting white balance (selecting the illuminant) directly in _color calibration_.

### when _prepare data for color calibration_ is unchecked

The _from the white balance module_ illuminant of _color calibration_ needs [_prepare data for color calibration_](../../module-reference/processing-modules/white-balance.md#prepare-data-for-color-calibration) checked in _white balance_ (it is checked by default for new scene-referred edits of color raw images). Otherwise, both modules show a warning, and _color calibration_ gives the same result as [_as shot in camera_](../../module-reference/processing-modules/color-calibration.md#cat-tab-controls), no matter what _white balance_ is set to (except _camera reference_, which hides the checkbox): changing the coefficients in _white balance_ then only changes the brightness (a side effect of scaling the RGB channels).

For details, please see the documentation of [_white balance_](../../module-reference/processing-modules/white-balance.md) and [_color calibration_](../../module-reference/processing-modules/color-calibration.md).

# special cases

- neither _white balance_ nor _color calibration_ is enabled for true monochrome raw files, as cameras producing them lack a color filter and the files provide no color information and have no color channels. _white balance_ cannot be enabled at all, and a message reminds the user about this. _color calibration_ can be enabled, for example to create a tint via channel mixing, but is of limited use.
- for non-raw images, both modules start disabled, but can be enabled if needed.
- for color raw files, only _white balance_ is enabled, with _prepare data for color calibration_ unchecked, if the [workflow](../../preferences-settings/processing.md#auto-apply-pixel-workflow-defaults) is set to _none_ or _display-referred (legacy)_.
