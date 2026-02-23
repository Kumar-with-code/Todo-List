document.addEventListener('DOMContentLoaded', () => {
    // Grabing elements
    const todoInput = document.getElementById('todo_input')
    const addTaskBtn = document.getElementById('add_task_btn')
    const todoList = document.getElementById('todo_list')

                // Here getting(localStorage.getItem()) data into Original format (JSON.parse())
    let tasks = JSON.parse(localStorage.getItem('tasks')) || []    // Storing new tasks 
    tasks.forEach(task => renderTasks(task));

    addTaskBtn.addEventListener('click', () => {
        const taskText = todoInput.value.trim()     // Input data, trime the values spaces
        if (taskText === '') return;                // Checks if the input is empty return None

        // adding tasks
        const newTask = {
            id: Date.now(),
            text : taskText,
            completed:false   // by default it hasn’t been finished yet.
        }
        tasks.push(newTask) // adding task into array
        saveTasks()
        renderTasks(newTask)

        todoInput.value = '' // clear input after adding a task, the text box is reset and ready next input
        console.log(tasks);  // printing the output in console
    })
    
    // render display the things in DOM
    function renderTasks(task){
        const li = document.createElement('li') // creating new li element
        li.setAttribute('data-id', task.id)
        if (task.completed) li.classList.add('completed')
        li.innerHTML = ` 
        <span>${task.text}</span>
        <button>delete</button>
        `
        li.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') return;
            task.completed = !task.completed // reversed false x true
            li.classList.toogle('completed');
            saveTasks();
        })

        li.querySelector('button').addEventListener('click', (e) => {
            e.stopPropagation() //prevent toogle from firing
            tasks = tasks.filter(t => t.id !== task.id );
            li.remove()
            saveTasks()
        })

        todoList.appendChild(li) // appending li into list with input and button
    }

    function saveTasks(){ 
        // it creates local storage(localStorage).(setItem) it adds the items in JSON.stringformat
        localStorage.setItem('tasks', JSON.stringify(tasks)) // saving tasks into local storage
    }
})