let pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
let indiceEditar = null;

function renderPedidos(filtroBusqueda = "") {
    const cuerpoTabla = document.getElementById('tablaPedidos');
    cuerpoTabla.innerHTML = "";
    pedidos
        .filter(pedido => Object.values(pedido).join(" ").toLowerCase().includes(filtroBusqueda.toLowerCase()))
        .forEach((pedido, indice) => {
            cuerpoTabla.innerHTML += `
                <tr>
                    <td>${indice + 1}</td>
                    <td>${pedido.cliente}</td>
                    <td>${pedido.producto}</td>
                    <td>${pedido.precio}</td>
                    <td><img src="${pedido.imagen}" alt="" width="40"></td>
                    <td>${pedido.descripcion}</td>
                    <td>
                        <button onclick="editarPedido(${indice})">✏️</button>
                        <button onclick="eliminarPedido(${indice})">❌</button>
                    </td>
                </tr>
            `;
        });
}

document.getElementById('pedidoForm').onsubmit = function(evento) {
    evento.preventDefault();
    const pedido = {
        cliente: document.getElementById('cliente').value,
        producto: document.getElementById('producto').value,
        precio: document.getElementById('precio').value,
        imagen: document.getElementById('imagen').value,
        descripcion: document.getElementById('descripcion').value
    };
    if (indiceEditar === null) {
        pedidos.push(pedido);
    } else {
        pedidos[indiceEditar] = pedido;
        indiceEditar = null;
        document.getElementById('btnGuardar').style.display = '';
        document.getElementById('btnActualizar').style.display = 'none';
    }
    localStorage.setItem('pedidos', JSON.stringify(pedidos));
    renderPedidos();
    this.reset();
};

window.editarPedido = function(indice) {
    const pedido = pedidos[indice];
    document.getElementById('cliente').value = pedido.cliente;
    document.getElementById('producto').value = pedido.producto;
    document.getElementById('precio').value = pedido.precio;
    document.getElementById('imagen').value = pedido.imagen;
    document.getElementById('descripcion').value = pedido.descripcion;
    indiceEditar = indice;
    document.getElementById('btnGuardar').style.display = 'none';
    document.getElementById('btnActualizar').style.display = '';
};

window.eliminarPedido = function(indice) {
    if (confirm("¿Eliminar pedido?")) {
        pedidos.splice(indice, 1);
        localStorage.setItem('pedidos', JSON.stringify(pedidos));
        renderPedidos();
    }
};

document.getElementById('btnActualizar').onclick = function() {
    document.getElementById('pedidoForm').dispatchEvent(new Event('submit'));
};

document.getElementById('buscador').oninput = function() {
    renderPedidos(this.value);
};

renderPedidos();