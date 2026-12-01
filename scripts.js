// Select DOM Elements 
const todoInput = document.querySelector(".todo-input");
const todoButton = document.querySelector(".todo-button");
const todoList = document.querySelector(".todo-list");
const todoFilterOptions = document.querySelector(".todo-filter");

// Event Listeners 
// When clicking the add button
todoButton.addEventListener("click", addTodo);


// A helper Function to create a new todo
function createNewTodo() {

    // Create the todo container 
    const todoDiv = document.createElement("div");
    todoDiv.classList.add("todo");

    // Create the todo item (li)
    const todoItem = document.createElement("li");
    // Add the class
    todoItem.classList.add("todo-item");
    // Change text 
    todoItem.textContent = todoInput.value;
    // Append to the main div
    todoDiv.appendChild(todoItem);

    // Create the delete and check buttons
    const trashButton = document.createElement("button");
    trashButton.classList.add("trash-btn");
    // Display the icon
    trashButton.innerHTML = '<i class="fa-solid fa-trash"></i>';
    todoDiv.appendChild(trashButton);

    const checkButton = document.createElement("button");
    checkButton.classList.add("complete-btn");
    checkButton.innerHTML = '<i class="fa-solid fa-check"></i>';
    todoDiv.appendChild(checkButton);

    // Append the todo div to the main todo list container
    todoList.appendChild(todoDiv);
}

// functions
function addTodo(event) {
    // Prevent the from from automatic submission
    event.preventDefault();

    // Call the helper function to create the new todo
    createNewTodo();

    // Clean the input box after adding the todo
    todoInput.value = "";
}