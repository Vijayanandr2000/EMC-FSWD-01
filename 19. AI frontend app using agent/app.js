const form = document.querySelector('#add-form');
const input = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');
const taskCount = document.querySelector('#task-count');
const emptyState = document.querySelector('#empty-state');

function updateSummary() {
  const count = taskList.children.length;
  taskCount.textContent = `${count} ${count === 1 ? 'task' : 'tasks'}`;
  emptyState.hidden = count > 0;
}

function addTask(text) {
  const item = document.createElement('li');
  item.className = 'task-item';

  const completeButton = document.createElement('button');
  completeButton.className = 'complete-button';
  completeButton.type = 'button';
  completeButton.setAttribute('aria-label', `Mark "${text}" as complete`);
  completeButton.setAttribute('aria-pressed', 'false');

  const taskText = document.createElement('span');
  taskText.className = 'task-text';
  taskText.textContent = text;

  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete-button';
  deleteButton.type = 'button';
  deleteButton.setAttribute('aria-label', `Delete "${text}"`);
  deleteButton.textContent = '×';

  completeButton.addEventListener('click', () => {
    const isComplete = item.classList.toggle('is-complete');
    completeButton.setAttribute('aria-pressed', String(isComplete));
    completeButton.setAttribute(
      'aria-label',
      `Mark "${text}" as ${isComplete ? 'incomplete' : 'complete'}`,
    );
  });

  deleteButton.addEventListener('click', () => {
    item.remove();
    updateSummary();
  });

  item.append(completeButton, taskText, deleteButton);
  taskList.append(item);
  updateSummary();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    input.focus();
    return;
  }

  addTask(text);
  form.reset();
  input.focus();
});

updateSummary();
