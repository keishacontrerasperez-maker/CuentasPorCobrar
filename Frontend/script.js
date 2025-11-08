const apiUrl = "http://localhost:5097/api/Clientes";
const form = document.getElementById("clienteForm");
const tabla = document.querySelector("#tablaClientes tbody");

async function cargarClientes() {
  tabla.innerHTML = "";
  const res = await fetch(apiUrl);
  const clientes = await res.json();

  clientes.forEach(c => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${c.id}</td>
      <td>${c.nombre}</td>
      <td>${c.correo}</td>
      <td>$${c.montoPendiente}</td>
      <td>
        <button onclick="eliminarCliente(${c.id})">🗑️</button>
      </td>
    `;
    tabla.appendChild(fila);
  });
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const nuevoCliente = {
    nombre: document.getElementById("nombre").value,
    correo: document.getElementById("correo").value,
    montoPendiente: parseFloat(document.getElementById("monto").value)
  };

  await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nuevoCliente)
  });

  form.reset();
  cargarClientes();
});

async function eliminarCliente(id) {
  if (confirm("¿Seguro que deseas eliminar este cliente?")) {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    cargarClientes();
  }
}

cargarClientes();
