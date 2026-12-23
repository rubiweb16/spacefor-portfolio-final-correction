const countElement = document.getElementById("count");
const increaseButton = document.getElementById("increase");
const decreaseButton = document.getElementById("decrease");
const resetButton = document.getElementById("reset");

let count = 0;

function updateCount() {
  countElement.textContent = count;
}

increaseButton.addEventListener("click", function () {
  count++;
  updateCount();
});

decreaseButton.addEventListener("click", function () {
  count--;
  updateCount();
});

resetButton.addEventListener("click", function () {
  count = 0;
  updateCount();
});


