//Set function of the task input
document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');
    const emptyImage = document.querySelector('.empty-image');
    const todoContainer = document.querySelector('.todo-container')

    //Check the task list and adjust image visibility
    //Ternary Operator: Variable = (Condition) ? (Value if True) : (Value if False);
    const toggleEmptyState = () => {
        emptyImage.style.display = taskList.children.length === 0 ? 'block' : 'none';
        todoContainer.style.width = taskList.children.length > 0 ? '100%' : '0%';
    };

//Use arrow function to handle the process of adding new tasks to the list by fetching the current value of task input field
    const addTask = (text, completed = false) => {
        //Use preventDefault to prevent the list from resetting itself
        event.preventDefault();
        const taskText = text || taskInput.value.trim();
        if(!taskText) {
            alert("Please add a task :(")
            return;
        }
        
        //Create <li> element. Each tasks in the to-do list will be <li> element
        const li = document.createElement('li');
        //Set the text of the created <li> element to the value of taskText
/*         li.textContent = taskText; replaced by stylized version*/
        li.innerHTML = `
        <input type="checkbox" class="checkbox" ${completed ? 'checked' : ''}><span>${taskText}</span>
        <div class="task-button">
            <button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
            <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
        </div>
        `;

        const checkbox = li.querySelector('.checkbox');
        const editBtn = li.querySelector('.edit-btn');

        if(completed) {
            li.classList.add('completed');
            editBtn.disabled = true;
            editBtn.style.opacity = '0.5';
            editBtn.style.pointerEvents = 'none';
        }

        checkbox.addEventListener('change', () => {
            const isChecked = checkbox.checked;
            li.classList.toggle('comepleted', isChecked);
            editBtn.disabled = isChecked;
            editBtn.style.opacity = isChecked ? '0.5' : '1';
            editBtn.style.pointerEvents = isChecked ? 'none' : 'auto';
        });

        //edit-button function
        li.querySelector('.edit-btn').addEventListener('click', () => {
            if(!checkbox.checked) {
                taskInput.value = li.querySelector('span').textContent;
                li.remove();
                toggleEmptyState();
            }
        })

        //delete-btn function
        li.querySelector('.delete-btn').addEventListener('click',  () => {
            li.remove();
            toggleEmptyState();
        })
        //Append created <li> element to task-list
        taskList.appendChild(li);
        //Clear input field after the task is added for users to input a new task
        taskInput.value = "";
        //Call toggleEmptyState function
        toggleEmptyState();
    }

    //Attach click to the button. When clicked, call addTask function. (e) stands for Event
    addTaskBtn.addEventListener('click', () => addTask());
    taskInput.addEventListener('keypress', (e) => {
        if (e.key ==='Enter'){
            addTask();
        }
    })
});

