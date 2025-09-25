'use strict';
const switcher = document.querySelector('.btn');
switcher.addEventListener('click', function () {
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const taskText = taskInput.value.trim();
    if (taskText) {
        const newTask = document.createElement('li');
        newTask.textContent = taskText;
        // Create the remove button
        const removeBtn = document.createElement('span');
        removeBtn.textContent = '✖';
        removeBtn.className = 'remove-btn';
        removeBtn.title = 'Remover tarefa';
        removeBtn.style.marginLeft = '10px';
        removeBtn.style.cursor = 'pointer';
        // Remove task on click
        removeBtn.onclick = function() {
            newTask.remove();
        };
        newTask.appendChild(removeBtn);
        taskList.insertBefore(newTask, taskList.firstChild);
        taskInput.value = '';
        taskInput.focus();
    }
});
