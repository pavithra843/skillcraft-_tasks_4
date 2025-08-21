function addTask() {
  const taskInput = document.getElementById('taskInput');
  const taskDateTime = document.getElementById('taskDateTime');
  const taskList = document.getElementById('taskList');

  const taskText = taskInput.value.trim();
  const taskTime = taskDateTime.value;

  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  const li = document.createElement('li');

  const taskInfo = document.createElement('div');
  taskInfo.classList.add('task-info');
  taskInfo.innerHTML = `<strong>${taskText}</strong> <small>${taskTime || ''}</small>`;

  const actions = document.createElement('div');

  const completeBtn = document.createElement('button');
  completeBtn.textContent = '✔';
  completeBtn.onclick = () => li.classList.toggle('completed');

  const editBtn = document.createElement('button');
  editBtn.textContent = '✏';
  editBtn.onclick = () => {
    taskInput.value = taskText;
    taskDateTime.value = taskTime;
    li.remove();
  };

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑';
  deleteBtn.onclick = () => li.remove();

  actions.appendChild(completeBtn);
  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(taskInfo);
  li.appendChild(actions);

  taskList.appendChild(li);

  taskInput.value = '';
  taskDateTime.value = '';
}
