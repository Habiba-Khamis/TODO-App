// Select DOM Elements 
const todoInput = document.querySelector(".todo-input");
const todoButton = document.querySelector(".todo-button");
const todoList = document.querySelector(".todo-list");
const todoFilterOptions = document.querySelector(".todo-filter");

// Event Listeners 
// When clicking the add button
todoButton.addEventListener("click", addTodo);

// functions
function addTodo(event) {
    // Prevent the from from automatic submission
    event.preventDefault();

    // Create the todo container 
    const todoDiv = document.createElement("div");
    todoDiv.classList.add("todo");

    // Create a list item (li)
    const listItem = document.createElement("li");

    // Add the class 
    listItem.classList.add("todo-item");

    // Change its text
    listItem.innerText = todoInput.value;

    // Append it to the main div
    todoDiv.appendChild(listItem);

    // Then we need to add the check and delete buttons
    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("trash-btn");
    
    // Display the icon
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    todoDiv.appendChild(deleteBtn);

    const completeBtn = document.createElement("button");
    completeBtn.classList.add("complete-btn");
    completeBtn.innerHTML = '<i class="fa-solid fa-check"></i>';

    // Adding it to the todoDive (not the todo list)
    todoDiv.appendChild(completeBtn);

    // Append the todo div to the main todo list container
    todoList.appendChild(todoDiv);

    // Clean the input box after adding the todo
    todoInput.value = "";
}