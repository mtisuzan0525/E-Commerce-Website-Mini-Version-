import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';

// Helper for React.createElement
const e = React.createElement;

// Sample product data
const sampleProducts = [
  { id: 1, name: 'Product A', category: 'Electronics', price: 49.99, description: 'High-quality gadget', image: 'https://via.placeholder.com/150' },
  { id: 2, name: 'Product B', category: 'Clothing', price: 29.99, description: 'Comfortable clothing', image: 'https://via.placeholder.com/150' },
  { id: 3, name: 'Product C', category: 'Electronics', price: 99.99, description: 'Another gadget', image: 'https://via.placeholder.com/150' },
  { id: 4, name: 'Product D', category: 'Books', price: 19.99, description: 'Interesting book', image: 'https://via.placeholder.com/150' },
];

// Details Modal Component
function DetailsModal({ product, onClose }) {
  return e('div', { className: 'modal' },
    e('div', { className: 'modal-content' },
      e('h2', null, product.name),
      e('img', { src: product.image, alt: product.name }),
      e('p', null, product.description),
      e('p', null, 'Price: $' + product.price.toFixed(2)),
      e('button', { onClick: onClose }, 'Close')
    )
  );
}

function App() {
  const [products, setProducts] = useState(sampleProducts);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState(null);

  const categories = Array.from(new Set(sampleProducts.map(p => p.category)));

  const fetchProducts = () => {
    let filtered = sampleProducts;
    if (query) filtered = filtered.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
    if (category) filtered = filtered.filter(p => p.category === category);
    setProducts(filtered);
  };

  const addToCart = (id) => {
    const prod = sampleProducts.find(p => p.id === id);
    setCart(prev => {
      const exists = prev.find(item => item.product.id === id);
      if (exists) {
        return prev.map(item => item.product.id === id ? { ...item, quantity: item.quantity + 1 } : item);
      } else {
        return [...prev, { product: prod, quantity: 1 }];
      }
    });
  };

  const updateQty = (id, qty) => {
    setCart(prev => prev.map(item => item.product.id === id ? { ...item, quantity: qty } : item));
  };

  const clearCart = () => setCart([]);

  const checkout = () => {
    if (cart.length === 0) return alert('Cart is empty');
    const order = {
      id: Math.floor(Math.random() * 10000),
      total: cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    };
    alert(`Order placed! Order ID: ${order.id}\nTotal: $${order.total.toFixed(2)}`);
    clearCart();
  };

  return e('div', { className: 'container' },
    // Header
    e('header', { className: 'header' },
      e('h1', null, 'Mini E-Commerce'),
      e('div', { className: 'search' },
        e('input', { placeholder: 'Search products...', value: query, onChange: ev => setQuery(ev.target.value) }),
        e('button', { onClick: fetchProducts }, 'Search')
      )
    ),

    // Main Content
    e('main', { className: 'main' },
      // Sidebar
      e('aside', { className: 'filters' },
        e('h3', null, 'Filter'),
        e('div', null,
          e('label', null, 'Category:'),
          e('select', { value: category, onChange: ev => { setCategory(ev.target.value); setTimeout(fetchProducts, 0); } },
            e('option', { value: '' }, 'All'),
            categories.map(cat => e('option', { key: cat, value: cat }, cat))
          )
        ),
        e('div', null,
          e('h3', null, 'Cart'),
          cart.length === 0 ? e('p', null, 'Cart is empty') :
            e('div', { className: 'cart' },
              cart.map(item =>
                e('div', { key: item.product.id, className: 'cart-item' },
                  e('div', null, item.product.name),
                  e('div', null, '$' + item.product.price.toFixed(2)),
                  e('div', null, 'Qty: ', e('input', { type: 'number', value: item.quantity, min: 1, style: { width: '50px' }, onChange: ev => updateQty(item.product.id, Number(ev.target.value)) }))
                )
              ),
              e('div', { className: 'cart-actions' },
                e('button', { onClick: clearCart }, 'Clear'),
                e('button', { onClick: checkout }, 'Checkout')
              )
            )
        )
      ),

      // Products Section
      e('section', { className: 'products' },
        products.length === 0 ? e('p', null, 'No products found') :
          products.map(p =>
            e('div', { key: p.id, className: 'card' },
              e('img', { src: p.image, alt: p.name }),
              e('h4', null, p.name),
              e('p', null, '$' + p.price.toFixed(2)),
              e('p', { className: 'desc' }, p.description),
              e('div', { className: 'card-actions' },
                e('button', { onClick: () => setSelected(p) }, 'Details'),
                e('button', { onClick: () => addToCart(p.id) }, 'Add to cart')
              )
            )
          )
      )
    ),

    // Modal
    selected && e(DetailsModal, { product: selected, onClose: () => setSelected(null) })
  );
}

// Render
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(e(App));
