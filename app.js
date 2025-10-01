let carrito = [];

function agregarJuego(nombre) {
  carrito.push(nombre);
  mostrarCarrito();
}

function mostrarCarrito() {
  let lista = document.getElementById("listaCarrito");
  lista.innerHTML = "";
  carrito.forEach((juego, index) => {
    let li = document.createElement("li");
    li.textContent = juego + " ";
    
    let btnEliminar = document.createElement("button");
    btnEliminar.textContent = "❌";
    btnEliminar.onclick = () => eliminarJuego(index);
    
    li.appendChild(btnEliminar);
    lista.appendChild(li);
  });
}

function eliminarJuego(index) {
  carrito.splice(index, 1);
  mostrarCarrito();
}

function enviarWhatsApp() {
  if (carrito.length === 0) {
    alert("⚠️ No tienes ninguna reserva.");
    return;
  }
  
  let numero = "573147778218"; // 📱 Pon aquí tu número de WhatsApp
  let mensaje = "Ey kaka: " + carrito.join(", ");
  let url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
  
  window.open(url, "_blank");
}
