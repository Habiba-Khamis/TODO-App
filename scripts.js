// Select DOM Elements 
const todoInput = document.querySelector(".todo-input");
const todoButton = document.querySelector(".todo-button");
const todoList = document.querySelector(".todo-list");
const todoFilterOptions = document.querySelector(".todo-filter");

// Event Listeners 
// When clicking the add button
document.addEventListener("DOMContentLoaded", renderTodos);
todoButton.addEventListener("click", addTodo);
todoFilterOptions.addEventListener("click", filterTodos);
todoList.addEventListener("click", checkAndDelete);



// functions

// A Function to create a new todo
// Pass this function an argument so it can be called multiple times in different use cases
function createNewTodo(todoContent) {

    // Create the todo container 
    const todoDiv = document.createElement("div");
    todoDiv.classList.add("todo");

    // Create the todo item (li)
    const todoItem = document.createElement("li");
    // Add the class
    todoItem.classList.add("todo-item");
    // Change text 
    todoItem.textContent = todoContent;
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

// Add A new todo item
function addTodo(event) {
    // Prevent the from from automatic submission
    event.preventDefault();

    // Call the helper function to create the new todo
    // Pass it the input value that the user inputs as an argument
    createNewTodo(todoInput.value);

    // Save to local storage
    saveToLocalStorage(todoInput.value);

    // Clean the input box after adding the todo
    todoInput.value = "";
}

// Filter the todos
function filterTodos(event) {
    // Grab the todos
    const todos = checkStorage();

    // Iterate over them 
    todos.forEach(
        function(todo) {
            switch (event.target.value) {
                case "all":
                    todo.style.display = "flex";
                    break;
                case "completed":
                    if (todo.classList.contains("completed")){
                        todo.style.display = "flex";
                    } else {
                        todo.style.display = "none";
                    }
                case "uncompleted":
                    if (!todo.classList.contains("completed")){
                        todo.style.display = "flex";
                    } else {
                        todo.style.display = "none"
                    }
            }
        }
    )
}

// Check the saved items
function checkStorage(){

    let todos;
    if (localStorage.getItem("todos") === null){
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }
    return todos;
}

// Save to storage
// This functions take a parameter because we will pass it a value when we call it 
function saveToLocalStorage(todo) {
    // 1. Check the local storage
    // this function returns an array then we save it inside the saveTodos variable
    let savedTodos = checkStorage();

    // 2. Add the new input item
    savedTodos.push(todo);

    // 3. Convert the array to a string to save it into the `localStorage`
    localStorage.setItem("todos",JSON.stringify(savedTodos));
}

// Remove from the local storage
function removeFromStorage(todo) {

    // Get the todos from the storage
    const savedTodos = checkStorage();

    // Get the text of the item we want to delete
    const itemToRemove = todo.children[0].innerText;
    savedTodos.splice(itemToRemove.indexOf(itemToRemove, 1));

    localStorage.setItem("todos", JSON.stringify(savedTodos));
}


// Check and delete buttons
function checkAndDelete(event) {
    // Grab the item the the use is clicking
    const item = event.target;


    if (item.classList.contains("trash-btn")) {
        const itemToDelete = item.parentElement;
        // Add the fall animation
        itemToDelete.classList.add("fall");

        // Remove from local storage
        removeFromStorage(itemToDelete);
    }

    if (item.classList.contains("complete-btn")) {
        const itemToCheck = item.parentElement;
        itemToCheck.classList.toggle("completed");
    }
}

// Render the elements on the screen when closing and reopening the app
function renderTodos() {
    // Get the todos from the local storage
    const savedTodos = checkStorage();

    savedTodos.forEach(function(todo){
        createNewTodo(todo);
    })
}
