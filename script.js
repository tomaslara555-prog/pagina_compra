const listaCarrito = document.getElementById('lista-carrito');
const totalDiv = document.getElementById('total');
const gridProductos = document.getElementById('grid-productos');
const selectedCategoryLabel = document.getElementById('selected-category');
const categoryButtons = document.querySelectorAll('.category-button');
const navCategoryButtons = document.querySelectorAll('.dropdown-menu button');
const searchToggle = document.getElementById('search-toggle');
const searchBar = document.getElementById('search-bar');
const searchInput = document.getElementById('search-input');
const themeToggle = document.getElementById('theme-toggle');
const btnPagar = document.getElementById('btn-pagar');
const checkoutSection = document.getElementById('checkout-section');
const homeHero = document.getElementById('home');
const catalogo = document.getElementById('catalogo');

const productos = [
    {
        nombre: 'Casco Integral Carbono',
        imagen: 'https://images.pexels.com/photos/3039970/pexels-photo-3039970.jpeg?auto=compress&cs=tinysrgb&w=800',
        precio: 129.99,
        descripcion: 'Ligero, ventilado y con diseño aerodinámico para rutas largas.',
        category: 'Cascos'
    },
    {
        nombre: 'Guantes de Moto Premium',
        imagen: 'https://images.pexels.com/photos/1631991/pexels-photo-1631991.jpeg?auto=compress&cs=tinysrgb&w=800',
        precio: 39.99,
        descripcion: 'Protección ergonómica con refuerzos en nudillos y palma antideslizante.',
        category: 'Ropa'
    },
    {
        nombre: 'Retrovisor LED',
        imagen: 'https://images.pexels.com/photos/1595152/pexels-photo-1595152.jpeg?auto=compress&cs=tinysrgb&w=800',
        precio: 24.50,
        descripcion: 'Retrovisor lateral con señal de giro integrado y ajuste universal.',
        category: 'Accesorios'
    },
    {
        nombre: 'Llantas Todo Terreno',
        imagen: 'https://images.pexels.com/photos/1058308/pexels-photo-1058308.jpeg?auto=compress&cs=tinysrgb&w=800',
        precio: 179.00,
        descripcion: 'Neumáticos reforzados para uso en asfalto y caminos de tierra.',
        category: 'Componentes'
    },
    {
        nombre: 'Maleta Trasera Expandible',
        imagen: 'https://images.pexels.com/photos/1230689/pexels-photo-1230689.jpeg?auto=compress&cs=tinysrgb&w=800',
        precio: 84.90,
        descripcion: 'Almacenaje resistente al agua con cierre seguro y espuma interior.',
        category: 'Accesorios'
    },
    {
        nombre: 'Bombilla LED H4',
        imagen: 'https://images.pexels.com/photos/1398555/pexels-photo-1398555.jpeg?auto=compress&cs=tinysrgb&w=800',
        precio: 18.75,
        descripcion: 'Iluminación brillante y eficiente para mayor visibilidad nocturna.',
        category: 'Componentes'
    },
    {
        nombre: 'Chaqueta de Cordura Pro',
        imagen: 'https://images.pexels.com/photos/1031940/pexels-photo-1031940.jpeg?auto=compress&cs=tinysrgb&w=800',
        precio: 165.00,
        descripcion: 'Protecciones certificadas CE, impermeable y forro térmico removible.',
        category: 'Ropa'
    },
    {
        nombre: 'Candado de Disco Alarma',
        imagen: 'https://images.pexels.com/photos/5955079/pexels-photo-5955079.jpeg?auto=compress&cs=tinysrgb&w=800',
        precio: 49.99,
        descripcion: 'Acero inoxidable con alarma sonora de 110dB y sensor de choque.',
        category: 'Accesorios'
    },
    {
        nombre: 'Kit de Limpieza Cadena',
        imagen: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=800',
        precio: 29.50,
        descripcion: 'Incluye desengrasante, lubricante y cepillo ergonómico.',
        category: 'Componentes'
    },
    {
        nombre: 'Escape Akrapovič Carbono',
        imagen: 'https://images.pexels.com/photos/2116489/pexels-photo-2116489.jpeg?auto=compress&cs=tinysrgb&w=800',
        precio: 420.00,
        descripcion: 'Sistema de escape de alta gama para optimizar sonido y potencia.',
        category: 'Componentes'
    }
];

