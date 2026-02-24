let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let searchValue = "";
let filterValue = "all";

const inputCreateElement = document.querySelector("#todo-input");
const buttonCreateElement = document.querySelector("#todo-form button");
const listElement = document.querySelector("#todo-list");
const searchElement = document.querySelector("#search");
const filterButtons = document.querySelectorAll(".filters button");

let idCounter = tasks.length
  ? Math.max(...tasks.map(t => t.id || 0)) + 1
  : 0;

const renderElements = () => {
  inputCreateElement.value = "";
  listElement.innerHTML = "";
  let customedTasks = [...tasks];

  customedTasks = customedTasks.filter((task) => {
    return task.name.toLowerCase().includes(searchValue.toLowerCase());
  });

  customedTasks = customedTasks.filter((task) => {
    if (filterValue === "all") return true;
    else if (filterValue === "active") return !task.isCompleted;
    else if (filterValue === "completed") return task.isCompleted;
  });

  customedTasks.forEach((task, index) => {
    const liElement = document.createElement("li");
    listElement.append(liElement);

    const checkboxElement = document.createElement("input");
    checkboxElement.setAttribute("type", "checkbox");
    liElement.append(checkboxElement);

    const spanElement = document.createElement("span");
    spanElement.innerText = task.name;
    liElement.append(spanElement);

    const buttonDeleteElement = document.createElement("button");
    liElement.append(buttonDeleteElement);
    buttonDeleteElement.innerText = "x";

    buttonDeleteElement.addEventListener("click", () => {
      tasks = tasks.filter(t => t.id !== task.id);
      renderElements();
    });

    if (task.isCompleted) {
      liElement.classList.add("completed");
      checkboxElement.checked = true;
    }

    checkboxElement.addEventListener("change", (event) => {
      liElement.classList.toggle("completed");
      task.isCompleted = event.target.checked;
      console.log(tasks);

      if (event.target.checked) {
        alert("Задача '" + spanElement.innerText + "' успешно выполнена!");
      }
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

buttonCreateElement.addEventListener("click", (e) => {
  e.preventDefault();

  tasks.push({
  id: idCounter++,
  name: inputCreateElement.value,
  isCompleted: false,
});

  renderElements();
});

searchElement.addEventListener("input", (e) => {
  searchValue = e.target.value;
  renderElements();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((button) => {
      button.classList.remove("active");
    });

    button.classList.add("active");
    filterValue = button.dataset.filter;
    renderElements();
  });
});
renderElements();