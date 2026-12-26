const boxes = document.getElementsByClassName("box");
const result = document.getElementById("result");
const countBtn = document.getElementById("countBtn");
const colorBtn = document.getElementById("colorBtn");

const colors = ["#0d6efd", "#198754", "#dc3545", "#fd7e14", "#6f42c1"];

function showBoxCount() {
  result.textContent = `Total boxes: ${boxes.length}`;
}

function changeBoxColors() {
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].style.backgroundColor = colors[i % colors.length];
  }
}

showBoxCount();

countBtn.addEventListener("click", showBoxCount);
colorBtn.addEventListener("click", changeBoxColors);