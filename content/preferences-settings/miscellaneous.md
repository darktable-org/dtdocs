---
title: miscellaneous
id: miscellaneous
weight: 110
---

# interface

show splash screen at startup
: When activated, darktable will display a splash screen indicating progress loading and initializing its code and data and scanning for updated XMP sidecars until it is ready to display its main window. When disabled, darktable displays nothing until loading is complete and it can display the lighttable -- or darkrooom, if invoked with a single filename on the command line (default on).

show welcome screen on next run
: When activated, the _Welcome_ setup pages will be shown the next time darktable is started (default on, but is set to off after the welcome pages are shown).

load default shortcuts at startup
: When launching the application, darktable loads default shortcuts first, and then loads user-defined shortcuts on top. This allows default shortcuts to be overridden with a new action but prevents them from being deleted (since the deleted shortcut will be automatically reloaded on the next restart). Deactivate this preference to stop loading default shortcuts on startup -- only load the user-defined ones (including any defaults that you have not subsequently deleted or overridden). This makes deletion easier but also means that you will not benefit from new shortcuts added in future versions without first re-enabling this preference (default on).

scale slider step with min/max
: When activated, the default step-size, when altering sliders, will depend on the current min/max values for that slider (default on).

marker shape
: Select the shape of the slider marker from triangle, circle, diamond or bar (default triangle).

automatically update module name
: If enabled, darktable will automatically update the module name to match a preset name or preset instance name, if present (default on).

sort built-in presets first
: Choose how the presets menu is sorted. If this option is enabled, built-in presets are shown first. If the option is disabled, user presets are shown first (default on).

mouse wheel scrolls modules side panel by default
: When enabled, the mouse wheel scrolls side panels by default and Ctrl+Alt+wheel scrolls data entry fields. When disabled, this behavior is reversed (default off). 

enable touchpad gestures in darkroom
: When enabled, use two-finger touchpad gestures in darkroom for panning (two-finger touchpad scrolling) and pinch-to-zoom. When disabled, touchpad gestures are ignored and darkroom uses only the mouse scrolling behavior for zooming in and out (default on).

constrain darkroom zoom between screen fit and 100%
: When enabled, limits scroll-wheel and pinch-to-zoom in the darkroom to the range between screen fit (zoom out) and 100% (zoom in). Hold _Ctrl_ while zooming to temporarily lift the limit and zoom beyond 100%. When disabled, zoom is never constrained and the additional _Ctrl_ key press is not needed to zoom beyond 100% (default on).

always show panels' scrollbars
: Defines whether the panel scrollbars should be always visible or activated only depending on the panel content (default on). (needs a restart) 

duration of the ui transitions in ms
: Defines how long modules and other ui elements will take to transition between states (expand/collapse). Set to 0 to disable animation (default 250ms).

auto-scroll filmstrip to center on selected image
: When enabled, the filmstrip in culling mode and in the darkroom automatically scrolls to center on the selected image (default on).

position of the scopes module
: Choose whether to show the [scopes](../module-reference/utility-modules/shared/scopes.md) module in the left or right panel (default right). (needs a restart)

method to use for getting the display profile
: Choose how darktable obtains the display profile on Linux. This option only matters where darktable converts images to the display profile itself: on Linux with X11, and on Linux with a Wayland compositor that does not support color management (see [display profile](../special-topics/color-management/display-profile.md)).
: With the default setting “all”, darktable queries both the xatom of the X display server and the colord system service. Set this option to “xatom” or “colord” to enforce one method if the two give different results. With Wayland, only colord provides a profile. You can run the [darktable-cmstest](../special-topics/program-invocation/darktable-cmstest.md) binary (X11 only) to examine your color management subsystem.
: This option has no effect on Windows, where darktable takes the profile that Windows assigns to the monitor, and on macOS, where the system converts the colors itself.

convert to the display profile in darktable
: On Linux with a Wayland compositor that supports color management, and on macOS, darktable passes its images to the color management of the system, which allows it to show them in wide gamut and HDR. Enable this option to convert images to the display profile in darktable instead. Use it only as a workaround for compositor or driver bugs (default off).
: On Linux with X11, and on Windows, darktable always converts images itself, and this option has no effect.

display profile file
: Set the absolute path of an ICC profile that darktable uses as the display profile for the main window and the second darkroom window, instead of the profile it gets from the system. Use this option if the system does not provide the right profile for your monitor. If the field is empty, or the file is not a readable RGB profile, darktable uses the profile from the system and shows a message.
: This option only has an effect where darktable converts images to the display profile itself: on Linux with X11, on Linux with a Wayland compositor that does not support color management, and on Windows (see [display profile](../special-topics/color-management/display-profile.md)).
: Do not use this option on Windows with automatic color management or HDR turned on, or on macOS together with _convert to the display profile in darktable_. There, the system converts darktable's output again, so the colors are converted twice and shown incorrectly.

order or exclude MIDI devices
: Semicolon-separated list of device-name fragments. If matched, load the MIDI device at the id given by the location in the list. If preceded by "-", prevent the matched device from loading. You can also add encoding and number of knobs. For example "BeatStep:63:16". Please see [MIDI device support](../special-topics/midi-device-support.md#troubleshooting-and-configuration) for more information.

# tags

omit hierarchy in simple tag lists
: When exporting images any hierarchical tags are also added as a simple list of non-hierarchical tags to make them visible to some other programs. When this option is checked darktable will only include the last part of the hierarchy and ignore the rest. So `foo|bar|baz` will only add `baz`. 

# shortcuts with multiple instances

It is possible to create multiple instances of many processing modules. In this scenario it is not always obvious which instance should be controlled by keyboard shortcut operations. The following options control rules that are applied (in order) to decide which module instance keyboard shortcuts should be applied to.

These rules are also used when clicking and dragging on the scopes module to change exposure.

prefer focused instance
: If an instance has focus, apply the shortcut to that instance and ignore any other rules. Note that this option does not impact blending shortcuts, which are always applied to the focused instance (default on).

prefer expanded instances
: If instances of the module are expanded, ignore collapsed instances (default off).

prefer enabled instances
: After applying the above rule, if remaining instances of the module are active, ignore inactive instances (default off).

prefer unmasked instances
: After applying the above rules, if remaining instances of the module are unmasked, ignore masked instances (default off).

selection order
: After applying the above rules, apply the shortcut to the first or last instance remaining (default "last instance").

# map / geolocalization view

pretty print the image location
: Show a more readable representation of the geo-location in the [image information](../module-reference/utility-modules/shared/image-information.md) module (default on). 

# slideshow view

waiting time before each image in slideshow
: The number of seconds before displaying the next image (default 5) in the [slideshow view](../slideshow/_index.md).
