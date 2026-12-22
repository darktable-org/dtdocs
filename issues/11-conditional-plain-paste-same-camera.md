# 11 Plain paste includes white balance between images of the same camera

## Status

Merged on 2026-12-02: PR #23298 (`31c8e64440`), fixes issue #23212; release
note `RELEASE_NOTES.md:305-308` (UI/UX Improvements). Must be documented.

## What it changes

Plain `Ctrl+c` / `Ctrl+v` copies white balance when source and target are
both non-raw images, or raw files from the same camera model (same
`camera_id`, with maker and model known). Between different cameras, or
between raw and non-raw, white balance stays excluded as before. Selective
paste is unchanged.

## Manual changes

Listed in issue 08, which was rewritten for this change: the copy-paste
page's excluded list and `:24`, the series advice, and the white balance
page's "usage warning". The note on non-raw files that the branch listed as
open work is covered there: non-raw images paste white balance among
themselves.

Done: the copy-paste page on 2026-12-21 (excluded list, `:23`, the series
advice), the white balance page's "usage warning" on 2026-12-22.
