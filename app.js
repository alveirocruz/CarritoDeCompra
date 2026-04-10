const botones = document.querySelectorAll('.btn-agregar');
const lista = document.querySelector('#lista-carrito');
const badge = document.querySelector('#badge');
const totalSpan = document.querySelector('#total');
const btnVaciar = document.querySelector('#btn-vaciar');
const msgVacio = document.querySelector('#msg-vacio');

let cantidadItems = 0;
let totalAcumulado = 0;

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const nombre = boton.dataset.nombre;
        const precio = Number(boton.dataset.precio);

        agregarAlCarrito(nombre, precio);
    });
});

function agregarAlCarrito(nombre, precio) {
    msgVacio.style.display = 'none';

    const li = document.createElement('li');
    li.classList.add('list-group-item', 'd-flex', 'justify-content-between');

    li.innerHTML = `
    ${nombre} - $${precio.toLocaleString()}
    <button class="btn btn-sm btn-danger btn-eliminar">✕</button>
    `;

    lista.appendChild(li);

    cantidadItems++;
    totalAcumulado += precio;

    updateBadge();
    updateTotal();

    const btnEliminar = li.querySelector('.btn-eliminar');

    btnEliminar.addEventListener('click', () => {
        eliminarItem(li, precio);
    });
}

function eliminarItem(li, precio) {
    li.remove();

    cantidadItems--;
    totalAcumulado -= precio;

    updateBadge();
    updateTotal();

    if (cantidadItems === 0) {
        msgVacio.style.display = 'block';
    }
}

function updateTotal() {
    totalSpan.textContent = totalAcumulado.toLocaleString('es-CO');
}

function updateBadge() {
    badge.textContent = cantidadItems;
}

btnVaciar.addEventListener('click', () => {

    lista.querySelectorAll('li:not(#msg-vacio)')
    .forEach(li => li.remove());

    totalAcumulado = 0;
    cantidadItems = 0;

    updateTotal();
    updateBadge();

    msgVacio.style.display = 'block';
});

