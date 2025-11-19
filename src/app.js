document.addEventListener('DOMContentLoaded'. () => {
   const app = document.getElementById('app');
   const form = document.createElement('form');
   const input = document.createElement ('input');
   input.type = 'text';
   input.placeholder = 'Nhập công việc mới...';
   const button = documen.createElement('button');
   button.textContent = 'Thêm';
   form.appendChild(input)
   form.appendChild(button);
   app.appendChild(form); 
});
