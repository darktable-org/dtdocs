---
title: display profile
id: display-profile
weight: 20
---

 For darktable to faithfully render colors on screen it needs to find the correct display profile for your monitor. In general this requires your monitor to be properly calibrated and profiled, and it needs the profile to be correctly installed on your system. darktable takes the display profile from the system. Install the profiles of your monitors in your operating system, and use [soft proof](../../module-reference/utility-modules/darkroom/soft-proof.md) to preview how an image will look on another display or in print. If the system does not provide the right profile, you can set a profile file with the _display profile file_ option in [preferences > miscellaneous](../../preferences-settings/miscellaneous.md#interface).

How darktable obtains the display profile and shows the image depends on the platform:

Linux (X11)
: darktable queries your X display server's xatom as well as the system service colord (if available) for the right profile, and converts the image to that profile itself. If required you can enforce a specific method in [preferences > miscellaneous](../../preferences-settings/miscellaneous.md). The image is not shown in HDR.

Linux (Wayland)
: If the compositor supports color management, darktable passes its images to the compositor, which converts them for display on the screen. The image in the darkroom (including snapshots and the second window) and in the slideshow can then be shown in wide gamut and, on an HDR display, in HDR.
: The rest of the interface, including thumbnails, culling and full preview, is shown as sRGB.
: If the compositor does not manage the colors of the window, darktable converts the image to the display profile itself, which it gets from colord, as on X11. This is also the case in GNOME while HDR is turned off in the display settings.

macOS
: darktable passes its images to macOS, which converts them for display on the screen. The image in the darkroom (including snapshots and the second window) and in the slideshow is shown in wide gamut and, on screens with extended dynamic range (EDR), such as the XDR displays of MacBook Pros, in HDR.
: The rest of the interface, including thumbnails, culling and full preview, is shown as sRGB.

Windows
: darktable uses the profile that Windows assigns to the monitor and converts the image to that profile itself. If Windows reports no profile, as with automatic color management or HDR turned on, darktable uses sRGB. The image is not shown in HDR on screen, but you can still export HDR images (see [_output color profile_](../../module-reference/processing-modules/output-color-profile.md#hdr-output)).

On an HDR screen, the _AgX_ and _sigmoid_ tone mappers map the highlights in the darkroom to the peak of the [_output color profile_](../../module-reference/processing-modules/output-color-profile.md) of the image, not to the peak of the screen. See [HDR output](./hdr-output.md#viewing-hdr-in-darktable) for details.

Two settings in [preferences > miscellaneous](../../preferences-settings/miscellaneous.md) change this behavior:

- _display profile file_ allows you to set an ICC profile file that darktable uses as the display profile instead of the profile from the system.
- _convert to the display profile in darktable_ stops darktable from passing its images to the color management of the system. Use this only as a workaround for compositor or driver bugs.

To investigate your display profile configuration you can run the [`darktable-cmstest`](../program-invocation/darktable-cmstest.md) binary (Linux with X11 only) which prints out useful information (e.g. profile name per-monitor) and tells you if the system is correctly configured. You can also start darktable with `darktable -d control` to see which display profile darktable uses and where it comes from, and whether darktable passes the image to the color management of the system ("native") or converts it itself ("cairo").

Bear in mind that high-tier consumer-grade screens usually don't need a user-made display profile unless you need to perform soft-proofing with professional expectations, since they are properly calibrated to sRGB in the factory.

A poorly-made display profile will be more harmful than sticking to the default sRGB profile, since the default might be slightly inaccurate but will at least be reliable. Advanced and professional users are advised to proceed with the production of custom display profiles only if they have the training to assess the quality of the resulting profile and understanding of the profiling options.
