const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const task = input.value.trim();
  if (task === "") return;

  const li = document.createElement("li");
  const span = document.createElement("span");
  const deleteButton = document.createElement("button");

  span.textContent = task;
  deleteButton.textContent = "Delete";
  deleteButton.className = "delete";

  deleteButton.addEventListener("click", function () {
    li.remove();
  });

  li.append(span, deleteButton);
  list.appendChild(li);

  input.value = "";
  input.focus();
});
