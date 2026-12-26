const STORAGE_KEY = 'my-day-tasks';

const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');
const taskCount = document.querySelector('#task-count');
const taskSummary = document.querySelector('#task-summary');
const remainingCount = document.querySelector('#remaining-count');
const emptyState = document.querySelector('#empty-state');
const clearCompletedButton = document.querySelector('#clear-completed');
const filterButtons = document.querySelectorAll('.filter');

let storageUnavailable = false;
let tasks = loadTasks();
let currentFilter = 'all';

document.querySelector('#today').textContent = new Intl.DateTimeFormat('zh-TW', {
  weekday: 'short', month: 'short', day: 'numeric',
}).format(new Date());

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(savedTasks)
      ? savedTasks.filter((task) => task && typeof task.id === 'string' && typeof task.text === 'string')
      : [];
  } catch {
    storageUnavailable = true;
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    storageUnavailable = true;
  }
}

function renderTasks() {
  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  taskList.replaceChildren();
  visibleTasks.forEach((task) => {
    const item = document.createElement('li');
    item.className = `task-item${task.completed ? ' completed' : ''}`;

    const checkButton = document.createElement('button');
    checkButton.className = 'check-button';
    checkButton.type = 'button';
    checkButton.setAttribute('aria-label', task.completed ? `取消完成：${task.text}` : `完成：${task.text}`);
    checkButton.setAttribute('aria-pressed', String(task.completed));
    if (task.completed) {
      const check = document.createElement('span');
      check.setAttribute('aria-hidden', 'true');
      check.textContent = '\u2713';
      checkButton.append(check);
    }
    checkButton.addEventListener('click', () => toggleTask(task.id));

    const text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = task.text;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.type = 'button';
    deleteButton.setAttribute('aria-label', `刪除：${task.text}`);
    deleteButton.textContent = '\u00D7';
    deleteButton.addEventListener('click', () => deleteTask(task.id));

    item.append(checkButton, text, deleteButton);
    taskList.append(item);
  });

  const activeTasks = tasks.filter((task) => !task.completed).length;
  const completedTasks = tasks.length - activeTasks;
  taskCount.textContent = String(tasks.length);
  remainingCount.textContent = `尚有 ${activeTasks} 項待辦`;
  taskSummary.textContent = tasks.length
    ? `${completedTasks ? `${completedTasks} 項已完成，` : ''}${activeTasks ? `還有 ${activeTasks} 項待處理` : '全部完成了，做得好！'}`
    : '為今天重要的事留出空間。';
  if (storageUnavailable) {
    taskSummary.textContent += ' 關閉頁面後，變更可能不會保留。';
  }
  emptyState.hidden = visibleTasks.length > 0;
  if (emptyState.hidden) emptyState.setAttribute('aria-hidden', 'true');
  else emptyState.removeAttribute('aria-hidden');
  clearCompletedButton.hidden = completedTasks === 0;
}

function addTask(text) {
  tasks.unshift({ id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, text, completed: false });
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task);
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    return;
  }
  addTask(text);
  taskInput.value = '';
  taskInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle('active', isActive);
      filterButton.setAttribute('aria-pressed', String(isActive));
    });
    renderTasks();
  });
});

clearCompletedButton.addEventListener('click', () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
});

renderTasks();
