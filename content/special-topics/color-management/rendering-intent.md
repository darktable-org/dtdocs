---
title: rendering intent
id: rendering-intent
weight: 40
---

If rendering with LittleCMS2 is activated (see [rendering method](./rendering-method.md)) you can define how to handle out-of-gamut colors when converting between color spaces. A selection box in the [export](../../module-reference/utility-modules/shared/export.md) and [_output color profile_](../../module-reference/processing-modules/output-color-profile.md) modules gives you a choice of the following rendering intents. The [soft proof](../../module-reference/utility-modules/darkroom/soft-proof.md) settings offer the same choice for the conversion to the softproof profile, whichever rendering method is set. The conversion to the display does not use these settings: darktable uses the relative colorimetric intent. Where darktable passes the image to a Wayland compositor (see [display profile](./display-profile.md)), the compositor uses the relative colorimetric intent if it supports it, and the perceptual intent otherwise.

perceptual 	
: Best suited to photographs as it maintains the relative position of colors. This is usually the best choice.

relative colorimetric 	
: Out-of-gamut colors are converted to colors having the same lightness, but different saturation. Other colors remain unmodified.

saturation 	
: Saturation is retained but lightness is slightly changed.

absolute colorimetric 	
: Keep the white point. 
