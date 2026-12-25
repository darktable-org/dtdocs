---
title: color calibration
id: color-calibration
weight: 10
include_toc: true
---

{{< details summary="Technical information" class="technical-info" >}}

description
: perform color space corrections such as white balance, channels mixing and conversions to monochrome emulating film.

purpose
: corrective or creative.

input
: linear, RGB, scene-referred.

processing
: linear, RGB or XYZ.

output
: linear, RGB, scene-referred.

{{< /details >}}


---

**Note**: this page documents the _color calibration_ module. In order to understand how white balancing is done in darktable, and how various modules work together, please read [setting white balance](../../overview/workflow/setting-white-balance.md).

---


A fully-featured color-space correction, white balance adjustment and channel mixer module.

This powerful module can be used in the following ways:

-   To adjust the white balance ([chromatic adaptation](#white-balance-in-the-chromatic-adaptation-transformation-cat-tab)), working in tandem with the [_white balance_](./white-balance.md) module. Here, the _white balance_ module makes some initial adjustments (required for the [_demosaic_](./demosaic.md) module to work effectively), and the _color calibration_ module then calculates a more perceptually-accurate white balance after the input color profile has been applied.

-   As a simple RGB [channel mixer](#channel-mixing), adjusting the R, G and B output channels based on the R, G and B input channels, to perform cross-talk color-grading.

-   To adjust the [color saturation and brightness](#brightness-and-colorfulness-tabs) of the image, based on the relative strength of the R, G and B channels of each pixel.

-   To produce a [grayscale output](#gray-tab) based on the relative strengths of the R, G and B channels, in a way similar to the response of black and white film to a light spectrum.

-   To improve the color accuracy of the input color profile using a [color checker](#extracting-settings-using-a-color-checker) chart.

# white balance in the chromatic adaptation transformation (CAT) tab

Chromatic adaptation aims to predict how all surfaces in the scene would look if they had been lit by another illuminant. What we actually want to predict, though, is how those surfaces would have looked if they had been lit by the same illuminant as your monitor, in order to make all colors in the scene match the change of illuminant. White balance, on the other hand, aims only at ensuring that whites and grays are really neutral (R = G = B) and doesn’t really care about the rest of the color range. White balance is therefore only a partial chromatic adaptation.

Chromatic adaptation is controlled within the Chromatic Adaptation Transformation (CAT) tab of the _color calibration_ module. When used in this way the _white balance_ module is still required as it needs to perform a basic white balance operation. This white balancing step ensures that neutral objects in the scene look achromatic (for grays and whites R = G = B), and makes the demosaicing process more accurate, but does not perform any perceptual adaptation according to the scene. The actual chromatic adaptation is then performed by the _color calibration_ module, on data scaled with the camera reference (D65) coefficients and converted to the working space by _input color profile_ (see [the role of input color profile](../../overview/workflow/setting-white-balance.md#the-role-of-input-color-profile)). The use of custom matrices in the _input color profile_ module is therefore discouraged. Additionally, the RGB coefficients derived from the camera's profile matrix need to be accurate in order for this module to work in a predictable way. For some cameras, that is not the case; see [caveats](#caveats) below. 

The _color calibration_ and _white balance_ modules can be automatically applied to perform chromatic adaptation for new edits by setting the workflow option ([preferences > processing > auto-apply pixel workflow defaults](../../preferences-settings/processing.md#auto-apply-pixel-workflow-defaults)) to one of the _scene-referred_ options. If you prefer to perform all white balancing using only the _white balance_ module (without chromatic adaptation in _color calibration_), you may use the _display-referred (legacy)_ or the _none_ option. Neither option precludes the use of other modules (such as [_color balance RGB_](./color-balance-rgb.md)) for creative color grading further along the pixel pipeline.

For new scene-referred edits of color raw images, _color calibration_ calculates the color of the light illuminating the scene (the illuminant) from the settings of the _white balance_ module: its illuminant is set to _from the white balance module_. In this case, you should use the _white balance_ module to ensure neutrals are correct from the start. Having correct neutrals helps modules such as _demosaic_ and _highlight reconstruction_; see [why both modules are needed](../../overview/workflow/setting-white-balance.md#color-calibration).

Before darktable 5.8, new edits got an illuminant calculated from the camera Exif values. To do that now, select
_as shot in camera_. To make that the default for new edits, create a [preset](../../darkroom/processing-modules/presets.md#creating-and-editing-presets), and mark it to be applied
automatically. However, the previous behavior was to automatically switch to daylight, black body or custom illuminant,
depending on the values read from Exif. Selecting _as shot in camera_, manually or via a preset, does not do this:
select the daylight, black body or custom illuminant yourself.

The processing logic is the same, no matter whether the illuminant is calculated from the settings of the _white balance_
module, from camera Exif values, picked from the image in _color calibration_, or set using the sliders of
_color calibration_. The illuminant is then used to balance the scene, performing operations in a color space based on
the responses of human cone (color vision) cells. The result is chromatic adaptation, which makes grays and whites
neutral and also renders colors more faithfully than scaling values in the camera's color space, as the _white balance_
module does.

For consistency, the _color calibration_ module's default settings always assume that the standard matrix is used in the
_input color profile_ module -- any non-standard settings in this module are ignored. However, _color calibration_'s
defaults can read any auto-applied preset in the _white balance_ module.

## mixed lighting

Unlike the _white balance_ module, _color calibration_ can be used with [masks](../../darkroom/masking-and-blending/masks/_index.md). This means that you can selectively
correct different parts of the image to account for differing light sources. Even then, set _white balance_ according to
the dominant illuminant. Then use one _color calibration_ instance with the illuminant set to
_from the white balance module_, masked to the area lit by the dominant light, and use suitably chosen illuminants for
the other instances that have complementary masks. With two instances, the simplest way is to add the mask of the first
instance to the second as a [raster mask](../../darkroom/masking-and-blending/masks/raster.md) and invert it. This keeps the controls of _white balance_ enabled, and
early modules such as _demosaic_ get the white balance of the dominant illuminant.

## "creative" white balance

Chromatic adaptation is not intended for "creative" use. Its primary goal is to technically correct the white balance of
the image. For creative color operations (e.g. warming / cooling the image), it is usually better to use other modules
such as [_color balance rgb_](./color-balance-rgb.md).

## CAT tab workflow

The default illuminant is _from the white balance module_. When this option is selected, _color calibration_ relies on
the coefficients set in the _white balance_ module, whether via _as shot_, a camera preset, the temperature/tint or RGB
sliders, or its picker. It needs [_prepare data for color calibration_](./white-balance.md#prepare-data-for-color-calibration) checked in _white balance_. Otherwise,
both modules show a warning; see [when _prepare data for color calibration_ is unchecked](../../overview/workflow/setting-white-balance.md#when-prepare-data-for-color-calibration-is-unchecked).

Alternatively, select _as shot in camera_ to calculate the illuminant from the camera's Exif white balance. You can also use the [picker](../../darkroom/processing-modules/module-controls.md#pickers) (to the right of the color patch) to select a neutral color from the image or, if one is unavailable, select the entire image. In this case, the algorithm finds the average color within the chosen area and sets that color as the illuminant. This method relies on the "gray-world" assumption, which predicts that the average color of a natural scene will be neutral. This method will not work for artificial scenes, for example those with painted surfaces.

- To undo a picked or manually set illuminant, select _from the white balance module_ or _as shot in camera_ again.

The color patch shows the color of the currently calculated illuminant projected into sRGB space. The aim of the chromatic adaptation algorithm is to turn this color into pure white, which does not necessarily means shifting the image toward its _perceptual_ opponent color. If the illuminant is properly set, the image will be given the same tint as shown in the color patch when the module is disabled.

To the left of the color patch is the _CCT_ (correlated color temperature) approximation. This is the closest temperature, in kelvin, to the illuminant currently in use. It is lower than the temperature shown in _white balance_, because _color calibration_ converts the illuminant from the camera matrix's D65 white point to the pipeline's D50 white point before estimating its temperature. In most image processing software it is customary to set the white balance using a combination of temperature and tint, which can be done in the _white balance_ module. However, when the illuminant is far from daylight, the CCT becomes inaccurate and irrelevant, and the CIE (International Commission on Illumination) discourages its use in such conditions. The CCT reading informs you of the closest CCT match found:

-   When the CCT is followed by _(daylight)_, this means that the current illuminant is close to an ideal daylight spectrum ± 0.5 %, and the CCT figure is therefore meaningful. In this case, you are advised to use the _D (daylight)_ illuminant.
-   When the CCT is followed by _(black body)_, this means that the current illuminant is close to an ideal black body (Planckian) spectrum ± 0.5 %, and the CCT figure is therefore meaningful. In this case, you are advised to use the _Planckian (black body)_ illuminant.
-   When the CCT is followed by _(invalid)_, this means that the CCT figure is meaningless and wrong, because we are too far from either a daylight or a black body light spectrum. In this case, you are advised to use the _custom_ illuminant. The chromatic adaptation will still perform as expected (see the note below), so the _(invalid)_ tag only means that the current illuminant color is not accurately tied to the displayed CCT. This tag is nothing to be concerned about -- it is merely there to tell you to stay away from the daylight and planckian illuminants because they will not behave as you might expect.

The picker always sets the illuminant to _custom_, with sliders for hue and chroma. If the CCT readout shows _(daylight)_ or _(black body)_, you can switch to that illuminant. If [preferences > processing > auto-apply pixel workflow defaults](../../preferences-settings/processing.md#image-processing) is set to _display-referred (legacy)_ or _none_, and you activate _color calibration_, the module checks where the illuminant calculated from the camera's white balance sits using the two idealized spectra (daylight and black body) and chooses the most accurate spectrum model to use in its _illuminant_ parameter. The user-interface will change accordingly:

-   A temperature slider will be provided if the detected illuminant is close to a _D (daylight)_ or _Planckian (black body)_ spectrum, for which the CCT is meaningful.
-   Hue and chroma sliders in CIE 1976 Luv space are offered for the _custom_ illuminant, which allows direct selection of the illuminant color in a perceptual framework without any intermediate assumption.

---

**Note**: Internally, the illuminant is represented by its absolute chromaticity coordinates in CIE xyY color space. The illuminant selection options in the module are merely interfaces to set up this chromaticity from real-world relationships and are intended to make this process faster. It does not matter to the algorithm if the CCT is tagged _invalid_ -- this just means that the relationship between the CCT and the corresponding xyY coordinates is not physically accurate. Regardless, the color set for the illuminant, as displayed in the patch, will always be honored by the algorithm.

---

When switching from one illuminant to another, the module attempts to translate the previous settings to the new illuminant as accurately as possible. Switching from any illuminant to _custom_ preserves your settings entirely, since the _custom_ illuminant is a general case. Switching between other modes, or from _custom_ to any other mode, will not precisely preserve your settings from the previous mode due to rounding errors.

Other hard-coded _illuminants_ are available (see below). Their values come from standard CIE illuminants and are absolute. You can use them directly if you know exactly what kind of light bulb was used to illuminate the scene and if you trust your camera's input profile and reference (D65) coefficients to be accurate. Otherwise, see [_caveats_](#caveats) below.

## CAT tab controls

adaptation
: The working color space in which the module will perform its chromatic adaptation transform and channel mixing. The following options are provided:

: - _Linear Bradford (1985)_: This is accurate for illuminants close to daylight and is compatible with the ICC v4 standard, but produces out-of-gamut colors for more difficult illuminants.
: - _CAT16 (2016)_: This is the default option and is more robust in avoiding imaginary colors while working with large gamut or saturated cyan and purple. It is more accurate than the Bradford CAT in most cases.
: - _Non-linear Bradford (1985)_: This can sometimes produce better results than the linear version but is unreliable.
: - _XYZ_: This is the least accurate method and is generally not recommended except for testing and debugging purposes.
: - _none (bypass)_: Disable any adaptation and use the pipeline working RGB space.

: Note: if the _illuminant_ (below) is set to _from the white balance module_ or _as shot in camera_, this dropdown is grayed
out and CAT16 is used. You must set another illuminant before you can select an adaptation method.  

illuminant
: The type of illuminant assumed to have lit the scene. Choose from the following:

: - _same as pipeline (D50)_: Do not perform chromatic adaptation in this module instance but just perform channel mixing, using the selected _adaptation_ color space.
: - _CIE standard illuminant_: Choose from one of the CIE standard illuminants (daylight, incandescent, fluorescent, equi-energy, or black body), or a non-standard _LED light_ illuminant. These values are all pre-computed -- as long as your camera sensor is properly profiled, you can just use them as-is. For illuminants that lie near the Planckian locus, an additional _temperature_ control is also provided (see below).
: - _custom_: If a neutral gray patch is available in the image, the color of the illuminant can be selected using the [picker](../../darkroom/processing-modules/module-controls.md#pickers), or can be manually specified using hue and saturation sliders (in LCh perceptual color space). The color swatch next to the picker shows the color of the calculated illuminant used in the CAT compensation.
: - _as shot in camera_: Calculate the illuminant based on the white balance settings provided by the camera.
: - _from the white balance module_: Determine the illuminant using the values set in the _white balance_ module, following any changes made there. Since the illuminant is determined by _white balance_, _color calibration_'s illuminant sliders (temperature, hue, chroma) are hidden. This is the default for new scene-referred edits of color raw files. It needs [_prepare data for color calibration_](./white-balance.md#prepare-data-for-color-calibration) checked in _white balance_. Other illuminants usually disable most controls in _white balance_; see [set the illuminant once](../../overview/workflow/setting-white-balance.md#set-the-illuminant-once).

temperature
: Adjust the color temperature of the illuminant. Move the slider to the right to assume a more blue illuminant, which will make the white-balanced image appear warmer/more red. Move the slider to the left to assume a more red illuminant, which makes the image appear cooler/more blue after compensation.

: This control is only provided for illuminants that lie near the Planckian locus and provides fine-adjustment along that locus. For other illuminants the concept of "color temperature" doesn't make sense, so no temperature slider is provided.

: The temperature is not adjusted in a numerically uniform way (the same number of kelvins on each scroll or arrow-key press),
but rather using mireds, which is more perceptually uniform. For details, see [_temperature_](./white-balance.md#temperature)
in _white balance_.

hue
: For custom white balance, set the _hue_ of the illuminant color in LCh color space (derived from CIE Luv space).

chroma
: For custom white balance, set the _chroma_ (or saturation) of the illuminant color in LCh color space (derived from CIE Luv space).

gamut compression
: Most camera sensors are slightly sensitive to invisible UV wavelengths, which are recorded on the blue channel and produce "imaginary" colors. Once corrected by the input color profile, these colors will end up out of gamut (that is, it may no longer be possible to represent certain colors as a valid [R,G,B] triplet with positive values in the working color space) and produce visual artifacts in gradients. The chromatic adaptation may also push other valid colors out of gamut, at the same time pushing any already out-of-gamut colors even further out of gamut.
: _Gamut compression_ uses a perceptual, non-destructive, method to attempt to compress the chroma while preserving the luminance as-is and the hue as close as possible, in order to fit the whole image into the gamut of the pipeline working color space. One example where this feature is very useful is for scenes containing blue LED lights, which are often quite problematic and can result in ugly gamut clipping in the final image.

clip negative RGB from gamut
: Remove any negative RGB values (set them to zero). This helps to deal with bad black level as well as the blue channel clipping issues that may occur with blue LED lights. This option is destructive for color (it may change the hue) but ensures a valid RGB output no matter what. It should never be disabled unless you want to take care of the gamut mapping manually and understand what you are doing. In that case, use the _black level correction_ in the _exposure_ module to get rid of any negative RGB (RGB means light, which is energy, and which should always be a positive quantity), then increase the _gamut compression_ until no solid black patches remain in the image. Proper denoising may help getting rid of odd RGB values too. Note that this approach may still be insufficient to recover some deep and luminous shades of blue.

---

**Note 1**: It has been reported that some OpenCL drivers don't play well when negative RGB values are present in the pixel pipeline, because many pixel operators use logarithms and power functions (_filmic_, _color balance_, all the CIE Lab <-> CIE XYZ color space conversions), which are not defined for negative numbers. Although the inputs are sanitized before sensitive operations, it is not enough for some OpenCL drivers, which will output isolated `NaN` (Not a Number) values. These `NaN` values may be subsequently spread by local filters (blurring and sharpening operations, like _sharpness_, _local contrast_, _contrast equalizer_, _low pass_, _high pass_, _surface blur_, and _filmic_ highlights reconstruction), resulting in large black, gray or white squares.

In all these cases, you **must** enable the _clip negative RGB from gamut_ option in the _color calibration_ module.

**Note 2**: A common case for failure of the color algorithms in _color calibration_ (especially the gamut compression) is pixels that have a luminance value of 0 (Y channel of the CIE 1931 XYZ space), but non-zero chromaticity values (X and Z channels of the CIE 1931 XYZ space). This case is a numerical oddity that matches no physical reality (a pixel with no luminance should have no chromaticity either), will produce a division by zero in xyY and Yuv color spaces, and will create `NaN` RGB values as a result. This issue is **not** corrected inside _color calibration_ because it is a symptom of a bad input profiling and/or a bad black point level, and needs to be addressed manually either by adjusting the input color profile with the channel mixer or in the _exposure_ module's _black level correction_.

---

## CAT warnings

The chromatic adaptation in this module relies on a number of assumptions about the earlier processing steps in the pipeline in order to work correctly, and it can be easy to inadvertently break those assumptions in subtle ways. To help you to avoid these kinds of mistakes, the _color calibration_ module will show warnings in the following circumstances. All messages provide explanations via tooltips about the root cause and possible solutions; [_setting white balance_](../../overview/workflow/setting-white-balance.md) describes how the modules work together.

-   "white balance module error" / "white balance applied twice"

    If the _color calibration_ module is set up to perform chromatic adaptation but the _white balance_ module is not set
    to provide data scaled with the camera reference (D65) coefficients, warnings will be shown in both modules. These
    errors can be resolved by ticking the [_prepare data for color calibration_](./white-balance.md#prepare-data-for-color-calibration)
    checkbox in _white balance_, by setting the _white balance_ module to _camera reference_ mode, or by disabling
    chromatic adaptation in the _color calibration_ module. Chromatic adaptation may be disabled by turning the module off
    or by selecting _none (bypass)_ in the [_adaptation_](#adaptation) dropdown.
    Note that some sensors may require minor [corrections](#caveats) within the _white balance_ module, in which case these warnings can be ignored.

-   "white balance is not prepared for this illuminant" / "not prepared for color calibration's illuminant"

    If the illuminant is set to _from the white balance module_ in _color calibration_, but the required
    [_prepare data for color calibration_](./white-balance.md#prepare-data-for-color-calibration) is not checked in
    _white balance_, _color calibration_ falls back to the illuminant derived from camera metadata (normally used
    for _as shot in camera_). In this case, both modules will display a warning. To fix this, simply tick the checkbox;
    alternatively, if using the camera matrix [workaround](#caveats), switch to another illuminant. 

-   "double CAT applied" with multiple _color calibration_ instances

    If two or more instances of _color calibration_ have been created, each attempting to perform chromatic adaptation, an error will be shown on the second instance. This could be a valid use case (for instance where masks have been set up to apply different white balances to different non-overlapping areas of the image) in which case the warnings can be ignored. For most other cases, chromatic adaptation should be disabled in one of the instances to avoid double-corrections.

    By default, if an instance of the _color calibration_ module is already performing chromatic adaptation, each new instance you create will automatically have its adaptation set to _none (bypass)_ to avoid this "double-correction" error.

-   "white balance missing" in both modules

    If _white balance_ is disabled on a raw image, it is not possible to perform proper chromatic adaptation in _color calibration_.
    The fix is to enable _white balance_.

The chromatic adaptation modes in _color calibration_ can be disabled by either setting the [_adaptation_](#adaptation)
to _none (bypass)_ or setting the [_illuminant_](#illuminant) to _same as pipeline (D50)_ in the CAT tab.

These warnings are intended to prevent common and easy mistakes while using the automatic default presets in the module in a typical RAW editing workflow. When using custom presets and some specific workflows, such as editing film scans or JPEGs, these warnings can and should be ignored.

Advanced users can disable module warnings in [preferences > processing > show warning messages](../../preferences-settings/processing.md).

# channel mixing

The remainder of this module is a standard channel mixer, allowing you to adjust the output R, G, B, colorfulness, brightness and gray of the module based on the relative strengths of the R, G and B input channels.

Channel mixing is performed in the color space defined by the _adaptation_ control on the [CAT tab](#adaptation). For all practical purposes, these CAT spaces are particular RGB spaces tied to human physiology and proportional to the light emissions in the scene, but they still behave in the same way as any other RGB space. The use of any of the CAT spaces can make the channel mixer tuning process easier, due to their connection with human physiology, but it is also possible to mix channels in the RGB working space of the pipeline by setting the _adaptation_ to _none (bypass)_. To perform channel mixing in one of the _adaptation_ color spaces without chromatic adaptation, set the _illuminant_ to _same as pipeline (D50)_.

---

**Note**: The actual colors of the CAT or RGB primaries used for the channel mixing, projected to sRGB display space, are painted in the background of the RGB sliders, so you can get a sense of the color shift that will result from your altered settings.

---

Channel mixing is a process that defines a boosting/muting factor for each channel as a ratio of all the original channels. Instead of entering a single flat correction that ties the output value of a channel to its input value (for example, `R_output = R_input × correction`), the correction to each channel is dependent on the input of _all_ of the channels for each pixel (for example, `R_output = R_input × R_correction + G_input × G_correction + B_input × B_correction`). Thus a pixel's channels contribute to each other (a process known as "cross-talk") which is equivalent to rotating the primary colors of the color space in 3D. This is, in effect, digital simulation of physical color filters.

Although rotating primary colors in 3D is ultimately equivalent to applying a general hue rotation, the connection between the RGB corrections and the resulting perceptual hue rotation is not directly predictable, which makes the process non-intuitive. "R", "G" and "B" should be taken as a mixture of 3 lights that we dial up and down, not as a set of colors or hues. Also, since RGB tristimulus does not decouple luminance and chrominance, but is an additive lighting setup, the "G" channel is more strongly tied to human luminance perception than the "R" and "B" ones. All pixels have a non-zero G channel, which implies that any correction to the G channel is likely to affect all pixels.

The channel mixing process is therefore tied to a physical interpretation of the RGB tristimulus (as additive lights), which makes it well-suited for primary color grading and illuminant corrections, and blends the color changes smoothly. However, trying to understand and predict it from a perceptual point of view (luminance, hue and saturation) is going to fail and is discouraged.

---

**Note**: The "R", "G" and "B" labels on the channels of the color spaces in this module are merely conventions formed out of habit. These channels do not necessarily look "red", "green" and "blue", and users are advised against trying to make sense out of them based on their names. This is a general principle that applies to _any_ RGB space used in any application.

---

# R, G and B tabs

At its most basic level, you can think of the R, G and B tabs of the _color calibration_ module as a type of matrix multiplication between a 3x3 matrix and the input [R G B] values. This is in fact very similar to what a matrix-based ICC color profile does, except that the user can input the matrix coefficients via the darktable GUI rather than reading the coefficients from an ICC profile file.

```
┌ R_out ┐     ┌ Rr Rg Rb ┐     ┌ R_in ┐
│ G_out │  =  │ Gr Gg Gb │  X  │ G_in │
└ B_out ┘     └ Br Bg Bb ┘     └ B_in ┘
```

If, for example, you've been provided with a matrix to transform from one color space to another, you can enter the matrix coefficients into the _channel mixer_ as follows:

-   select the _R_ tab and then set the Rr, Rg & Rb values using the R, G and B input sliders
-   select the _G_ tab and then set the Gr, Gg & Gb values using the R, G and B input sliders
-   select the _B_ tab and then set the Br, Bg & Bb values using the R, G and B input sliders

By default, the mixing function in _color calibration_ just copies the input [R G B] channels straight over to the matching output channels. This is equivalent to multiplying by the identity matrix:

```
┌ R_out ┐     ┌ 1  0  0 ┐      ┌ R_in ┐
│ G_out │  =  │ 0  1  0 │   X  │ G_in │
└ B_out ┘     └ 0  0  1 ┘      └ B_in ┘
```

For a more intuitive understanding of how the mixing sliders on the R, G and B tabs behave, consider the following:

-   for the _R_ destination channel, adjusting sliders to the right will make the R, G or B areas of the image more "red". Moving the slider to the left will make those areas more "cyan".
-   for the _G_ destination channel, adjusting sliders to the right will make the R, G or B areas of the image more "green". Moving the slider to the left will make those areas more "magenta".
-   for the _B_ destination channel, adjusting sliders to the right will make the R, G or B areas of the image more "blue". Moving the slider to the left will make those areas more "yellow".

## R, G and B tab controls

The following controls are shown for each of the R, G and B tabs:

input R/G/B
: Choose how much the input R, G and B channels influence the output channel relating to the tab concerned.

normalize channels
: Select this checkbox to normalize the coefficients to try to preserve the overall brightness of this channel in the final image as compared to the input image.

# brightness and colorfulness tabs

The brightness and colorfulness (color saturation) of pixels in an image can also be adjusted based on the R, G and B input channels. This uses the same basic algorithm that the [_filmic rgb_](filmic-rgb.md) module uses for tone mapping (which preserves RGB ratios) and for mid-tones saturation (which massages them).

saturation algorithm
: This control allows you to upgrade the saturation algorithm to the new 2021 version, for edits produced prior to darktable 3.6 -- it will not appear for edits that already use the latest version.

## colorfulness tab controls

input R/G/B
: Adjust the color saturation of pixels, based on the R, G and B channels of those pixels. For example, adjusting the _input R_ slider will affect the color saturation of pixels containing a lot of "R" more than pixels containing only a small amount of "R".

normalize channels
: Select this checkbox to try to keep the overall saturation constant between the input and output images.

## brightness tab controls

input R/G/B
: Adjust the brightness of certain colors in the image, based on the R, G and B channels of those colors. For example, adjusting the _input R_ slider will affect the brightness of colors containing a lot of R channel much more than colors containing only a small amount of R channel. When darkening/brightening a pixel, the ratio of the R, G and B channels for that pixel is maintained, in order to preserve the hue.

normalize channels
: Select this checkbox to try to keep the overall brightness constant between the input and output images.

# gray tab

Another very useful application of _color calibration_ is the ability to mix the channels together to produce a grayscale output -- a monochrome image. Select the _gray_ tab, and set the R, G and B sliders to control how much each channel contributes to the brightness of the output. This is equivalent to the following matrix multiplication:

```
GRAY_out  =   [ r  g  b ]  X  ┌ R_in ┐
                              │ G_in │
                              └ B_in ┘
```

When dealing with skin tones, the relative weights of the three channels will affect the level of detail in the image. Placing more weight on R (e.g. [0.9, 0.3, -0.3]) will make for smooth skin tones, whereas emphasising G (e.g. [0.4, 0.75, -0.15]) will bring out more detail. In both cases the B channel is reduced to avoid emphasising unwanted skin texture.

## gray tab controls

input R/G/B
: Choose how much each of the R, G and B channels contribute to the gray level of the output. The image will only be converted to monochrome if the three sliders add up to some non-zero value. Adding more B will tend to bring out more details, adding more R will tend to smooth skin tones.

normalize channels
: Select this checkbox to try to keep the overall brightness constant as the sliders are adjusted.

# area color mapping

The area mapping feature is designed to help with [batch-editing](../../guides-tutorials/batch-editing.md) a series of images in an efficient way. In this scenario, you typically develop a single reference image for the whole batch and then copy&paste the development stack to all of the other images in the batch.

Unfortunately, the color temperature of the illuminating light often changes slightly between shots, even within the same series captured in the same conditions. This can be the result of a cloud passing by the sun in natural light, or a different ratio between colored bounce light and main light. Each image will still need some individual fine-tuning if you want a perfectly even look over the whole series, and this can be both time-consuming and frustrating.

Area color mapping allows you to define a target chromaticity (hue and chroma) for a particular region of the image (the control sample), which you then match against the same target chromaticity in other images. The control sample can either be a critical part of your subject that needs to have constant color, or a non-moving and consistently-lit surface over your series of images.

The mapping process consists of two steps.

## step 1: set the target

There are two ways of setting the target chromaticity for your control sample:

1. if you know or expect an arbitrary color for the control sample (for example, a gray card, a color chart, a product or a logo of a specified color), you can set its L, h and c values directly, in Lch derived from CIE Lab 1976 space,
2. if you simply want to match the development of your reference image, set the _area mode_ to _measure_, then enable the [picker](../../darkroom/processing-modules/module-controls.md#pickers) (to the right of the color patch) and draw a rectangle over your control sample. The _input_ column will then be updated with the L, h, c values of the control sample before the color correction, and the _target_ column will show the resulting L, h, c values of the control sample after the current calibration setting is applied.

If you reset the L, h, c values, the default value is a neutral color at 50% lightness (middle-gray) -- this can be useful to quickly set the average white balance of any image. If you want to match the control sample against neutral gray, you only need to reset the chroma slider because the lightness and hue settings have no effect on chromaticity for neutral grays.

Note that the target value is not reset when you reset the module itself, but is stored indefinitely in darktable's configuration and will be available on next launch as well as for the next image you develop. Additionally, the position of the selected rectangle is also stored for ease of use when applying the picked correction value to multiple similar images (see below under "match the target"), though you may redraw the rectangle if the position of the target object changes between images.

The _take channel mixing into account_ option lets you choose where the target is sampled. If disabled, the target color is measured immediately after the _CAT_ (Chromatic Adaptation Transform) step, which takes place before any channel mixing. This means that if you have a calibrated profile in effect within the channel mixer, this profile will be discarded. If enabled, the target color is measured after the _CAT_ and the channel mixing steps, including any calibrated profile. This is the recommended option for most use cases.

---

**Note**: If you are defining your target from a gray patch, you should know that the gray patch on color checkers is never entirely neutral. For example, Datacolor Spyder has a slightly warm gray (hue = 20°, chroma = 1.2) while X-Rite pre-2014 has a colder but more neutral gray (hue = 240°, chroma = 0.3) and X-Rite post-2014 is almost perfectly neutral (hue = 133°, chroma = 0.2). In general, it is not desirable to match the control sample against a perfectly neutral gray target, and it is actually wrong to do so when using gray cards and color checkers as a control sample.

---

## step 2 : match the target

When you open a new image, the _area mode_ is automatically reset to _correction_. Using the [picker](../../darkroom/processing-modules/module-controls.md#pickers) attached to the color patch, you can then directly reselect your control sample in the new image. The proper illuminant settings required for the control sample to match the memorized target chromaticity will be automatically computed, and the setting will be updated in the same operation.

The _take channel mixing into account_ option will need to be set the same as when the measurement of the target was performed to ensure consistent results. Note that the target matching only defines the illuminant settings used in the Chromatic Adaptation Transform -- it does not alter the channel mixer settings, since the calibration is handled in the color checker calibration tool. However, the channel mixer settings can be used or discarded in the computation of the illuminant settings, depending on this option.

This operation can be repeated as many times as you have images in your series with no further work.

## step 3: deactivate color mapping

The settings you configured in _step 1_ are "sticky" -- they will stay active until you manually turn them off by resetting _lightness_ to 50 and _chroma_ to 0. Until then, _every_ time you use this module (even after closing and restarting darktable), those settings will affect the results of an auto-whitebalance operation. To remind you that color mapping is active, especially while the section is collapsed, the heading will change from _area color mapping_ to _area color mapping (active)_ whenever _chroma_ is nonzero or _lightness_ is other than 50.

---

**Note**: Perfectly matching your control sample against the target chromaticity may still not yield a similar perceptual result, even if the numbers are exactly the same. The ratio of lightness between the control sample and its surrounding, as well as the color contrasts at play in the frame, will alter the perception of colors in ways that are very difficult to model. To build an intuition of this problem, see the [gray strawberries illusion](https://www.sciencealert.com/in-spite-of-what-your-eyes-tell-you-these-strawberries-aren-t-red).

---

# extracting settings using a color checker

Since the channel mixer is essentially an RGB matrix (similar to the [_input color profile_](./input-color-profile.md) used for RAW images) it can be used to improve the color accuracy of the input color profile by computing ad-hoc color calibration settings.

These computed settings aim to minimize the color difference between the scene reference and the camera recording in a given lighting situation. This is equivalent to creating a generic ICC color profile but here, the profile is instead stored as module settings that can be saved as presets or styles, to be shared and reused between images. Such profiles are meant to complement and refine the generic input profile but do not replace it.

This feature can assist with:

-   handling difficult illuminants, such as low [CRI](https://en.wikipedia.org/wiki/Color_rendering_index) light bulbs, for which a mere white balancing will never suffice,
-   digitizing artworks or commercial products where an accurate rendition of the original colors is required,
-   neutralizing a number of different cameras to the same ground-truth, in multi-camera photo sessions, in order to obtain a consistent base look and share the color editing settings with a consistent final look,
-   obtaining a sane color pipeline from the start, nailing white balance and removing any bounced-light color cast at once, with minimal effort and time.

## supported color checker targets

Users are not currently permitted to use custom targets, but a limited number of verified color checkers (from reputable manufacturers) are supported:

-   X-Rite / Gretag MacBeth Color Checker 24 (pre- and post-2014),
-   Datacolor SpyderCheckr 24 (pre- and post-2018),
-   Datacolor SpyderCheckr 48 (pre- and post-2018),
-   Datacolor SpyderCheckr Photo.

Users are discouraged from obtaining cheap, off-brand, color targets as color constancy between batches cannot possibly be asserted at such prices. Inaccurate color checkers will only defeat the purpose of color calibration and possibly make things worse.

IT7 and IT8 charts are not supported since they are hardly portable and not practical for use on-location for ad-hoc profiles. These charts are better suited for creating generic color profiles, undertaken using a standard illuminant, for example with [Argyll CMS](https://github.com/beku/Argyll-Releases).

---

**Note**: X-Rite changed the formula of their pigments in 2014 and Datacolor in 2018, which slightly altered the color of the patches. Both formulas are supported in darktable, but you should be careful to choose the correct reference for your target. If in doubt, try both and choose the one that yields the lowest average delta E after calibration.

---

## prerequisites

In order to use this feature you will need to take a test shot of a supported color checker chart, on-location, under appropriate lighting conditions:

-   frame the chart in the center 50% of the camera's field, to ensure that the image is free of vignetting,
-   ensure that the main light source is far enough from the chart to give an even lighting field over the surface of the chart,
-   adjust the angle between the light, chart and lens to prevent reflections and gloss on the color patches,
-   for the best quality profile you should capture an image with the appropriate brightness. To achieve this, take a few bracketed images (between -1 and +1 EV) of your color checker and load them into darktable, ensuring that all modules between _color calibration_ and _output color profile_ are disabled. Choose the image where the white patch has a brightness L of 94-96% in CIE Lab space or a luminance Y of 83-88% in CIE XYZ space (use the [global color picker](../utility-modules/darkroom/global-color-picker.md)). This step is not strictly necessary -- alternatively you can take a single image and apply the exposure compensation as recommended in the profile report.

If the lighting conditions are close to a standard D50 to D65 illuminant (direct natural light, no colored bounced light), the color checker shot can be used to produce a generic profile that will be suitable for any daylight illuminant with only a slight adjustment of the white balance.

If the lighting conditions are peculiar and far from standard illuminants, the color checker shot will be only usable as an ad-hoc profile for images taken in the same lighting conditions.

## usage

The settings used in _color calibration_ depend on the chosen CAT space and on any color settings defined earlier in the pipe within the _white balance_ and _input color profile_ modules. As such, the results of the profiling (e.g. the RGB channel mixing coefficients) are valid only for a rigid set of _CAT space_, _white balance_ and _input color profile_ settings. If you wish to create a generic style with your profile, don't forget that you will need to include the settings from these modules as well.

Use the following process to create your profile preset/style:

1. Enable the [_lens correction_](./lens-correction.md) module to correct any vignetting that might mislead the calibration,
2. On the bottom of the _color calibration_ module, click on the arrow near the _calibrate with a color checker_ label, to show the controls,
3. Pick the correct model and manufacturer of your color checker from the _chart_ drop-down,
4. In the image preview, an overlay of the chart's patches will appear. Drag the corners of the chart so that they match the visual references (dots or crosses) around the target, to compensate for any perspective distortion,
5. Click the _refresh_ button to compute the profile,
6. Check the _Profile quality report_. If it is _good_, you can click on the _validation_ button. If not, try changing the optimization strategy and refresh the profile again.
7. Save the profile in a preset or style, or simply copy & paste the module settings to all of the images taken under the same lighting conditions, from within the lighttable view or filmstrip.

---

**Note**: You don't _need_ to use the standard matrix in the _input color profile_ module when performing a calibration, but be aware that the _as shot in camera_ default white balance will not work properly with any other profile, and that you will need to always use the same input profile whenever you reuse such calibration settings.

---

## reading the profile report

The profile report helps you to assess the quality of the calibration. The settings in _color calibration_ are only a "best fit" optimization and will never be 100% accurate for the whole color spectrum. We therefore need to track "how inaccurate" it is in order to know whether we can trust this profile or not.

Bad profiles can happen and will do more harm than good if used.

### delta E and the quality report

The [CIE delta E 2000](https://en.wikipedia.org/wiki/Color_difference#CIEDE2000) (ΔE) is used as a perceptual metric of the error between the reference color of the patches and the color obtained after each step of calibration:

-   ΔE = 0 means that there is no error -- the obtained color is exactly the reference color. Unfortunately, this will never happen in practice.
-   ΔE = 2.3 is defined as the Just Noticeable Difference (JND).
-   ΔE < 2.3 means that the average observer will not be able to tell the difference between the expected reference color and the obtained color. This is a satisfactory result.
-   ΔE > 2.3 means that the color difference between the expected reference and the obtained color is noticeable for the average observer. This is unsatisfactory but sometimes unavoidable.

The quality report tracks the average and maximum ΔE at the input of the module (before anything is done), after the chromatic adaptation step (white balance only), and at the output of the module (white balance and channel mixing). At each step, the ΔE should be lower than at the previous step, if everything goes as planned.

### profile data

The data generated by the profiling process comprises the RGB 3×3 matrix and the detected illuminant. These are expressed in the CAT _adaptation_ space defined in the _CAT_ tab and are provided in case you want to export these coefficients to other software. If the detected illuminant is _daylight_ or _black body_, the matrix should be fairly generic and reusable for other _daylight_ and _black body_ illuminants with the addition of a small white balance adjustment.

### normalization values

These are the settings that you should define, as-is, for the _exposure_ and _black level correction_ parameters in the [_exposure_](./exposure.md) module, in order to obtain the lowest possible error in your profile. This step is optional and is useful only when the utmost precision is required, but beware that it can produce negative RGB values that will be clipped at various points in the pipeline.

### overlay

![color checker](./color-calibration/color-checker.png#w75)

The chart overlay displays a disc in the center of each color patch, which represents the expected reference value of that patch, projected into the display RGB space. This helps you to visually assess the difference between the reference and the actual color without having to bother with ΔE values. This visual clue will be reliable only if you set the _exposure_ module as instructed in the _normalization values_ of the profile report.

Once the profile has been calibrated, some of the square patches will be crossed in the background by one or two diagonals:

-   patches that are not crossed have ΔE < 2.3 (JND), meaning they are accurate enough that the average observer will be unable to notice the deviation,
-   patches crossed with one diagonal have 2.3 < ΔE < 4.6, meaning that they are mildly inaccurate,
-   patches crossed with two diagonals have ΔE > 4.6 (2 × JND), meaning that they are highly inaccurate.

This visual feedback will help you to set up the optimization trade-off to check which colors are more or less accurate.

## enhancing the profile

Because any calibration is merely a "best fit" optimization (using a weighted least-squares method) it is impossible to have all patches within our ΔE < 2.3 tolerance. Some compromise will therefore be required.

The _optimize for_ parameter allows you to define an optimization strategy that attempts to increase the profile accuracy in some colors at the expense of others. The following options are available:

-   _none_: Don't use an explicit strategy but rely on the implicit strategy defined by the color checker manufacturer. For example, if the color checker has mostly low-saturation patches, the profile will be more accurate for less-saturated colors.
-   _neutral colors_: Give priority to grays and less-saturated colors. This is useful for desperate cases involving cheap fluorescent and LED lightings, having low CRI. However, it may increase the error in highly-saturated colors more than not having any profile.
-   _saturated colors_: Give priority to primary colors and highly-saturated colors. This is useful in product and commercial photography, to get brand colors right.
-   _skin and soil colors_, _foliage colors_, _sky and water colors_: Give priority to the chosen hue range. This is useful if the subject of your images is clearly defined and has a typical color.
-   _average delta E_: Attempt to make the color error uniform across the color range and minimize the average perceptual error. This is useful for generic profiles.
-   _maximum delta E_: Attempt to minimize outliers and large errors, at the expense of the average error. This can be useful to get highly saturated blues back into line.

No matter what you do, strategies that favor a low average ΔE will usually have a higher maximum ΔE, and vice versa. Also, blues are always the more challenging color range to get correct, so the calibration usually falls back to protecting blues at the expense of everything else, or everything else at the expense of blues.

The ease of obtaining a proper calibration depends on the quality of the scene illuminant (daylight and high CRI illuminants should always be preferred), the quality of the primary _input color profile_, the _black point compensation_ set in the _exposure_ module, but first and foremost on the mathematical properties of the camera sensor's filter array.

## profile checking

It is possible to use the _color space check_ button (first on the left, at the bottom of the module) to perform a single ΔE computation of the color checker reference against the output of the _color calibration_ module. This can be used in the following ways:

1. To check the accuracy of a profile calculated in particular conditions against a color checker shot in different conditions.
2. To evaluate the performance of any color correction performed earlier in the pipe, by setting the _color calibration_ parameters to values that effectively disable it (CAT _adaptation_ to _none_, everything else set to default), and just use the average ΔE as a performance metric.

# caveats

The ability to use standard CIE illuminants and CCT-based interfaces to define the illuminant color depends on sound default values for the standard matrix in the _input color profile_ module as well as reasonable RGB coefficients in the _white balance_ module.

Some cameras, most notably those from Olympus and Sony, have unexpected white balance coefficients that will always make the detected CCT invalid even for legitimate daylight scene illuminants. This error most likely comes from issues with the standard input matrix, which is taken from the Adobe DNG Converter.

It is possible to alleviate this issue, if you have a computer screen calibrated for a D65 illuminant, using the following process:

1. Display a white surface on your screen, for example by opening a blank canvas in any photo editing software you like.
2. Take a blurry (out of focus) image of that surface with your camera, ensuring that you don't have any "parasite" light in the frame, you have no clipping, and are using an aperture between f/5.6 and  f/8.
3. Open the image in darktable.
4. Make sure _color calibration_ is disabled. This is to ensure that all _white balance_ controls are enabled.
5. Untick _prepare data for color calibration_. The coefficients you will produce by following these
   steps will replace the reference coefficients, so _input color profile_ must not replace them. For background
   information, see [the role of input color profile](../../overview/workflow/setting-white-balance.md#the-role-of-input-color-profile).   
6. Extract the white balance by using the [picker](../../darkroom/processing-modules/module-controls.md#pickers) tool in the _white balance_ module on the center area of the image (non-central regions might be subject to chromatic aberrations). This will
   generate a set of 3 RGB coefficients.
7. [Save a preset](../../darkroom/processing-modules/presets.md#creating-and-editing-presets) for the _white balance_ module with these coefficients and auto-apply it to any color RAW image created by 
   the same camera.
8. Turn on _color calibration_, set the illuminant to _as shot in camera_, and save it as a preset, auto-applying it just like the _white balance_ preset from the previous step.

When using these presets, do not modify the _white balance_ module. If the image has a cast, correct it in _color
calibration_, for example by picking from a known neutral surface.

If you already used this method before darktable 5.8, the _white balance_ preset you created will be converted
automatically. However, you should still create a preset for _color calibration_. The new default illuminant
is _from the white balance module_. When _prepare data for color calibration_ is unchecked, it falls back to
reading coefficients from the image metadata (e.g. Exif), but the illuminant dropdown is not updated automatically.
Also, the controls of _white balance_ do not lock like they do when _as shot in camera_ is selected manually.
By creating a preset, you not only make it easier to see what _color calibration_ does, but you also ensure
_white balance_ is locked, so you don't modify the calibrated coefficients by accident.

Using the workaround will trigger some [warnings](#cat-warnings), which you can safely ignore.
