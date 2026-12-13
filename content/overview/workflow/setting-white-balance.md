---
title: setting white balance
id: setting-white-balance
weight: 32
---

Correct white balance is an important step when developing an image. Somewhat confusingly, in darktable this
functionality is split across two modules: [_white balance_](../../module-reference/processing-modules/white-balance.md) and [_color calibration_](../../module-reference/processing-modules/color-calibration.md).
The following sections explain the difference, and how the two work.

# white balance for the impatient

As a beginner, for most images and cameras, set white balance in the _white balance_ module, and leave _color calibration_ at its defaults. darktable will take care of the rest.

# white balance

_white balance_ is a module that works by scaling the RGB channels. Even that simple processing happens in one of
two ways:
- for RGB images, such as JPEG and TIFF files, each pixel already provides all three components, each scaled according to the white balance coefficients;
- for most raw images, each pixel (sometimes called a _sensel_, '**sen**sor **el**ement') provides only **one** channel's reading, which is scaled by the coefficient belonging to the sensel's color channel.

In both cases, we aim to ensure that for a neutral (gray) element in the scene, the corresponding pixels' RGB values
end up equal, R=G=B. That is the definition of gray (neutral, achromatic) for RGB images. Scaling RGB components this way is the method darktable used before version 3.4.

However, this solution is not ideal: the scaling takes place in the input color space, for example in sRGB for JPEGs,
in the camera color space for raw images. Since neither of those reflects human vision, color shifts occur; the further the illuminant from daylight, the stronger the shifts. Also,
the camera profile used by [_input color profile_](../../module-reference/processing-modules/input-color-profile.md) was made for data scaled with specific _camera reference_
RGB coefficients. If the coefficients set in _white balance_ (for example, those read from the Exif information) are used
instead, the rendered colors are less accurate.

To solve this, darktable does an extra step in _input color profile_, and provides another module, _color calibration_.
It is applied automatically in the scene-referred workflow, darktable's default.

# color calibration

The _color calibration_ module can perform _chromatic adaptation_, a kind of white balancing that takes human vision into
account. Chromatic adaptation works on colors. While this seems like a trivial statement, it explains why it cannot be
used directly for mosaiced color raw images, which make up an overwhelming majority of all raw images: those only have
data for one channel at each sensel. The _white balance_ module can scale that value (it works by applying a separate
coefficient for each channel), but chromatic adaptation, which requires color pixels reconstructed by _demosaic_, cannot be
performed that way.

One option would be to apply chromatic adaptation only after demosaicing. However,
[_highlight reconstruction_](../../module-reference/processing-modules/highlight-reconstruction.md) and [_raw chromatic aberrations_](../../module-reference/processing-modules/raw-chromatic-aberrations.md)
work on raw data, before [_demosaic_](../../module-reference/processing-modules/demosaic.md); both of them, and _demosaic_ itself, too, benefit from having correctly
balanced input (meaning neutral grays and whites).

# working in tandem

The solution implemented by darktable is to scale RGB channels in _white balance_, ensuring proper neutrals and approximately
correct colors, and then refine that in _color calibration_. An important step connecting the two modules is _input color profile_.

## input color profile

This module maps color representation from the input color space to darktable's working space. The use of the working
space helps isolate processing from differences between inputs. Additionally, and this is important for the white balancing
workflow, _input color profile_ can undo the channel scaling performed by _white balance_, and re-scale the data using
the camera reference coefficients, which the camera profile and _color calibration_ need. This replacement is performed
if the [_prepare data for color calibration_](../../module-reference/processing-modules/white-balance.md#prepare-data-for-color-calibration) checkbox is ticked in _white balance_ (the default for new
scene-referred edits of color raw files).

## finalizing white balance

So, after all that description: where should you set white balance, if you use the scene-referred workflow?

The effective white balance depends on the illuminant (light source) set in _color calibration_. Its default illuminant,
_from the white balance module_, is calculated from the settings of the _white balance_ module, so you don't
have to set white balance twice and keep the two in sync. Even though white balance is
finalized in _color calibration_, you drive it through _white balance_, which helps _demosaic_ and the other modules, too.

Unlike _white balance_, _color calibration_ can be used in several masked
instances, one per light source. Set _white balance_ for the main light, and use _from the white balance module_ in the _color calibration_ instance masked to the area it lights. Add more instances to cover additional light sources, each with [the corresponding mask and illuminant setting](../../module-reference/processing-modules/color-calibration.md#white-balance-in-the-chromatic-adaptation-transformation-cat-tab).

For details, please see the documentation of [_white balance_](../../module-reference/processing-modules/white-balance.md) and [_color calibration_](../../module-reference/processing-modules/color-calibration.md).
