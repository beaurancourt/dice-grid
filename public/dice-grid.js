const DICE = [4, 6, 8, 10, 12, 20];
const DEFAULT_SIDES = 8;
const ROLLS_PER_GRID = 12;

const state = {
  rolls: new Array(ROLLS_PER_GRID).fill(1),
  sides: DEFAULT_SIDES,
};

const controlsEl = document.getElementById("controls");
const gridEl = document.getElementById("grid");
const helpButton = document.getElementById("help-button");
const helpDialog = document.getElementById("help-dialog");

helpButton?.addEventListener("click", () => helpDialog?.showModal());

function rollOne(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

function rollGrid(sides) {
  state.sides = sides;
  state.rolls = Array.from({ length: ROLLS_PER_GRID }, () => rollOne(sides));
  render();
}

function sumAt(...indexes) {
  return indexes.reduce((total, i) => total + state.rolls[i], 0);
}

function renderControls() {
  controlsEl.replaceChildren(
    ...DICE.map((sides) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = `d${sides}`;
      btn.classList.toggle("active", sides === state.sides);
      btn.addEventListener("click", () => rollGrid(sides));
      return btn;
    }),
  );
}

function cell(value, className = "") {
  const el = document.createElement("div");
  el.className = `cell ${className}`.trim();
  el.textContent = String(value);
  return el;
}

// Grid layout (4 columns):
//   d d d  R   <- row 1: three dice + row sum
//   d d d  R   <- row 2: three dice + row sum
//   C C C  H   <- col sums for rows 1-2 + half-1 sum
//   d d d  R   <- row 3: three dice + row sum
//   d d d  R   <- row 4: three dice + row sum
//   C C C  H   <- col sums for rows 3-4 + half-2 sum
function renderGrid() {
  const r = state.rolls;
  gridEl.replaceChildren(
    cell(r[0]), cell(r[1]), cell(r[2]), cell(sumAt(0, 1, 2), "row-sum"),
    cell(r[3]), cell(r[4]), cell(r[5]), cell(sumAt(3, 4, 5), "row-sum"),
    cell(sumAt(0, 3), "col-sum"),
    cell(sumAt(1, 4), "col-sum"),
    cell(sumAt(2, 5), "col-sum"),
    cell(sumAt(0, 1, 2, 3, 4, 5), "half-sum"),
    cell(r[6]), cell(r[7]), cell(r[8]), cell(sumAt(6, 7, 8), "row-sum"),
    cell(r[9]), cell(r[10]), cell(r[11]), cell(sumAt(9, 10, 11), "row-sum"),
    cell(sumAt(6, 9), "col-sum"),
    cell(sumAt(7, 10), "col-sum"),
    cell(sumAt(8, 11), "col-sum"),
    cell(sumAt(6, 7, 8, 9, 10, 11), "half-sum"),
  );
}

function render() {
  renderControls();
  renderGrid();
}

rollGrid(DEFAULT_SIDES);
