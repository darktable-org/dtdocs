---
title: overview
id: overview
weight: 10
---

 darktable employs a fully color managed workflow:

- Input color specifications are taken from embedded or user-supplied ICC profiles or (in the case of raw files) from a library of camera-specific color matrices.

- darktable automatically takes the display profile of your monitor from the system (if properly configured) for accurate on-screen color rendition. Multiple-screen setups are fully supported as long as the system knows the correct profile for each monitor (on X11, a system service like colord must be in place and properly configured to inform darktable). On Wayland compositors that support color management and on macOS, darktable can show the image in wide gamut and HDR. See [display profile](./display-profile.md) for details.

- Output files can be encoded in one of darktable's built-in profiles, including sRGB and Adobe RGB, or into a color space supplied by the user as an ICC profile. HDR profiles (PQ and HLG) produce HDR images -- see [HDR output](./hdr-output.md).
