
let tasks = [];

document.addEventListener('DOMContentLoaded', function() {

    const form = document.querySelector('form');
    const todoInput = document.getElementById('todo-input');
    const dateInput = document.getElementById('todo-date-input');
    const filterSelect = document.getElementById('filter');
    const deleteAllButton = document.getElementById('delete-all');
    const taskListParagraph = document.querySelector('.task-list');


    form.addEventListener('submit', function(e) {
        e.preventDefault();
        addTask();
    });

    filterSelect.addEventListener('change', function() {
        showTasks();
    });

    deleteAllButton.addEventListener('click', function() {
        deleteAllTasks();
    });

    function addTask() {
        const taskText = todoInput.value.trim();
        const taskDate = dateInput.value;

        const newTask = {
            id: Date.now(),
            text: taskText,
            date: taskDate,
            status: 'incomplete'
        };

        tasks.push(newTask);

        todoInput.value = '';
        dateInput.value = '';

        showTasks();
    }

    function showTasks() {
        const filterValue = filterSelect.value;
        
        let filteredTasks = [];
        
        if (filterValue === 'all-tasks') {
            filteredTasks = tasks;
        } else if (filterValue === 'completed') {
            filteredTasks = tasks.filter(task => task.status === 'completed');
        } else if (filterValue === 'incomplete') {
            filteredTasks = tasks.filter(task => task.status === 'incomplete');  
        } else if (filterValue === 'progress') {
            filteredTasks = tasks.filter(task => task.status === 'progress');
        }

        const todoListDiv = document.querySelector('.todo-list');
        
        const existingTasks = todoListDiv.querySelectorAll('.single-task');
        existingTasks.forEach(task => task.remove());

        if (filteredTasks.length === 0) {
            taskListParagraph.style.display = 'block';
            taskListParagraph.textContent = 'No task available.';
            return;
        }

        taskListParagraph.style.display = 'none';

        filteredTasks.forEach(task => {
            createTaskElement(task, todoListDiv);
        });
    }

    function createTaskElement(task, container) {
    const template = document.getElementById('task-template');
    const taskDiv = template.content.cloneNode(true).children[0];

    taskDiv.querySelector('.title').textContent = task.text;

    let formattedDate = 'No date';
    if (task.date) {
        const date = new Date(task.date);
        formattedDate = date.toLocaleDateString('id-ID');
    }
    taskDiv.querySelector('.task-date').textContent = formattedDate;

    const select = taskDiv.querySelector('select');
    select.value = task.status;
    select.onchange = () => changeStatus(task.id, select.value);

    taskDiv.querySelector('.edit-btn').onclick = () => editTask(task.id);

    taskDiv.querySelector('.delete-btn').onclick = () => deleteTask(task.id);

    const table = container.querySelector('table');
    table.parentNode.insertBefore(taskDiv, table.nextSibling);
}

    function deleteAllTasks() {
        if (tasks.length === 0) {
            alert('Tidak ada tugas untuk dihapus!');
            return;
        }

        if (confirm('Yakin mau hapus semua tugas?')) {
            tasks = [];
            showTasks();
        }
    }

    showTasks();

    
    window.changeStatus = function(taskId, newStatus) {
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            task.status = newStatus;
            showTasks();
        }
    };

    window.deleteTask = function(taskId) {
        if (confirm('Yakin mau hapus tugas ini?')) {
            tasks = tasks.filter(t => t.id !== taskId);
            showTasks();
        }
    };

    window.editTask = function(taskId) {
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            const newText = prompt('Edit tugas:', task.text);
            if (newText && newText.trim() !== '') {
                task.text = newText.trim();
                showTasks();
            }
        }
    };

});


const styleElement = document.createElement('style');
styleElement.textContent = additionalCSS;
document.head.appendChild(styleElement);