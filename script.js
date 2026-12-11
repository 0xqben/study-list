const input = document.getElementById("task");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("list");
const count = document.getElementById("count");

function updateCount() {
  const total = list.children.length;
  const done = list.querySelectorAll("li.done").length;
  count.textContent = total === 0
    ? "Nothing to do yet."
    : done + " of " + total + " done";
}

function addTask() {
  const text = input.value.trim();
  if (text === "") return;

  const li = document.createElement("li");

  const box = document.createElement("input");
  box.type = "checkbox";
  box.setAttribute("aria-label", "Mark done");
  box.addEventListener("change", function () {
    li.classList.toggle("done", box.checked);
    updateCount();
  });

  const label = document.createElement("span");
  label.textContent = text;

  const remove = document.createElement("button");
  remove.className = "remove";
  remove.textContent = "Remove";
  remove.addEventListener("click", function () {
    li.remove();
    updateCount();
  });

  li.append(box, label, remove);
  list.appendChild(li);

  input.value = "";
  input.focus();
  updateCount();
}

addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addTask();
});
