---
title: copy and paste
id: copy-paste
---

Copying and pasting edits between images is available in multiple views. In the lighttable, the [history stack](../lighttable/history-stack.md) module provides buttons for these operations; the keyboard shortcuts listed below can also be used. In other views, such as the darkroom, copying and pasting is done through keyboard shortcuts.


copy (`Ctrl+c`)
: Copy the complete history stack from the selected image, including the module order. If more than one image is selected, the history stack is taken from the image that was selected first.

: Information relating to internal display encoding and mask management is considered unsafe to automatically copy to other images and is therefore not included in this operation.

: The following modules are excluded by default from the _copy_ operation:

: - [_orientation_](../../processing-modules/orientation.md)
: - [_lens correction_](../../processing-modules/lens-correction.md)
: - [_raw black/white point_](../../processing-modules/raw-black-white-point.md)
: - [_rotate pixels_](../../processing-modules/rotate-pixels.md)
: - [_scale pixels_](../../processing-modules/scale-pixels.md)
: - [deprecated modules](../../../darkroom/processing-modules/deprecated.md)

: If you wish to include these modules use _selective copy_ or _selective paste_.

selective copy (`Ctrl+shift+c`)
: Copy parts of the history stack from the selected image. A dialog appears, from which you can select which history stack items you want to copy.

: For any module, you may also choose to "reset" that module's parameters -- this will cause the module to be copied but with all controls set to their initial (default) state (as if you had clicked the module reset button). Double-click a history item to copy only that item and immediately close the dialog.

: You can also choose to include or exclude the module order during copying. 

: If more than one image is selected, the history stack is taken from the image that was selected first.

paste (`Ctrl+v`)
: Paste all items of a copied history stack onto all selected images, preserving the existing history stack by appending the edits. If _selective copy_ was used to copy selected modules, only those modules are pasted. 

: Pasting is always performed from the current state of the source image. If you change modules in the source image after copying and then paste, the  changed (most recent) settings will be pasted.

selective paste (`Ctrl+shift+v`)
: Paste parts of a copied history stack onto all selected images. As with _selective copy_, a dialog appears from which you may choose items to paste (or _reset_) from the copied history stack. Choose to _append_ or to _overwrite_ the history stack of the target image(s).

: You can also choose to include or exclude the module order during pasting.

: A copied history stack can have multiple instances of the same module (with identical or different instance names) and pasting behaves differently for these entries depending on whether you use _overwrite_ or _append_:

: - _overwrite_ deletes the history of the destination image before adding every module instance from the copied history stack. Choosing _select all_ in both the _selective copy..._ and _selective paste..._ dialogs will precisely duplicate the copied history stack to the destination image(s) (including any duplicate occurrences).

: - _append_ takes each module from the copied history stack and if there is a module in the destination image with the same name, it is replaced and added to the top of the history stack. If there is no such module, a new instance will be created and added to the top of the history stack. If a module has multiple instances in either history stack, only the last occurrence of that module will be added.

: Combining selective and plain operations: _plain_ copy followed by _selective_ paste will offer all modules, even
those excluded from plain copy. Similarly, _selective_ copy followed by _plain_ paste will transfer the settings of
all selected modules, even those normally excluded from plain paste. 

sync the last change to all selected images (`Ctrl+x`)

: Only available in the darkroom through its keyboard shortcut.

: Sync the module that was changed last from the active (open) image to all selected images: Select multiple images and apply an edit to the opened image. Hit `Ctrl+x`: The last changed module is synced from the currently open image to all selected images (you can also do the edit first and then select the images to sync the change to).

copying, pasting and syncing white balance

: An image's white balance is usually controlled via two modules in darktable:
[_white balance_](../../processing-modules/white-balance.md) and [_color calibration_](../../processing-modules/color-calibration.md). _color calibration_ can
always be copied and pasted: the settings for chromatic adaptation (which define effective, final white balance, including
the option to take the illuminant from the _white balance_ module), the channel mixing coefficients, the gray mixing
coefficients, per-channel saturation values are all unambiguously defined. _white balance_, on the other hand, is
special, as it may work in a number of modes. For example, RGB coefficients set manually or picked from an image are
absolute values, and, for raw images, are specific to the camera. The same multipliers are safe to copy between non-raw
images, as long as the source and target use the same color space. Although all modes are applied via coefficients,
there are two that are bound to _intent_: "as shot" and "camera reference". For example, even though the RGB
coefficients a camera recorded in the metadata can differ wildly between an overcast day and a scene lit by candlelight,
the "as shot" mode tells darktable to read the coefficients from the metadata, and apply them to the image. The same is
true for "camera reference": the _intent_ is to use coefficients derived from the camera profile matrix, and that intent
is safe to transfer, even between models. When white balance in one of these modes is copied, the _mode_ is transferred,
and the _target_ image's own coefficients (recorded in its metadata or derived from its camera profile matrix) are applied.

: Beginning with version 5.8, under certain conditions, darktable will allow copying and pasting settings of the
_white balance_ module between images using the plain copy and paste operations. The rules for needing _selective_ mode
or not are:
: - _Plain_ copy and paste work in the following cases: between color raw images of the _same_ camera model, and between
non-raw images. In the latter case, the operation only makes sense if color spaces are identical (for example, between
sRGB JPGs, PNGs and TIFFs), but this is not verified.
: - With _selective_ copy and paste, _white balance_ can always be transferred, even between different camera models.
Syncing in the darkroom also transfers it if _white balance_ was the last step in the history. For consistency, plain
copy and paste always skip transferring _white balance_ between _different_ camera models, even "as shot" and
"camera reference" (which would be safe to transfer).

: An important case worth mentioning is copying white balance between members of a series taken under the same light,
for example a burst shot or several shots recorded in the studio. Before darktable 5.8, the RGB coefficients would be
transferred using _selective_ copy and paste, even if the source image had "as shot" white balance selected.
darktable 5.8 will transfer the "as shot" intent instead. If you wish to transfer coefficients recorded in the source
image's metadata: open the first image, switch _white balance_ mode to _user modified_, then copy and paste that way.
This will ensure that darktable copies the coefficients, not the intent.


---

**Note:**

- Using _selective paste_ with _overwrite_ is a destructive process. Use it with care. When using _append_, the existing history stack items are preserved and can be used to restore the image's state from before the paste. With _overwrite_ all the image's previous edits are irrevocably lost.

- Automatic module presets are added only to an image when it is first opened in the darkroom or its history stack is discarded. If you use _overwrite_ to paste history stack entries to images that haven't previously been opened in the darkroom, then the next time that image is opened in the darkroom, automatic presets will be applied to the image. It may therefore seem as if the _overwrite_ behavior did not accurately duplicate the existing history stack, but in this case, those automatic modules were applied after the paste action.
