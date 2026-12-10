---
title: snapshots
id: snapshots
---

Store development snapshots and compare with the current edit.

Snapshots can be taken at any point in the development process and later overlaid onto the current center view or shown side-by-side. This allows you to undertake a comparison (by default left=snapshot, right=active edit) while you are tuning parameters of a module. It can also be combined with the [history stack](./history-stack.md) module to compare a snapshot against different stages of development. The history stack module can also [compare an earlier step](./history-stack.md#compare-with-an-earlier-step) directly with the current edit -- it uses this module to do so and the same controls apply.

To take a snapshot, click on the _take snapshot_ button. Above the button you will see a list of the snapshots that have been taken for this editing session. The name of each snapshot reflects the name of the module selected in the history stack and its position at the time the snapshot was taken. You can choose your own label for a snapshot by Ctrl+clicking on the snapshot name -- this will be displayed after the module name, separated with a bullet.

Click on the name of a snapshot to show it. While a snapshot is shown, the current edit remains fully editable: you can continue to adjust modules and use the on-canvas controls of the focused module. Only the split line and its rotation icon (in the overlay view) and the boundary between the two halves (in the side-by-side view) react to the mouse -- all other clicks are passed through to the darkroom.

At all times, an arrow containing the letter "S" is displayed to indicate which side of the image is the snapshot and which is the current edit.

You can pan or zoom the image while using the snapshot view using your keyboard or mouse. To force panning with the mouse (for example, where the split line or a module's on-canvas controls would otherwise take the click), hold the "a" key while clicking and dragging (this key can be configured in [preferences > shortcuts > views > darkroom > force pan & zoom with mouse](../../../preferences-settings/shortcuts.md)).

Click on the name of the snapshot again to disable the overlay and return to your editing session. Click the module's reset button to remove all existing snapshots. 

You can restore a snapshot to the current history stack (which will replace the history stack of the current image with the stack taken from that snapshot) by clicking the ![restore-snapshot icon](./snapshots/restore-snapshot.png#icon) icon to the right of the snapshot name.

# overlay view

By default, selecting a snapshot enables a split view between the saved snapshot image and the current state of the processed image. You can control the position of the split-line by clicking and dragging the line with your mouse. A single click on the split line (without dragging) swaps the snapshot and the current image to the opposite sides of the line.

If you release the split line outside the image -- or under the [mask panel](../../../darkroom/masking-and-blending/masks/mask-panel.md#panel-position) when it is shown beside the image, or in the narrow bands at the edges of the center view, where the line could no longer be clicked -- the overlay is closed and the split line returns to the middle of the image.

If you hover over the split-line with your mouse, a small rotation icon will appear on the center of the line. Click this icon to change between vertical and horizontal split view -- the positions of the snapshot and current image will be rotated anti-clockwise allowing you to choose whether they appear to the top, bottom, left or right of the screen. You can also click the rotate button to the right of the side-by-side button to turn the split between left/right and top/bottom.

# side-by-side view

While a snapshot is shown, you can switch to a side-by-side view by clicking on the ![sidebyside-snapshot icon](./snapshots/sidebyside-snapshot.png#icon) icon to the right of the _take snapshot_ button. This button and the rotate button next to it are only active while a snapshot is shown.

In side-by-side view the center viewport is split into two equal panels, one showing the snapshot and one showing the current state of the processed image. The dividing line can not be moved. Clicks within the panels are passed through to the darkroom, so you can continue editing the image. Click on the boundary between the two panels to swap the sides of the snapshot and the current image, and use the rotate button to switch between a left/right and a top/bottom layout.

# comparison layout

The chosen layout -- overlay or side-by-side, the direction of the split and the side on which the snapshot is shown -- is remembered across snapshots and between darktable sessions. It is shared with the compare function of the [history stack](./history-stack.md) module, whose layout buttons always show the same state as the buttons of this module.

---

**Note:** Snapshots are retained for the duration of your darktable session. This means that you can also use snapshots to compare with another image. Just navigate to that image and enable the snapshot view as normal. When you do this, an arrow appears in the snapshot name to indicate it was not taken from the current image -- hover over the name with your mouse to see the originating image name in a tooltip.

---
