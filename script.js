// --- 1. Get references to DOM elements ---
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const addButton = document.getElementById("add-btn");
const sortButton = document.getElementById("sort-btn");
const clearButton = document.getElementById("clear-btn");

// --- 2. Core Functions ---

// Function to add a new task
function addTask() {
    const taskText = inputBox.value.trim();
    if (taskText === '') {
        alert("You must write something!");
        return; // Exit the function if input is empty
    }

    // Create a new list item (li)
    let li = document.createElement("li");
    li.innerHTML = taskText;

    // Create a delete button (span)
    let span = document.createElement("span");
    span.innerHTML = "\u00d7"; // This is the "x" character
    li.appendChild(span);
    
    // Add the new list item to the list container
    listContainer.appendChild(li);

    // Clear the input box
    inputBox.value = "";
    
    // Save the updated list to local storage
    saveData();
}

// Function to sort tasks alphabetically
function sortTasks() {
    // Get all 'li' elements from the list
    let tasks = Array.from(listContainer.getElementsByTagName("li"));

    // Sort the tasks based on their text content
    tasks.sort((a, b) => a.textContent.localeCompare(b.textContent));

    // Clear the current list
    listContainer.innerHTML = "";

    // Append the sorted tasks back to the list
    tasks.forEach(task => listContainer.appendChild(task));

    saveData();
}

// Function to clear all tasks
function clearAllTasks() {
    if (confirm("Are you sure you want to clear all tasks?")) {
        listContainer.innerHTML = "";
        saveData();
    }
}

// --- 3. Event Listeners ---

// Event listener for the "Add" button
addButton.addEventListener("click", addTask);

// Event listener to allow adding tasks by pressing the "Enter" key
inputBox.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Event listener for the list container (for completing and deleting tasks)
listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        // Toggle the 'checked' class to mark/unmark as complete
        e.target.classList.toggle("checked");
        saveData();
    } else if (e.target.tagName === "SPAN") {
        // Remove the parent 'li' element when the delete button is clicked
        e.target.parentElement.remove();
        saveData();
    }
}, false);

// Event listeners for control buttons
sortButton.addEventListener("click", sortTasks);
clearButton.addEventListener("click", clearAllTasks);


// --- 4. Local Storage Functions ---

// Function to save the current list state to the browser's local storage
function saveData() {
    localStorage.setItem("todoListData", listContainer.innerHTML);
}

// Function to load and display tasks from local storage when the page loads
function loadData() {
    const savedData = localStorage.getItem("todoListData");
    if (savedData) {
        listContainer.innerHTML = savedData;
    }
}

// --- 5. Initial Load ---
// Load any saved data as soon as the script runs
loadData();