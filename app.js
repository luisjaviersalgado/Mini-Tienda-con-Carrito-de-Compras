// Global state
let cantidadItems = 0;
let totalAcumulado = 0;

// DOM references
const botonesAgregar = document.querySelectorAll(".btn-agregar");
const listaCarrito = document.querySelector("#lista-carrito");
const badge = document.querySelector("#badge");
const total = document.querySelector("#total");
const btnVaciar = document.querySelector("#btn-vaciar");
const msgVacio = document.querySelector("#msg-vacio");

// Add click event to all add buttons
botonesAgregar.forEach((boton) => {
  boton.addEventListener("click", () => {
    const nombre = boton.dataset.nombre;
    const precio = parseFloat(boton.dataset.precio);
    const imagen = boton.dataset.imagen;

    agregarAlCarrito(nombre, precio, imagen);
  });
});

// Add product to cart
function agregarAlCarrito(nombre, precio, imagen) {
  ocultarMensajeVacio();

  const li = document.createElement("li");
  li.className =
    "list-group-item d-flex justify-content-between align-items-center gap-3";

  li.innerHTML = `
    <div class="d-flex align-items-center gap-3">
      <img src="${imagen}" alt="${nombre}" class="imagen-carrito">
      <div>
        <strong>${nombre}</strong><br>
        <span>$${precio.toLocaleString("es-CO", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })}</span>
      </div>
    </div>
    <button class="btn btn-sm btn-outline-danger btn-eliminar">X</button>
  `;

  listaCarrito.appendChild(li);

  cantidadItems++;
  totalAcumulado += precio;

  updateBadge();
  updateTotal();

  const btnEliminar = li.querySelector(".btn-eliminar");
  btnEliminar.addEventListener("click", () => {
    eliminarItem(li, precio);
  });
}

// Remove product from cart
function eliminarItem(li, precio) {
  li.remove();

  cantidadItems--;
  totalAcumulado -= precio;

  updateBadge();
  updateTotal();
  mostrarMensajeVacioSiCorresponde();
}

// Update navbar badge
function updateBadge() {
  badge.textContent = cantidadItems;
}

// Update total amount
function updateTotal() {
  total.textContent =
    "$" +
    totalAcumulado.toLocaleString("es-CO", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
}

// Empty cart
btnVaciar.addEventListener("click", () => {
  listaCarrito
    .querySelectorAll("li:not(#msg-vacio)")
    .forEach((li) => li.remove());

  cantidadItems = 0;
  totalAcumulado = 0;

  updateBadge();
  updateTotal();
  mostrarMensajeVacio();
});

// Hide empty message
function ocultarMensajeVacio() {
  msgVacio.style.display = "none";
}

// Show empty message
function mostrarMensajeVacio() {
  msgVacio.style.display = "block";
}

// Show empty message if cart has no items
function mostrarMensajeVacioSiCorresponde() {
  const items = listaCarrito.querySelectorAll("li:not(#msg-vacio)");

  if (items.length === 0) {
    mostrarMensajeVacio();
  }
}