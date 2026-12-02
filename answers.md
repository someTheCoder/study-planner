
# Study Planner Questionnaire

## 1. About my project

### 1. Which feature took you the longest?

The feature that took me the longest was javascript.
I found it difficult because it was my first time learning it and i didnt understand it fully to be able to intergrate it in a more understabing and self reliable way without help.


### 2. Copy the function that runs when a task is added. Explain what each line does.

My addTask function reads the information from the form.
It checks that the task name is not empty.
It creates a task object and adds it to the tasks array.
It then clears the form and updates the task list.

[function addTask(event) {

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
}]

Explanation:

function addTask(event) creates a function that runs when someone submits the form.

event.preventDefault() stops the page from refreshing when the form is submitted.

taskNameInput.value.trim() gets the task name and removes unnecessary spaces.

subjectInput.value gets the selected subject.

dueDateInput.value gets the selected due date.

The if statement checks whether the task name is empty.

message.textContent displays an error message if the task name is missing.

return stops the function from continuing if the task name is empty.

newTask creates an object containing the task's information.

id: Date.now() gives the task a unique ID based on the current time.

done: false means the task is initially incomplete.

tasks.push(newTask) adds the new task to the tasks array.

taskForm.reset() clears the form after adding the task.

message.textContent = "" clears any previous error message.

renderTasks() updates the page to display the new task.

### 3. How does your page know which tasks are done?

Each task has a done property.
It starts as false.
When I tick the checkbox, JavaScript changes it to true.
The information is stored in my tasks array.

### 4. How does your counter stay correct after deleting a task?

My counter counts the completed tasks and the total number of tasks in the array.
After I delete a task, I call renderTasks again.
This updates the task list and the counter.

### 5. How does your filter work?

My filter uses the currentFilter variable.
If the filter is todo, it shows unfinished tasks.
If the filter is done, it shows completed tasks.
If the filter is all, it shows every task.

### 6. What happens if someone adds a task with no due date?

The due date input is required.
The browser prevents the form from being submitted without a due date.
I think this is needed because study tasks should have deadlines.

### 7. Name one bug you found and how you fixed it.

I had a problem where I was missing a closing curly brace (}) in my JavaScript code. This caused some of my code to be grouped incorrectly, and the function was not working as expected. I found the problem by looking through my code and checking where the opening and closing braces were placed. I fixed it by adding the missing closing brace in the correct position. After that, I tested the page again and the function worked just fine

### 8. If you had one more day, what would you improve?


If I had one more day, I would add an edit task feature. This would allow the users to change the name, subject or due date of a task without having to take the long step of having delete it and create a new one. I would start by adding an Edit button to each task card in the renderTasks() function. Then I would create a function that finds the selected task using its ID and allows the user to update its information. After saving the changes, I would call renderTasks() to display the updated task that the user just edited.

### 9. List every website, video or person you got help from.


- W3Schools: 

To learn and understand how javaScript and css functions and works. i had not used them at all before so i had to first get an understanding of them first 
- YouTube: 
(https://youtu.be/W6NZfCO5SIk?si=lcMGYxBtjytp8l-G)

https://youtu.be/Z4pCqK-V_Wo?si=hlNG-lMyH5CqLxOg



