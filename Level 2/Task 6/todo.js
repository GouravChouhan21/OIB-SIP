document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const pendingTasks = document.getElementById('pending-tasks');
    const completedTasks = document.getElementById('completed-tasks');
    const editModal = document.getElementById('edit-modal');
    const editInput = document.getElementById('edit-input');
    const saveEditBtn = document.getElementById('save-edit');
    const cancelEditBtn = document.getElementById('cancel-edit');
    const taskTemplate = document.getElementById('task-template');

    // Task Lists
    let tasks = {
        pending: JSON.parse(localStorage.getItem('pendingTasks')) || [],
        completed: JSON.parse(localStorage.getItem('completedTasks')) || []
    };

    // Current task being edited
    let currentEditTask = null;

    // Save tasks to localStorage
    function saveTasks() {
        localStorage.setItem('pendingTasks', JSON.stringify(tasks.pending));
        localStorage.setItem('completedTasks', JSON.stringify(tasks.completed));
    }

    // Format date
    function formatDate(date) {
        return new Date(date).toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Create task element
    function createTaskElement(task) {
        const taskElement = taskTemplate.content.cloneNode(true);
        const taskItem = taskElement.querySelector('.task-item');
        const checkbox = taskElement.querySelector('.task-checkbox');
        const taskTitle = taskElement.querySelector('.task-title');
        const taskTime = taskElement.querySelector('.task-time');
        const editBtn = taskElement.querySelector('.edit-btn');
        const deleteBtn = taskElement.querySelector('.delete-btn');

        taskTitle.textContent = task.text;
        taskTime.textContent = formatDate(task.createdAt);
        checkbox.checked = task.completed;

        if (task.completed) {
            taskItem.classList.add('completed');
            if (task.completedAt) {
                taskTime.textContent = `Completed: ${formatDate(task.completedAt)}`;
            }
        }

        // Event Listeners
        checkbox.addEventListener('change', () => toggleTask(task.id));
        editBtn.addEventListener('click', () => openEditModal(task));
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        return taskElement;
    }

    // Render tasks
    function renderTasks() {
        pendingTasks.innerHTML = '';
        completedTasks.innerHTML = '';

        tasks.pending.forEach(task => {
            pendingTasks.appendChild(createTaskElement(task));
        });

        tasks.completed.forEach(task => {
            completedTasks.appendChild(createTaskElement(task));
        });
    }

    // Add new task
    function addTask(text) {
        const task = {
            id: Date.now().toString(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString(),
            completedAt: null
        };

        tasks.pending.push(task);
        saveTasks();
        renderTasks();
    }

    // Toggle task completion
    function toggleTask(taskId) {
        const pendingIndex = tasks.pending.findIndex(task => task.id === taskId);
        const completedIndex = tasks.completed.findIndex(task => task.id === taskId);

        if (pendingIndex !== -1) {
            const task = tasks.pending[pendingIndex];
            task.completed = true;
            task.completedAt = new Date().toISOString();
            tasks.completed.push(task);
            tasks.pending.splice(pendingIndex, 1);
        } else if (completedIndex !== -1) {
            const task = tasks.completed[completedIndex];
            task.completed = false;
            task.completedAt = null;
            tasks.pending.push(task);
            tasks.completed.splice(completedIndex, 1);
        }

        saveTasks();
        renderTasks();
    }

    // Delete task
    function deleteTask(taskId) {
        tasks.pending = tasks.pending.filter(task => task.id !== taskId);
        tasks.completed = tasks.completed.filter(task => task.id !== taskId);
        saveTasks();
        renderTasks();
    }

    // Edit task
    function openEditModal(task) {
        currentEditTask = task;
        editInput.value = task.text;
        editModal.classList.add('show');
    }

    function saveEdit() {
        if (currentEditTask && editInput.value.trim()) {
            const taskList = currentEditTask.completed ? tasks.completed : tasks.pending;
            const task = taskList.find(t => t.id === currentEditTask.id);
            if (task) {
                task.text = editInput.value.trim();
                saveTasks();
                renderTasks();
            }
        }
        closeEditModal();
    }

    function closeEditModal() {
        currentEditTask = null;
        editInput.value = '';
        editModal.classList.remove('show');
    }

    // Event Listeners
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = taskInput.value.trim();
        if (text) {
            addTask(text);
            taskInput.value = '';
        }
    });

    saveEditBtn.addEventListener('click', saveEdit);
    cancelEditBtn.addEventListener('click', closeEditModal);

    // Close modal when clicking outside
    editModal.addEventListener('click', (e) => {
        if (e.target === editModal) {
            closeEditModal();
        }
    });

    // Initial render
    renderTasks();
});
