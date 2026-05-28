const API_URL = 'http://localhost:3000';

const productsContainer = document.getElementById('products');
const cartContainer = document.getElementById('cart');
const cartTotalEl = document.getElementById('cart-total');
const emptyCartBtn = document.getElementById('empty-cart');

async function fetchProducts() {
  const res = await fetch(`${API_URL}/api/products`);
  const data = await res.json();
  renderProducts(data);
}

async function fetchCart() {
  const res = await fetch(`${API_URL}/api/cart`);
  const data = await res.json();
  renderCart(data);
}

function renderProducts(products) {
  productsContainer.innerHTML = '';

  products.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <div>
        <strong>${p.name}</strong><br>
        Precio: $${p.price}<br>
        Stock: ${p.stock}
      </div>
      <button ${p.stock <= 0 ? 'disabled' : ''} data-id="${p.id}">
        Agregar
      </button>
    `;
    productsContainer.appendChild(div);
  });

  productsContainer.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => addToCart(parseInt(btn.dataset.id)));
  });
}

function renderCart(cart) {
  cartContainer.innerHTML = '';
  let total = 0;

  if (cart.length === 0) {
    cartContainer.innerHTML = '<p>El carrito está vacío.</p>';
  } else {
    cart.forEach(item => {
      const div = document.createElement('div');
      div.className = 'cart-item';
      const subtotal = item.price * item.quantity;
      total += subtotal;

      div.innerHTML = `
        <div>
          <strong>${item.name}</strong><br>
          Cantidad: ${item.quantity}
        </div>
        <div>$${subtotal}</div>
      `;
      cartContainer.appendChild(div);
    });
  }

  cartTotalEl.textContent = `Total: $${total}`;
}

async function addToCart(productId) {
  const res = await fetch(`${API_URL}/api/cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId })
  });

  if (!res.ok) {
    const error = await res.json();
    alert(error.message || 'Error al agregar al carrito');
    return;
  }

  await fetchProducts();
  await fetchCart();
}

async function emptyCart() {
  const res = await fetch(`${API_URL}/api/cart`, {
    method: 'DELETE'
  });

  if (!res.ok) {
    alert('Error al vaciar el carrito');
    return;
  }

  await fetchProducts();
  await fetchCart();
}

emptyCartBtn.addEventListener('click', emptyCart);

// Inicialización
fetchProducts();
fetchCart();
