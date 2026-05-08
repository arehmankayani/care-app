const healthForm = document.getElementById('health-form');
const healthMessage = document.getElementById('health-message');
const historyList = document.getElementById('health-history');
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

const HEALTH_KEY = 'womenHealthEntries';
const TASK_KEY = 'childCareTasks';

function getData(key) {
  return JSON.parse(localStorage.getItem(key) || '[]');
}

function setData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function renderHealthHistory() {
  const entries = getData(HEALTH_KEY).slice().reverse();
  historyList.innerHTML = '';

  if (!entries.length) {
    historyList.innerHTML = '<li>No entries yet.</li>';
    return;
  }

  entries.forEach((entry) => {
    const li = document.createElement('li');
    li.textContent = `${entry.date}: Water ${entry.water}, Sleep ${entry.sleep}h, Mood ${entry.mood}`;
    historyList.appendChild(li);
  });
}

function renderTasks() {
  const tasks = getData(TASK_KEY);
  taskList.innerHTML = '';

  if (!tasks.length) {
    taskList.innerHTML = '<li>No tasks yet.</li>';
    return;
  }

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.textContent = task.done ? 'Undo' : 'Done';
    button.addEventListener('click', () => {
      tasks[index].done = !tasks[index].done;
      setData(TASK_KEY, tasks);
      renderTasks();
    });

    const text = document.createElement('span');
    text.textContent = task.name;
    if (task.done) text.classList.add('done');

    li.append(text, document.createTextNode(' '), button);
    taskList.appendChild(li);
  });
}

healthForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const newEntry = {
    date: new Date().toLocaleDateString(),
    water: document.getElementById('water').value,
    sleep: document.getElementById('sleep').value,
    mood: document.getElementById('mood').value,
    notes: document.getElementById('notes').value.trim()
  };

  const entries = getData(HEALTH_KEY);
  entries.push(newEntry);
  setData(HEALTH_KEY, entries);

  healthForm.reset();
  healthMessage.textContent = 'Saved! Keep up your healthy routine.';
  renderHealthHistory();
});

taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = taskInput.value.trim();
  if (!name) return;

  const tasks = getData(TASK_KEY);
  tasks.push({ name, done: false });
  setData(TASK_KEY, tasks);

  taskForm.reset();
  renderTasks();
});

renderHealthHistory();
renderTasks();
