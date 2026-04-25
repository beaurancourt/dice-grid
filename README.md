# dice-grid

A tiny dice-rolling widget for tabletop RPGs. Rolls 12 dice at once into a grid and shows row, column, and half-grid sums — handy when you want a pile of pre-rolled values to draw from during a session.

No build step, no dependencies. Just open `index.html` in a browser.

## Try it

```sh
open index.html
```

Or serve the directory however you like:

```sh
python3 -m http.server 8000
```

## Use it

Click a die size (`d4`–`d20`) to re-roll all 12 dice. The colored cells are sums:

- **Red** — sum of the three dice in that row
- **Blue** — sum of the two dice in that column (within the same half)
- **Green** — sum of all six dice in that half

## Embed it

The widget is a single `<main class="dice-grid">` element plus a stylesheet and a module script. To embed in your own page:

```html
<link rel="stylesheet" href="path/to/style.css" />
<main class="dice-grid">
  <h1>Dice Grid</h1>
  <div class="controls" id="controls"></div>
  <div class="grid" id="grid"></div>
</main>
<script type="module" src="path/to/dice-grid.js"></script>
```

The colors are CSS custom properties on `:root` — override them to restyle.

## License

MIT
