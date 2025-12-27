const tabla = document.getElementById("tablaFactura");
const totalSpan = document.getElementById("total");

let items = JSON.parse(localStorage.getItem("factura")) || [];

function mostrarFactura() {
  tabla.innerHTML = "";
  let total = 0;

  items.forEach((item, index) => {
    const subtotal = item.cantidad * item.precio;
    total += subtotal;

    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${item.producto}</td>
      <td>${item.cantidad}</td>
      <td>$${item.precio.toFixed(2)}</td>
      <td>$${subtotal.toFixed(2)}</td>
      <td><button onclick="eliminarItem(${index})">Eliminar</button></td>
    `;

    tabla.appendChild(fila);
  });

  totalSpan.textContent = total.toFixed(2);
}

function agregarItem() {
  const producto = document.getElementById("producto").value;
  const cantidad = parseInt(document.getElementById("cantidad").value);
  const precio = parseFloat(document.getElementById("precio").value);

  if (producto === "" || isNaN(cantidad) || isNaN(precio)) return;

  items.push({ producto, cantidad, precio });
  localStorage.setItem("factura", JSON.stringify(items));

  document.getElementById("producto").value = "";
  document.getElementById("cantidad").value = "";
  document.getElementById("precio").value = "";

  mostrarFactura();
}

function eliminarItem(index) {
  items.splice(index, 1);
  localStorage.setItem("factura", JSON.stringify(items));
  mostrarFactura();
}

mostrarFactura();
