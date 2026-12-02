
const taskForm = document.getElementById("taskForm");
const taskNameInput = document.getElementById("taskName");
const subjectInput = document.getElementById("subject");
const dueDateInput = document.getElementById("dueDate");
const message = document.getElementById("message");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");

// This array will store all our tasks.
let tasks = [];

// This variable stores the selected filter.
let currentFilter = "all";


function addTask(event) {

    // Stop the form from refreshing the page.
    event.preventDefault();

    // Read the information entered by the user.
    const taskName = taskNameInput.value.trim();
    const subject = subjectInput.value;
    const dueDate = dueDateInput.value;

    // Check whether the task name is empty.
    if (taskName === "") {
        message.textContent = "Please enter a task name.";
        return;
    }

    // Create a new task.
    const newTask = {
        id: Date.now(),
        name: taskName,
        subject: subject,
        dueDate: dueDate,
        done: false
    };

    // Add the task to our array.
    tasks.push(newTask);

    // Clear the form.
    taskForm.reset();

    // Clear the message.
    message.textContent = "";

    renderTasks();
}

taskForm.addEventListener("submit", addTask);


function renderTasks() {

    // Clear the old task list before displaying it again.
    taskList.innerHTML = "";


    if (tasks.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent =
            "No study tasks yet. Add your first task above!";

        taskList.appendChild(emptyMessage);

    }


    // Go through every task in our array.
    
    const visibleTasks = tasks.filter(function(task) {

        if (currentFilter === "todo") {
            return task.done === false;
        }

        if (currentFilter === "done") {
            return task.done === true;
        }

        return true;

    });

    visibleTasks.forEach(function(task) {


        // Create a container for this task.
        const taskCard = document.createElement("div");

        taskCard.classList.add("task-card");


        // Get today's date.
        const today = new Date().toISOString().split("T")[0];

        // Check whether the task is overdue.
        if (task.dueDate < today && task.done === false) {
            taskCard.classList.add("overdue");
        }


        // Create the task name.
        const taskName = document.createElement("h3");

        taskName.textContent = task.name;

        // Add a line through completed tasks.
        if (task.done === true) {
            taskName.classList.add("completed");
        }

        // Create the subject text.
        const taskSubject = document.createElement("p");

        taskSubject.textContent = "Subject: " + task.subject;

        // Create the due date text.
        const taskDate = document.createElement("p");

        taskDate.textContent = "Due: " + task.dueDate;

        // Add everything to the task card.
        
        // Create a checkbox for completing the task.
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.done;

        // Change the task status when the checkbox is clicked.
        checkbox.addEventListener("change", function() {

            task.done = checkbox.checked;

            renderTasks();

        })


        // Create a delete button.
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        // Remove this task when the button is clicked.
        deleteButton.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            renderTasks();

        });

        
        ;

        // Add everything to the task card.
        taskCard.appendChild(checkbox);
        taskCard.appendChild(taskName);
        taskCard.appendChild(taskSubject);
        taskCard.appendChild(taskDate);
        taskCard.appendChild(deleteButton);

        // Add the card to the task list.
        taskList.appendChild(taskCard);

    });


    updateCounter();

    saveTasks();

}


function updateCounter() {

    // Count completed tasks.
    const completedTasks = tasks.filter(function(task) {
        return task.done === true;
    });

    // Count all tasks.
    const totalTasks = tasks.length;

    // Display the numbers on the page.
    counter.textContent =
        completedTasks.length + " of " +
        totalTasks + " tasks done";

}

function saveTasks() {
    const tasksText = JSON.stringify(tasks);

    localStorage.setItem("studyTasks", tasksText);
}

function loadTasks() {
    const savedTasks = localStorage.getItem("studyTasks");

    if (savedTasks !== null) {
        tasks = JSON.parse(savedTasks);
    }
}


const filterButtons = document.querySelectorAll("[data-filter]");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Store the selected filter.
        currentFilter = button.dataset.filter;

        // Display the selected tasks.
        renderTasks();

    });

});

loadTasks();

renderTasks();