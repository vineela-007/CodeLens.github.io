const arrayContainer = document.getElementById("array-container");
const startBtn = document.getElementById("start");
const nextBtn = document.getElementById("next");
const stopBtn = document.getElementById("stop");
const generateBtn = document.getElementById("generate");
const description = document.getElementById("description");
const comparisonsElem = document.getElementById("comparisons");
const swapsElem = document.getElementById("swaps");
const pseudocodeElem = document.getElementById("pseudocode");

let array = [];
let bars = [];
let steps = [];
let currentStep = 0;
let comparisons = 0;
let swaps = 0;

const pseudocodes = {
  "Bubble Sort": [
    "for i = 0 to n-1",
    "    for j = 0 to n-i-1",
    "        if arr[j] > arr[j+1]",
    "            swap(arr[j], arr[j+1])"
  ],
  "Selection Sort": [
    "for i = 0 to n-1",
    "    minIndex = i",
    "    for j = i+1 to n",
    "        if arr[j] < arr[minIndex]",
    "            minIndex = j",
    "    swap(arr[i], arr[minIndex])"
  ],
  "Insertion Sort": [
    "for i = 1 to n-1",
    "    key = arr[i]",
    "    j = i-1",
    "    while j >= 0 and arr[j] > key",
    "        arr[j+1] = arr[j]",
    "        j--",
    "    arr[j+1] = key"
  ]
};


// Generate pseudocode UI
function renderPseudocode(algo = "Bubble Sort") {
  pseudocodeElem.innerHTML = "";
  pseudocodes[algo].forEach((line, i) => {
    let div = document.createElement("div");
    div.innerText = line;
    div.id = `line-${i}`;
    pseudocodeElem.appendChild(div);
  });
}
function prepareSelectionSteps() {
  steps = [];
  let arrCopy = [...array];
  for (let i = 0; i < arrCopy.length; i++) {
    let minIndex = i;
    recordStep("select", [i], `Set minIndex = ${i}`, 1);
    for (let j = i + 1; j < arrCopy.length; j++) {
      recordStep("compare", [j, minIndex], `Compare ${arrCopy[j]} and ${arrCopy[minIndex]}`, 2);
      if (arrCopy[j] < arrCopy[minIndex]) {
        minIndex = j;
        recordStep("select", [minIndex], `New minIndex = ${minIndex}`, 3);
      }
    }
    if (minIndex !== i) {
      [arrCopy[i], arrCopy[minIndex]] = [arrCopy[minIndex], arrCopy[i]];
      recordStep("swap", [i, minIndex], `Swap ${arrCopy[i]} and ${arrCopy[minIndex]}`, 4);
    }
  }
}
startBtn.addEventListener("click", () => {
  let algo = document.getElementById("algorithm").value;
  if (algo === "Bubble Sort") prepareBubbleSteps();
  else if (algo === "Selection Sort") prepareSelectionSteps();
  else if (algo === "Insertion Sort") prepareInsertionSteps();

  currentStep = 0;
  description.innerText = "Steps ready. Click Next Step to proceed.";
  nextBtn.disabled = false;
  stopBtn.disabled = false;
  renderPseudocode(algo);
});


// Highlight current pseudocode line
function highlightLine(line) {
  document.querySelectorAll("#pseudocode div").forEach(div => div.classList.remove("highlight"));
  if (line !== null) {
    document.getElementById(`line-${line}`).classList.add("highlight");
  }
}

// Generate array
function generateArray(size = 10) {
  array = [];
  arrayContainer.innerHTML = "";
  for (let i = 0; i < size; i++) {
    let value = Math.floor(Math.random() * 90) + 10;
    array.push(value);

    let bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = value * 3 + "px";

    let label = document.createElement("span");
    label.classList.add("bar-label");
    label.innerText = value;

    bar.appendChild(label);
    arrayContainer.appendChild(bar);
  }
  bars = document.querySelectorAll(".bar");
  comparisons = 0;
  swaps = 0;
  comparisonsElem.innerText = `Comparisons: 0`;
  swapsElem.innerText = `Swaps: 0`;
  description.innerText = "Array generated. Click Run to prepare steps.";
}

// Record steps
function recordStep(action, indices, desc, line) {
  steps.push({ action, indices, desc, line });
}

// Prepare Bubble Sort steps
function prepareBubbleSteps() {
  steps = [];
  let arrCopy = [...array];
  for (let i = 0; i < arrCopy.length; i++) {
    for (let j = 0; j < arrCopy.length - i - 1; j++) {
      recordStep("compare", [j, j+1], `Compare ${arrCopy[j]} and ${arrCopy[j+1]}`, 2);
      if (arrCopy[j] > arrCopy[j+1]) {
        [arrCopy[j], arrCopy[j+1]] = [arrCopy[j+1], arrCopy[j]];
        recordStep("swap", [j, j+1], `Swap ${arrCopy[j]} and ${arrCopy[j+1]}`, 3);
      }
    }
  }
}

// Execute one step
function executeStep() {
  if (currentStep >= steps.length) {
    description.innerText = "Sorting complete!";
    highlightLine(null);
    nextBtn.disabled = true;
    return;
  }

  let step = steps[currentStep];
  description.innerText = step.desc;
  highlightLine(step.line);

  if (step.action === "compare") {
    comparisons++;
    comparisonsElem.innerText = `Comparisons: ${comparisons}`;
    bars[step.indices[0]].style.background = "red";
    bars[step.indices[1]].style.background = "red";
  } else if (step.action === "swap") {
    swaps++;
    swapsElem.innerText = `Swaps: ${swaps}`;

    let [i, j] = step.indices;
    let tempHeight = bars[i].style.height;
    let tempLabel = bars[i].querySelector(".bar-label").innerText;

    bars[i].style.height = bars[j].style.height;
    bars[i].querySelector(".bar-label").innerText = bars[j].querySelector(".bar-label").innerText;

    bars[j].style.height = tempHeight;
    bars[j].querySelector(".bar-label").innerText = tempLabel;

    bars[i].style.background = "blue";
    bars[j].style.background = "blue";
  }

  currentStep++;
}

// Event Listeners
generateBtn.addEventListener("click", () => {
  generateArray();
  renderPseudocode();
});

startBtn.addEventListener("click", () => {
  prepareBubbleSteps();
  currentStep = 0;
  description.innerText = "Steps ready. Click Next Step to proceed.";
  nextBtn.disabled = false;
  stopBtn.disabled = false;
});

nextBtn.addEventListener("click", executeStep);

stopBtn.addEventListener("click", () => {
  steps = [];
  currentStep = 0;
  description.innerText = "Stopped. Generate new array to restart.";
  nextBtn.disabled = true;
  stopBtn.disabled = true;
  highlightLine(null);
});

// Initialize
generateArray();
renderPseudocode();
