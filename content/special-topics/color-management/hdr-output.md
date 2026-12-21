---
title: HDR output
id: hdr-output
weight: 50
---

darktable can export images to high dynamic range formats and can show the image in HDR while you edit it on some platforms. This section gives an overview and links to the details.

# HDR profiles

An image becomes an HDR image when you export it with an HDR profile. The [_output color profile_](../../module-reference/processing-modules/output-color-profile.md#hdr-output) module and the [_export_](../../module-reference/utility-modules/shared/export.md) module offer four of them: _PQ Rec2020_, _PQ P3_, _HLG Rec2020_ and _HLG P3_.

PQ and HLG are the two transfer functions for HDR images:

PQ (perceptual quantizer)
: Encodes absolute brightness up to 10000 nits. darktable places the brightest highlights at the _PQ peak_ set in the [_export_](../../module-reference/utility-modules/shared/export.md#global-options) module (default 1000 nits).

HLG (hybrid log-gamma)
: Encodes brightness relative to the screen. darktable converts HLG for a nominal 1000 nit display, so the brightest highlights reach 1000 nits.

In both cases darktable places the white of an SDR image at the HDR "reference white" of 203 nits, so that mid-tones look as bright as in an SDR export. The room above reference white is the _headroom_ of the output. With the default PQ peak of 1000 nits, the headroom is about 4.9 times reference white.

# file formats

To keep their brightness and color, export HDR images in a format that can carry them with enough precision: 10-bit or higher AVIF, HEIF or JPEG XL, or 16-bit PNG. These formats also record that the image is HDR, so that HDR screens and viewers show it correctly. See [_output color profile_](../../module-reference/processing-modules/output-color-profile.md#hdr-output) and [_PQ peak_](../../module-reference/utility-modules/shared/export.md#global-options) for details.

# tone mapping

The [_AgX_](../../module-reference/processing-modules/agx.md#hdr-output) and [_sigmoid_](../../module-reference/processing-modules/sigmoid.md) tone mappers adapt to the headroom of the output: shadows and mid-tones keep their SDR brightness, and only the highlights extend up to the peak. A single edit can therefore be exported to SDR, HLG and PQ without changes.

New instances of these modules do this automatically. Edits made before darktable supported HDR output keep their SDR white until you tick _follow output peak_ in the module.

The other [tone mappers](../../overview/workflow/tone-mapping.md), such as _filmic rgb_ and _spektrafilm_, do not adapt to the headroom of the output. They keep their white at reference white, so their highlights are no brighter in an HDR export than in an SDR export.

# viewing HDR in darktable

Whether darktable shows the image in HDR while you edit depends on the platform (see [display profile](./display-profile.md)):

- On Linux with a Wayland compositor that supports color management and an HDR display, and on macOS with a screen that supports extended dynamic range (EDR), the image in the darkroom and in the slideshow can be shown in HDR. Thumbnails and the rest of the interface are always shown in SDR.
- On Linux with X11, and on Windows, the image is shown in SDR. You can still export HDR images.

On an HDR screen, AgX and sigmoid map the highlights in the darkroom to the peak of the output color profile of the image, not to the peak of the screen, so that the darkroom shows the image as it will be exported. With the default sRGB output profile, they map the image to SDR. With a PQ or HLG output profile, they map it up to the peak of that profile, unless the screen shows less. This only applies to instances that follow the output peak. darktable does not limit the image itself to the peak of the output profile: without one of these tone mappers, or with one that does not follow the output peak, highlights can show brighter than SDR white on an HDR screen even when the output profile is sRGB. To check an HDR export, select an HDR profile in the _output color profile_ module, or use [soft proof](../../module-reference/utility-modules/darkroom/soft-proof.md) or [gamut check](../../module-reference/utility-modules/darkroom/gamut.md) with an HDR profile.

# command line

When you export with [`darktable-cli`](../program-invocation/darktable-cli.md), set the peak of PQ output with `--pq-peak`.
