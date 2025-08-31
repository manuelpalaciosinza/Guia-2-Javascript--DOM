//1)
const mensajePuntoUno = document.getElementById("mensaje");
mensajePuntoUno.innerText = "Hola Manuel";

//2)
mensajePuntoUno.addEventListener("click", () => {
  mensajePuntoUno.style.color = "White";
  mensajePuntoUno.style.backgroundColor = "Black";
});

//3)
const botonAgregar = document.getElementById("btnAgregar");
botonAgregar.addEventListener("click", () => {
  let elementoLista = document.createElement("li");
  elementoLista.innerText = "Nuevo elemento";
  let lista = document.getElementById("lista");
  lista.appendChild(elementoLista);
});

const botonEliminar = document.getElementById("btnEliminar");
botonEliminar.addEventListener("click", () => {
  const lista = document.getElementById("lista");
  const items = lista.getElementsByTagName("li");
  if (items.length > 0) {
    items[items.length - 1].remove();
  }
});

///4)
const botonEnviar = document.getElementById("enviar");
botonEnviar.addEventListener("click", () => {
  event.preventDefault();
  let nombreInput = document.getElementById("nombre");
  let emailInput = document.getElementById("email");

  let nombre = nombreInput.value.trim();
  let email = emailInput.value.trim();

  if (nombre === "" || email === "") {
    alert("Porfavor completa ambos campos para enviar el formulario");
    return;
  }

  let nuevoRegistro = document.createElement("li");
  nuevoRegistro.innerText = "Nombre: " + nombre + "\nEmail: " + email;
  let listaResultados = document.getElementById("listaResultados");
  listaResultados.appendChild(nuevoRegistro);

  nombreInput.value = "";
  emailInput.value = "";
});
