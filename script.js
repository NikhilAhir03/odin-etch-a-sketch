const container = document.querySelector("#container");
const newGridBtn = document.querySelector("#new-grid-btn");
const modeBtn = document.querySelector("#mode-btn");
const gridInfo = document.querySelector("#grid-info");

const MAX_SIZE = 100;
let currentSize = 16;

// "black" draws solid black squares.
// "rainbow" gives a random color each time and darkens the square by 10%.
let mode = "black";

function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function colorSquare(square) {
  if (mode === "black") {
    square.style.backgroundColor = "black";
    square.style.opacity = 1;
  } else {
    // Each pass adds 10% opacity, so 10 passes make the square fully colored
    const currentOpacity = Number(square.dataset.opacity) || 0;
    // Rounding keeps the value tidy (0.1 + 0.2 is 0.30000000000000004 in JavaScript)
    const newOpacity = Math.min(Math.round((currentOpacity + 0.1) * 10) / 10, 1);

    square.dataset.opacity = newOpacity;
    square.style.backgroundColor = getRandomColor();
    square.style.opacity = newOpacity;
  }
}

function createGrid(size) {
  // Remove the old grid
  container.textContent = "";

  const squareSize = `${100 / size}%`;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.style.width = squareSize;
    square.style.height = squareSize;

    square.addEventListener("mouseenter", () => colorSquare(square));

    container.appendChild(square);
  }

  currentSize = size;
  gridInfo.textContent = `Grid: ${size} x ${size}`;
}

newGridBtn.addEventListener("click", () => {
  const input = prompt(`How many squares per side? (1-${MAX_SIZE})`, currentSize);

  // The user clicked Cancel
  if (input === null) {
    return;
  }

  const size = Number(input);

  if (!Number.isInteger(size) || size < 1 || size > MAX_SIZE) {
    alert(`Please enter a whole number from 1 to ${MAX_SIZE}.`);
    return;
  }

  createGrid(size);
});

modeBtn.addEventListener("click", () => {
  if (mode === "black") {
    mode = "rainbow";
    modeBtn.textContent = "Mode: Rainbow + shading";
  } else {
    mode = "black";
    modeBtn.textContent = "Mode: Black";
  }
});

createGrid(currentSize);