let carrito = [];
let selectedCategory = 'all';
let searchQuery = '';

function renderProductos() {
    const productosFiltrados = productos.filter(producto => {
        const matchCategory = selectedCategory === 'all' || producto.category === selectedCategory;
        const matchSearch = producto.nombre.toLowerCase().includes(searchQuery.toLowerCase()) || producto.descripcion.toLowerCase().includes(searchQuery.toLowerCase()) || producto.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    gridProductos.innerHTML = '';

    if (!productosFiltrados.length) {
        gridProductos.innerHTML = '<p class="empty-state">No se encontraron productos con esa búsqueda o categoría.</p>';
        return;
    }

    productosFiltrados.forEach((producto, index) => {
        const card = document.createElement('article');
        card.className = 'producto-card';
        card.innerHTML = `
            <div class="producto-media">
                <img src="${producto.imagen}" alt="${producto.nombre}">
            </div>
            <div class="producto-body">
                <strong>${producto.nombre}</strong>
                <p>${producto.descripcion}</p>
                <div class="producto-footer">
                    <span class="precio">$${producto.precio.toFixed(2)}</span>
                    <button type="button">Agregar</button>
                </div>
            </div>
        `;

        const boton = card.querySelector('button');
        boton.addEventListener('click', () => agregarAlCarrito(producto));
        gridProductos.appendChild(card);
    });
}

function agregarAlCarrito(producto) {
    carrito.push(producto);
    mostrarCarrito();
}

function mostrarCarrito() {
    listaCarrito.innerHTML = '';
    let total = 0;

    carrito.forEach((prod, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <img src="${prod.imagen}" alt="${prod.nombre}">
            <div class="item-info">
                <strong>${prod.nombre}</strong>
                <span>Haz click para eliminar</span>
            </div>
            <div class="item-price">$${prod.precio.toFixed(2)}</div>
        `;

        li.addEventListener('click', () => eliminarProducto(index));
        listaCarrito.appendChild(li);
        total += prod.precio;
    });

    totalDiv.textContent = `Total: $${total.toFixed(2)}`;
    btnPagar.style.display = carrito.length > 0 ? 'block' : 'none';
}

function eliminarProducto(index) {
    carrito.splice(index, 1);
    mostrarCarrito();
}

function updateCategory(category) {
    selectedCategory = category;
    selectedCategoryLabel.textContent = category === 'all' ? 'Todos' : category;
    categoryButtons.forEach(button => button.classList.toggle('active', button.dataset.category === category));
    renderProductos();
}

function toggleSearchBar() {
    searchBar.classList.toggle('visible');
    if (searchBar.classList.contains('visible')) {
        searchInput.focus();
    }
}

categoryButtons.forEach(button => button.addEventListener('click', () => updateCategory(button.dataset.category)));
navCategoryButtons.forEach(button => button.addEventListener('click', () => updateCategory(button.dataset.category)));
searchToggle.addEventListener('click', toggleSearchBar);
searchInput.addEventListener('input', event => {
    searchQuery = event.target.value.trim();
    renderProductos();
});

function toggleTheme() {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    themeToggle.textContent = isLight ? '☀️' : '🌙';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', toggleTheme);

btnPagar.addEventListener('click', () => {
    homeHero.style.display = 'none';
    catalogo.style.display = 'none';
    document.getElementById('carrito').style.display = 'none';
    checkoutSection.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

function volverAlCarrito() {
    homeHero.style.display = 'grid';
    catalogo.style.display = 'block';
    document.getElementById('carrito').style.display = 'block';
    checkoutSection.style.display = 'none';
}

document.getElementById('payment-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Procesando...';
    submitBtn.disabled = true;

    setTimeout(() => {
        alert('¡Pago realizado con éxito! Gracias por tu compra en MotoShop.');
        carrito = [];
        mostrarCarrito();
        volverAlCarrito();
        submitBtn.textContent = 'Confirmar Pago';
        submitBtn.disabled = false;
    }, 2000);
});

renderProductos();