<div id="root"></div>
<script src="index.js" type="module"></script>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Mini E-Commerce</title>
<style>
  body { font-family: Arial, sans-serif; margin:0; padding:0; background:#f4f4f4; }
  .container { max-width: 1200px; margin: auto; padding: 20px; }
  .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
  .search input { padding:5px; width:200px; }
  .main { display: flex; gap: 20px; }
  .filters { width: 250px; background: #fff; padding: 10px; border-radius: 5px; }
  .products { flex: 1; display: grid; grid-template-columns: repeat(auto-fill,minmax(200px,1fr)); gap: 20px; }
  .card { background: #fff; padding: 10px; border-radius:5px; text-align:center; }
  .card img { width:100%; height:150px; object-fit:cover; border-radius:5px; }
  .card-actions { margin-top: 10px; display: flex; justify-content: space-around; }
  .cart-item { display: flex; justify-content: space-between; margin:5px 0; }
  .cart-actions { margin-top:10px; display:flex; justify-content:space-between; }
  .modal { position: fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); display:flex; justify-content:center; align-items:center; }
  .modal-content { background:#fff; padding:20px; border-radius:5px; max-width:400px; width:100%; text-align:center; }
  .modal-content img { width:100%; height:200px; object-fit:cover; margin-bottom:10px; }
</style>
</head>
<body>

<div class="container">
  <header class="header">
    <h1>Mini E-Commerce</h1>
    <div class="search">
      <input type="text" id="searchInput" placeholder="Search products...">
      <button onclick="fetchProducts()">Search</button>
    </div>
  </header>

  <div class="main">
    <!-- Sidebar -->
    <aside class="filters">
      <h3>Filter</h3>
      <div>
        <label>Category:</label>
        <select id="categorySelect" onchange="fetchProducts()">
          <option value="">All</option>
        </select>
      </div>
      <div>
        <h3>Cart</h3>
        <div id="cartContainer">Cart is empty</div>
      </div>
    </aside>

    <!-- Products -->
    <section class="products" id="productsContainer"></section>
  </div>
</div>

<!-- Modal -->
<div id="modal" class="modal" style="display:none;">
  <div class="modal-content" id="modalContent"></div>
</div>

<script>
const sampleProducts = [
  { id: 1, name: 'Product A', category: 'Electronics', price: 49.99, description: 'High-quality gadget', image: 'https://via.placeholder.com/150' },
  { id: 2, name: 'Product B', category: 'Clothing', price: 29.99, description: 'Comfortable clothing', image: 'https://via.placeholder.com/150' },
  { id: 3, name: 'Product C', category: 'Electronics', price: 99.99, description: 'Another gadget', image: 'https://via.placeholder.com/150' },
  { id: 4, name: 'Product D', category: 'Books', price: 19.99, description: 'Interesting book', image: 'https://via.placeholder.com/150' },
];

let products = [...sampleProducts];
let cart = [];

const categories = Array.from(new Set(sampleProducts.map(p => p.category)));
const categorySelect = document.getElementById('categorySelect');
categories.forEach(cat => {
  const option = document.createElement('option');
  option.value = cat;
  option.textContent = cat;
  categorySelect.appendChild(option);
});

function fetchProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const category = categorySelect.value;
  let filtered = sampleProducts.filter(p => p.name.toLowerCase().includes(query));
  if (category) filtered = filtered.filter(p => p.category === category);
  products = filtered;
  renderProducts();
}

function renderProducts() {
  const container = document.getElementById('productsContainer');
  container.innerHTML = '';
  if (products.length === 0) {
    container.textContent = 'No products found';
    return;
  }
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p>$${p.price.toFixed(2)}</p>
      <p class="desc">${p.description}</p>
      <div class="card-actions">
        <button onclick="showDetails(${p.id})">Details</button>
        <button onclick="addToCart(${p.id})">Add to cart</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function addToCart(id) {
  const prod = sampleProducts.find(p => p.id === id);
  const existing = cart.find(item => item.product.id === id);
  if (existing) existing.quantity++;
  else cart.push({ product: prod, quantity: 1 });
  renderCart();
}

function updateQty(id, qty) {
  const item = cart.find(i => i.product.id === id);
  if (item) item.quantity = qty;
  renderCart();
}

function clearCart() {
  cart = [];
  renderCart();
}

function checkout() {
  if (cart.length === 0) return alert('Cart is empty');
  const order = {
    id: Math.floor(Math.random() * 10000),
    total: cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  };
  alert(`Order placed! Order ID: ${order.id}\nTotal: $${order.total.toFixed(2)}`);
  clearCart();
}

function renderCart() {
  const container = document.getElementById('cartContainer');
  container.innerHTML = '';
  if (cart.length === 0) {
    container.textContent = 'Cart is empty';
    return;
  }
  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <span>${item.product.name} ($${item.product.price.toFixed(2)})</span>
      <input type="number" min="1" value="${item.quantity}" style="width:50px;" onchange="updateQty(${item.product.id}, this.value)">
    `;
    container.appendChild(div);
  });
  const actions = document.createElement('div');
  actions.className = 'cart-actions';
  actions.innerHTML = `
    <button onclick="clearCart()">Clear</button>
    <button onclick="checkout()">Checkout</button>
  `;
  container.appendChild(actions);
}

function showDetails(id) {
  const prod = sampleProducts.find(p => p.id === id);
  const modal = document.getElementById('modal');
  const modalContent = document.getElementById('modalContent');
  modalContent.innerHTML = `
    <h2>${prod.name}</h2>
    <img src="${prod.image}" alt="${prod.name}">
    <p>${prod.description}</p>
    <p>Price: $${prod.price.toFixed(2)}</p>
    <button onclick="closeModal()">Close</button>
  `;
  modal.style.display = 'flex';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

// Initial render
fetchProducts();
renderCart();
</script>

</body>
</html>
