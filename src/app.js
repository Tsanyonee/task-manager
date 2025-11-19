document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
<<<<<<< HEAD

  const form = document.createElement('form');
  

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'Nhập công việc mới...';
  input.required = true;

  const prioritySelect = document.createElement('select');
  const options = ['Thấp', 'TrungBình', 'Cao'];
  options.forEach(option => {
    const opt = document.createElement('option');
    opt.value = option.toLowerCase();
    opt.textContent = option;
    prioritySelect.appendChild(opt);
  });

  const button = document.createElement('button');
  button.textContent = 'Thêm';
  form.appendChild(input);
  form.appendChild(prioritySelect);
  form.appendChild(button);

  app.appendChild(form); 
=======
  const form document.createElement('form');
   const input = document.createElement('input');
  input.type = 'text' 
  input.placeholder = 'Nhập công việc mới...';
  const button = document.createElement('button');
  button.textContent = 'Thêm';
  form.appendChild(input);
  form.appendChild(bottom);
    
  const taskList = document.createElement('ul');
  taskList.id = 'task-list';
  app.appendChild(form);
  app.appendChild(taskList);
  form.addEventListener('submit',fuction(e) {
    e.preventDefault();
    const taskText = input.value.trim();
    if (taskText) {
      addTask(taskText);
      input.value = ";
    }
});

 function addTask(text) {
   const li = document.createElement('li')
   li.textContent = text;
   taskList.appendChild(li);
 }
>>>>>>> feature/task-list
});
