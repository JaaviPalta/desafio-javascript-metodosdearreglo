const input = document.getElementById("input");
const btnAgregar = document.getElementById("boton-agregar");
const listaId = document.getElementById("lista-id");
const listaTareas = document.getElementById("lista-tareas");
const total = document.getElementById("total");
const realizadas = document.getElementById("realizadas");

const tareas = [
  { id: 1, descripcion: "Estudiar JavaScript", completado: false },
  { id: 2, descripcion: "Hacer el desafío", completado: true },
  { id: 3, descripcion: "Repasar arreglos", completado: false }
];

function render() {
  let htmlId = "";
  let htmlTareas = "";

  for (let tarea of tareas) {
    htmlId += `<li>${tarea.id}</li>`;

    htmlTareas += `
      <li class="tarea-item">
        <span class="tarea-texto ${tarea.completado ? "completada" : ""}">
          ${tarea.descripcion}
        </span>

        <div class="controls">
          <input 
            type="checkbox"
            ${tarea.completado ? "checked" : ""}
            onclick="cambiar(${tarea.id})"
          >
          <button onclick="borrar(${tarea.id})">✖</button>
        </div>
      </li>
    `;
  }

  listaId.innerHTML = htmlId;
  listaTareas.innerHTML = htmlTareas;

  total.textContent = tareas.length;
  realizadas.textContent = tareas.filter(t => t.completado).length;
}

btnAgregar.addEventListener("click", () => {
  const descripcion = input.value;

  tareas.push({
    id: Date.now(),
    descripcion: descripcion,
    completado: false
  });

  input.value = "";
  render();
});

function borrar(id) {
  const index = tareas.findIndex(t => t.id === id);
  tareas.splice(index, 1);
  render();
}

function cambiar(id) {
  const index = tareas.findIndex(t => t.id === id);
  tareas[index].completado = !tareas[index].completado;
  render();
}

render();
