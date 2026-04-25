# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running

No build, no dependencies, no test suite. Open `public/index.html` directly, or serve from the public dir:

```sh
cd public && python3 -m http.server 8000
```

## Hosting

Deployed to Firebase Hosting (project `dice-grid`). `firebase.json` declares `public/` as the deploy root; `firebase deploy --only hosting` ships whatever is in there. Anything outside `public/` (README, LICENSE, CLAUDE.md, .git) is intentionally not served.

## Architecture

Three files in `public/`, vanilla JS (deferred classic script — not a module, so opening `public/index.html` directly via `file://` works; modules would be CORS-blocked there):

- `public/index.html` — markup shell. The script binds to four element IDs: `#controls` (die-size buttons) and `#grid` (the 6×4 dice grid) are required; `#help-button` and `#help-dialog` (a native `<dialog>`) are wired up with `?.` so embedders can omit them. Changing these IDs means updating `dice-grid.js` too.
- `public/dice-grid.js` — all logic. Single global `state` (`{ rolls, sides }`), and `render()` does a full replace of both regions on every change. There is no diffing or partial update — `rollGrid()` mutates state and re-renders.
- `public/style.css` — colors are CSS custom properties on `:root` (`--row-bg`, `--col-bg`, `--half-bg`, etc.). The README documents these as the supported restyling surface, so prefer adding new vars over hardcoding colors.

### Grid layout (the non-obvious part)

The grid is a 4-column CSS grid filled by a flat array of 24 cells in `renderGrid()`. The 12 dice are split into two halves of 6, each laid out as a 2×3 block of dice plus a row of sums:

```
d d d  R     <- row of 3 dice + row sum (red)
d d d  R
C C C  H     <- column sums (blue) + half sum (green)
d d d  R     <- second half starts
d d d  R
C C C  H
```

`state.rolls` is indexed 0–11 left-to-right, top-to-bottom across both halves (so half 2 starts at index 6). Sum cells are computed inline via `sumAt(...indexes)` — if you reorder dice or change the grid shape, every index list in `renderGrid()` needs to be updated in lockstep with the CSS `grid-template-columns`.

### Embedding contract

The README advertises the widget as embeddable: a consumer page provides `<div id="controls">` and `<div id="grid">` inside `<main class="dice-grid">`, links the stylesheet, and loads the script. Treat those IDs and the CSS custom property names as the public API — renaming them is a breaking change for embedders.
