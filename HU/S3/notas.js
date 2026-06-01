
// TASK 2 · Selección de elementos del DOM
const inputNota    = document.getElementById("inputNota");      // método 1
const btnAgregar   = document.getElementById("btnAgregar");     // método 1
const listaNotas   = document.querySelector("#listaNotas");     // método 2
const mensajeError = document.querySelector("#mensajeError");   // método 2
const estadoVacio  = document.getElementById("estadoVacio");

// Verificar que los elementos existen
console.log("inputNota", inputNota);
console.log("btnAgregar", btnAgregar);
console.log("listaNotas", listaNotas);

// ----------------------------------------------------------------
// TASK 5 · Arreglo en memoria + clave de LocalStorage
// ----------------------------------------------------------------
const LS_KEY = "notas";
let notas = [];

// ----------------------------------------------------------------
// TASK 5 · Guardar notas en LocalStorage
// ----------------------------------------------------------------
function guardarEnStorage() {
  localStorage.setItem(LS_KEY, JSON.stringify(notas));
  console.log("Guardado en LocalStorage:", notas);
}

// ----------------------------------------------------------------
// TASK 3 · Crear un <li> y agregarlo al DOM
// ----------------------------------------------------------------
function agregarNota() {
  const texto = inputNota.value.trim();

  // Validar que el input no esté vacío
  if (texto === "") {
    mensajeError.textContent = "El campo no puede estar vacío.";
    inputNota.focus();
    return;
  }

  mensajeError.textContent = "";

  // Guardar en el arreglo
  notas.push(texto);

  // Crear el <li>
  const li = document.createElement("li");
  li.dataset.indice = notas.length - 1;

  const span = document.createElement("span");
  span.className = "texto";
  span.textContent = texto;           // modificar contenido con textContent

  const btnEliminar = document.createElement("button");
  btnEliminar.className = "btn-eliminar";
  btnEliminar.textContent = "Eliminar";
  btnEliminar.addEventListener("click", () => eliminarNota(li));

  li.appendChild(span);
  li.appendChild(btnEliminar);

  listaNotas.appendChild(li);         // insertar con appendChild

  console.log("Nota agregada:", texto);

  // Limpiar y enfocar el input
  inputNota.value = "";
  inputNota.focus();

  guardarEnStorage();
  toggleVacio();
}

// ----------------------------------------------------------------
// TASK 4 · Eliminar un <li> del DOM
// ----------------------------------------------------------------
function eliminarNota(li) {
  const indice = parseInt(li.dataset.indice);
  const texto  = notas[indice];

  listaNotas.removeChild(li);         // eliminar con removeChild
  notas.splice(indice, 1);

  // Reasignar índices en los <li> restantes
  listaNotas.querySelectorAll("li").forEach((item, i) => {
    item.dataset.indice = i;
  });

  console.log("Nota eliminada:", texto);

  guardarEnStorage();
  toggleVacio();
}

// ----------------------------------------------------------------
// TASK 5 · Cargar notas desde LocalStorage al iniciar
// ----------------------------------------------------------------
function cargarNotas() {
  const datos = localStorage.getItem(LS_KEY);

  if (datos) {
    notas = JSON.parse(datos);

    notas.forEach((texto, indice) => {
      const li = document.createElement("li");
      li.dataset.indice = indice;

      const span = document.createElement("span");
      span.className = "texto";
      span.textContent = texto;

      const btnEliminar = document.createElement("button");
      btnEliminar.className = "btn-eliminar";
      btnEliminar.textContent = "Eliminar";
      btnEliminar.addEventListener("click", () => eliminarNota(li));

      li.appendChild(span);
      li.appendChild(btnEliminar);
      listaNotas.appendChild(li);
    });

    console.log("Notas cargadas desde LocalStorage:", notas.length);
  } else {
    console.log("No hay notas guardadas.");
  }

  toggleVacio();
}

// Mostrar u ocultar el mensaje "sin notas"
function toggleVacio() {
  estadoVacio.style.display = notas.length === 0 ? "block" : "none";
}

// ----------------------------------------------------------------
// Eventos
// ----------------------------------------------------------------
btnAgregar.addEventListener("click", agregarNota);

inputNota.addEventListener("keydown", (e) => {
  if (e.key === "Enter") agregarNota();
});

// ----------------------------------------------------------------
// TASK 5 · Iniciar la app cargando las notas guardadas
// ----------------------------------------------------------------
document.addEventListener("DOMContentLoaded", cargarNotas);
