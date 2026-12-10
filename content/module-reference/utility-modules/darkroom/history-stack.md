---
title: history stack
id: history-stack
---

View and modify the [history stack](../../../darkroom/pixelpipe/history-stack.md) of the current darkroom image.

This module lists every change of state (activate/de-activate/move/change parameters) for all processing modules that have been modified for the current image. Select a point in the stack to return to that point in the development history of the image. Shift+click an item in the history stack to expand that module in the right-hand module panel without changing the current edit.

Small icons to the right of a history item show additional information about that stack-entry:

![icon module is turned off](./history-stack/turned-off.png#icon) the module was turned off at that step

![icon always on module](./history-stack/always-on.png#icon) it is an always-on module (which cannot be turned off)

![deprecated module](./history-stack/deprecated.png#icon) the module is deprecated

Hover over a history stack item itself, or over its icons, for a description with more information, e.g. whether the module was enabled by the selected workflow.

---

**Caution:** If you select a previous step in the history stack and then make further modifications to the image, all edits above the currently selected step will be discarded. It is easy to lose development work on an image in this way! You can usually use Ctrl+Z to undo such changes.

---

It is safe to quit the program, leave the darkroom mode, or switch to another image after having selected some earlier state in the history stack module. When returning to that image you will find the history stack panel in the state where you left it.

Hover the mouse over an item in the history stack to show a tooltip with details of all changes that were made in that module compared to its previous or default state. This can help you to track down adjustments that were made unintentionally.

Click the "reset parameters" button in the module header to discard the entire history stack and reactivate any default modules. This can also be achieved by selecting the "original image" history item and clicking "compress history stack".

There are multiple buttons to interact with the history stack:

![create style button](./history-stack/style.png#icon) create a style from the current history stack

: Allows you to create a new style from the history stack of the current image, which can then be applied to other images. Use the first line of the popup dialog window to name your style and the second to add a searchable description. You will be prompted to choose which of the modules from the current history stack to include in the style.

: Once created, styles can be managed and applied to other images with the lighttable's [styles](../shared/styles.md) module.  You can also assign shortcut keys to your styles (see [preferences > shortcuts](../../../preferences-settings/shortcuts.md)) and apply the associated style to all selected images by pressing the shortcut key whenever you are in the lighttable or darkroom view.

![commit to history button](./history-stack/commit.png#icon) commit to history

: Commits the current state of the last used module as a separate history stack item.

: Consecutive changes to the same processing module are normally merged into a single history item, so a long series of adjustments to one module ends up as one step in the history stack. Use this to keep the current state as a separate step.

: The next change then starts a new history item instead of being added to the current one. The button stays highlighted until that next change is made -- click it again to cancel.

: This makes it possible to save a long series of edits to one module in increments that you can later return to or [compare](#compare-with-an-earlier-step). The "commit to history" action can also be assigned a shortcut (see [preferences > shortcuts](../../../preferences-settings/shortcuts.md)).

compress history stack

: Generates the shortest history stack that reproduces the current image. This causes all edits above the currently-selected step to be discarded. If any module appears multiple times in the remainder of the stack, these will be _compressed_ into a single step in the history.
: Click "compress history stack" while holding the Ctrl key to truncate the history stack without compressing it, i.e. discard all modules above the currently selected one but leave the remainder of the history stack unchanged.

# compare with an earlier step

![compare button](./history-stack/compare.png#icon) compare with an earlier step

: Use this button, located to the right of each history stack item, to compare the image as it was at that step with the current edit. Click the button again to end the comparison. Only one step can be compared at a time.

: Unlike selecting the step in the history stack, comparing leaves the current edit fully editable -- you can continue to adjust modules while the comparison is shown.

: The comparison is realized with the [snapshots](./snapshots.md) module: the compared step appears temporarily in the snapshots list and occupies one of the snapshot slots, and the split line and side-by-side view behave exactly as described there. If all snapshot slots are in use, you need to remove a snapshot before you can compare a step.

: Besides clicking the compare button again, you can end a comparison by clicking the compared step in the snapshots list, or by releasing the split line outside the image (see [snapshots > overlay view](./snapshots.md#overlay-view)).

: The comparison also ends automatically if an edit discards the compared step -- for example, if you select an earlier item and then make a change, or if you compress or truncate the history stack such that the compared step no longer exists in its original form.

Two buttons to the right of the "compress history stack" button control the layout of the comparison:

![side by side button](./history-stack/side-by-side.png#icon) switch between overlay and side-by-side comparison

: Switches the comparison between an overlay with a split line and a side-by-side view.

![turn button](./history-stack/turn.png#icon) turn the split between left/right and top/bottom

: Turns the split between left/right and top/bottom.

These two buttons are only active while a snapshot or a history step is shown. They are linked to the corresponding buttons of the snapshots module, and the layout is remembered between sessions.
