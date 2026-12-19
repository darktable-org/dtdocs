---
title: lighttable view layout
id: lighttable-view-layout
weight: 20
---

# left panel

From top to bottom:

[import](../module-reference/utility-modules/lighttable/import.md)
: Import images from the filesystem or a connected camera.

[collections](../module-reference/utility-modules/shared/collections.md)
: Filter the images displayed in the lighttable center panel -- also used to control the images displayed in the [filmstrip](../module-reference/utility-modules/shared/filmstrip.md) and [timeline](../../module-reference/utility-modules/lighttable/timeline.md) modules.

[recently used collections](../module-reference/utility-modules/shared/recent-collections.md)
: View recently used collections of images.

[image information](../module-reference/utility-modules/shared/image-information.md)
: Display image information.

[lua scripts installer](../module-reference/utility-modules/lighttable/lua-scripts-installer.md) (optional)
: Install lua scripts.

# right panel

From top to bottom:

[selection](../module-reference/utility-modules/lighttable/select.md)
: Select images in the lighttable using simple criteria.

[actions on selection](../module-reference/utility-modules/lighttable/selected-image.md)
: Perform actions on selected images.

[history stack](../module-reference/utility-modules/lighttable/history-stack.md)
: Manipulate the history stack of selected images.

[styles](../module-reference/utility-modules/shared/styles.md)
: Store an image's history stack as a named style and apply it to other images.

[metadata editor](../module-reference/utility-modules/shared/metadata-editor.md)
: Edit metadata for selected images.

[tagging](../module-reference/utility-modules/shared/tagging.md)
: Tag selected images.

[geotagging](../module-reference/utility-modules/shared/geotagging.md)
: Import and apply GPX track data to selected images.

[export](../module-reference/utility-modules/shared/export.md)
: Export selected images to local files or external services.

[neural restore](../module-reference/utility-modules/shared/neural-restore.md)
: Apply AI-powered raw denoise, RGB denoise, or upscaling to selected images.

# bottom panel

![lighttable bottom panel: star ratings and color labels on the left, layout and zoom controls on the right](./lighttable-view-layout/lighttable-bottom-panel.png#w100)

From left to right:

[star ratings](./digital-asset-management/star-color.md)
: Apply star ratings to images.

[color labels](./digital-asset-management/star-color.md)
: Apply color labels to images. Right-click to assign a descriptive name to any color label. The description is displayed only in the tooltip that appears when hovering over the color label (and not in collection filters or any other UI element).

[mode selector](./lighttable-modes/_index.md)
: Choose a lighttable mode:
: ![filemanager icon](./lighttable-view-layout/filemanager-layout.png#icon) [filemanager](./lighttable-modes/filemanager.md)
: ![zoomable lighttable icon](./lighttable-view-layout/zoomable-lighttable-layout.png#icon) [zoomable lighttable](./lighttable-modes/zoomable-lighttable.md)
: ![culling fixed icon](./lighttable-view-layout/culling-fixed-layout.png#icon) [culling (fixed mode)](./lighttable-modes/culling.md#modes)
: ![culling dynamic icon](./lighttable-view-layout/culling-dynamic-layout.png#icon) [culling (dynamic mode)](./lighttable-modes/culling.md#modes)
: ![full preview icon](./lighttable-view-layout/full-preview-layout.png#icon) [full preview](./lighttable-modes/full-preview.md)

[zoom](./lighttable-modes/filemanager.md)
: Adjust the number of thumbnails displayed in each row of the file manager view.

![focus icon](./lighttable-view-layout/lighttable-bottom-panel_focus.png#icon) enable [focus-peaking](../module-reference/utility-modules/shared/focus-peaking.md) mode
: Highlight the parts of the image that are in focus.

![view-log-history icon](./lighttable-view-layout/view-log-history.png#icon) view log history
: Show the [log history](../overview/user-interface/bottom-panel.md#common-controls).
