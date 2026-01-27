const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');
const errorMessage = document.getElementById('errorMessage');

async function loadTasks() {
  try {
    const response = await fetch('/api/tasks');
    const tasks = await response.json();
    displayTasks(tasks);
  } catch (error) {
    showError('Failed to load tasks');
  }
}

function displayTasks(tasks) {
  if (tasks.length === 0) {
    taskList.innerHTML = '<li class="empty-state">No tasks yet. Add your first task above!</li>';
    return;
  }

  taskList.innerHTML = tasks.map(task => {
    const date = new Date(task.created_at);
    const formattedDate = date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    return `
      <li class="task-item">
        <div class="task-title">${escapeHtml(task.title)}</div>
        <div class="task-date">${formattedDate}</div>
      </li>
    `;
  }).join('');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

async function addTask() {
  const title = taskInput.value.trim();

  if (!title) {
    showError('Please enter a task');
    return;
  }

  try {
    const response = await fetch('/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title }),
    });

    if (!response.ok) {
      throw new Error('Failed to add task');
    }

    taskInput.value = '';
    hideError();
    await loadTasks();
  } catch (error) {
    showError('Failed to add task. Please try again.');
  }
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.add('show');
}

function hideError() {
  errorMessage.classList.remove('show');
}

addButton.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});

loadTasks();
