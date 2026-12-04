const inputTarea = document.querySelector('#input-tarea');
const btnAgregar = document.querySelector('#btn-agregar');
const mensajeError = document.querySelector('#mensaje-error');
const listaTareas = document.querySelector('#lista-tareas');
const spanTotal = document.querySelector('#total');
const spanCompletadas = document.querySelector('#completadas');
const spanPendientes = document.querySelector('#pendientes');
const barraRelleno = document.querySelector('#barra-relleno');
const textoPorcentaje = document.querySelector('#porcentaje');

function actualizarResumen() {
  const total = listaTareas.querySelectorAll('.tarea').length;
  const completadas = listaTareas.querySelectorAll('.tarea.completada').length;
  const pendientes = total - completadas;

  let porcentaje = 0;
  if (total > 0) {
    porcentaje = Math.round((completadas / total) * 100);
  }

  spanTotal.textContent = total;
  spanCompletadas.textContent = completadas;
  spanPendientes.textContent = pendientes;
  barraRelleno.style.width = porcentaje + '%';
  textoPorcentaje.textContent = porcentaje + ' % completado';
}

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

function agregarTarea() {
  const texto = inputTarea.value.trim();

  if (texto === '') {
    mensajeError.textContent = 'La tarea no puede estar vacía.';
    return;
  }

  mensajeError.textContent = '';
  crearTarea(texto);
  inputTarea.value = '';
  inputTarea.focus();
  actualizarResumen();
}

btnAgregar.addEventListener('click', agregarTarea);

listaTareas.addEventListener('click', function (evento) {
  const boton = evento.target;
  const tarea = boton.closest('.tarea');

  if (boton.classList.contains('btn-completar')) {
    tarea.classList.add('completada');
    boton.disabled = true;
  }

  if (boton.classList.contains('btn-eliminar')) {
    tarea.remove();
  }

  actualizarResumen();
});

actualizarResumen();
