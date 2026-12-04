const inputTarea = document.querySelector('#input-tarea');
const btnAgregar = document.querySelector('#btn-agregar');
const mensajeError = document.querySelector('#mensaje-error');
const listaTareas = document.querySelector('#lista-tareas');

function crearTarea(texto) {
  const li = document.createElement('li');
  li.classList.add('tarea');

  const span = document.createElement('span');
  span.textContent = texto;

  const btnCompletar = document.createElement('button');
  btnCompletar.textContent = 'Completar';
  btnCompletar.classList.add('btn-completar');

  const btnEliminar = document.createElement('button');
  btnEliminar.textContent = 'Eliminar';
  btnEliminar.classList.add('btn-eliminar');

  li.append(span, btnCompletar, btnEliminar);
  listaTareas.append(li);
}

