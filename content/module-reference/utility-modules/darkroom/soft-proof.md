---
title: soft proof
id: soft-proof
---

View your image rendered using a selected color profile.

Click the ![soft proof](./soft-proof/soft-proof-icon.png#icon) icon to activate the soft proof display mode on your image. This allows you to preview your image rendered using a printer profile to see how colors will end up on the final print. You can also activate soft proof with the keyboard shortcut Ctrl+S. A message “soft proof" on the bottom left of your image tells you that you are in soft proof display mode.

Soft proof applies to the image in the main darkroom window only. The second darkroom window always shows the image without soft proof -- the _second preview window color assessment_ option below only switches it to color assessment mode.

Soft proof shows the image as it would be exported with the softproof profile. With an HDR (PQ or HLG) softproof profile, tone mappers that follow the output peak map the highlights to the peak of that profile, so you can check an HDR export on screen (see [HDR output](../../../special-topics/color-management/hdr-output.md)).

Right-click on this icon, the [gamut check](./gamut.md) icon or the second darkroom window icon to open a dialog with the following options:

second preview window color assessment
: Show the image in the second darkroom window in [color assessment](./color-assessment.md) mode.

softproof profile
: Set the color profile for soft proofing. Typically these profiles are supplied by your printer or generated during printer profiling.

softproof intent
: Set the rendering intent used to convert the image to the softproof profile (default perceptual). See [rendering intent](../../../special-topics/color-management/rendering-intent.md) for a list of available options.

black point compensation
: Adapt the black point of the image to the black point of the softproof profile (default on). This keeps shadow detail that would otherwise be clipped when the profile cannot reproduce a deep black, as is common for printer profiles.

histogram profile
: Set the color profile used by the [scopes](../shared/scopes.md) and the [global color picker](./global-color-picker.md). While soft proof or gamut check is active, the scopes and the color picker always use the softproof profile, regardless of this setting.

---

**Note:** darktable reads the profiles offered for _softproof profile_ and _histogram profile_ from `$DARKTABLE/share/darktable/color/out` (where `$DARKTABLE` represents darktable's installation directory) and from `color/out` in the darktable [configuration directory](../../../preferences-settings/config-directory.md). These `color/out` directories are not created by the darktable install; if you need to use one, you must create it yourself.

---

**Note:** In darktable 5.6 and earlier, the display profile was set in this dialog. darktable now takes it from the system. See [display profile](../../../special-topics/color-management/display-profile.md) for more information.

---
