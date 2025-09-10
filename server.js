const express = require('express');
return { product: p, quantity: item.quantity };
});
res.json(detailed);
});


// Add to cart
app.post('/api/cart', (req, res) => {
const { productId, quantity } = req.body;
const pid = Number(productId);
const qty = Number(quantity) || 1;
const prod = products.find(p => p.id === pid);
if (!prod) return res.status(400).json({ error: 'Invalid productId' });


const existing = cart.find(c => c.productId === pid);
if (existing) existing.quantity += qty;
else cart.push({ productId: pid, quantity: qty });


res.json({ success: true, cart });
});


// Update cart item quantity
app.put('/api/cart', (req, res) => {
const { productId, quantity } = req.body;
const pid = Number(productId);
const qty = Number(quantity);
const idx = cart.findIndex(c => c.productId === pid);
if (idx === -1) return res.status(400).json({ error: 'Item not in cart' });
if (qty <= 0) cart.splice(idx, 1);
else cart[idx].quantity = qty;
res.json({ success: true, cart });
});


// Clear cart
app.delete('/api/cart', (req, res) => {
cart = [];
res.json({ success: true });
});


// Mock checkout
app.post('/api/checkout', (req, res) => {
// In real app you'd process payment, create order, persist to DB
const order = {
id: Date.now(),
items: cart.map(c => ({ productId: c.productId, quantity: c.quantity })),
total: cart.reduce((s, c) => {
const p = products.find(x => x.id === c.productId);
return s + (p ? p.price * c.quantity : 0);
}, 0)
};
// clear cart
cart = [];
res.json({ success: true, order });
});


// Fallback to index.html for SPA routes
app.get('*', (req, res) => {
res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));