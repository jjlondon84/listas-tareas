// ===== 1. Seleccionar los elementos del HTML =====
const inputTarea = document.querySelector('#input-tarea');
const btnAgregar = document.querySelector('#btn-agregar');
const mensajeError = document.querySelector('#mensaje-error');
const listaTareas = document.querySelector('#lista-tareas');

// ===== 2. Crear una tarea nueva =====
function crearTarea(texto) {
  const li = document.createElement('li');
  li.classList.add('tarea');

  const span = document.createElement('span');
  span.textContent = texto; // textContent: el texto se muestra tal cual, sin interpretar HTML

  const btnCompletar = document.createElement('button');
  btnCompletar.textContent = 'Completar';
  btnCompletar.classList.add('btn-completar');

  const btnEliminar = document.createElement('button');
  btnEliminar.textContent = 'Eliminar';
  btnEliminar.classList.add('btn-eliminar');

  li.append(span, btnCompletar, btnEliminar);
  listaTareas.append(li);
}

// ===== 3. Agregar una tarea (con validación) =====
function agregarTarea() {
  const texto = inputTarea.value.trim(); // trim() quita los espacios del inicio y del final

  if (texto === '') {
    mensajeError.textContent = 'La tarea no puede estar vacía.';
    return;
  }

  mensajeError.textContent = '';
  crearTarea(texto);
  inputTarea.value = '';
  inputTarea.focus();
}

btnAgregar.addEventListener('click', agregarTarea);
