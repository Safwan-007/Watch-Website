// Cart elements
const cartItems = document.getElementById('cart-items');
const cartCount = document.querySelector('.cart-count');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartShipping = document.getElementById('cart-shipping');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const emptyCartMessage = document.getElementById('empty-cart-message');
const cartSidebar = document.getElementById('cart-sidebar');
const overlay = document.getElementById('overlay');
const cartIcon = document.getElementById('cart-icon');
const closeCart = document.getElementById('close-cart');

let cart = [];
const shippingCost = 200;

// 🔹 Attach to every product on page
document.querySelectorAll('.product-container').forEach(container => {
    const addBtn = container.querySelector('.btn-add-to-cart');
    const title = container.querySelector('.product-title').textContent.trim();
    const priceText = container.querySelector('.product-price').textContent.replace(/[^\d]/g, "");
    const price = parseInt(priceText) || 0;

    const qtyInput = container.querySelector('.quantity-input');
    const decBtn = container.querySelector('#decrease');
    const incBtn = container.querySelector('#increase');

    // quantity increase/decrease
    if (decBtn) {
        decBtn.addEventListener('click', () => {
            if (qtyInput.value > 1) qtyInput.value--;
        });
    }
    if (incBtn) {
        incBtn.addEventListener('click', () => {
            if (qtyInput.value < 10) qtyInput.value++;
        });
    }

    // add-to-cart button
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            const quantity = parseInt(qtyInput.value);
            addToCart({ name: title, price: price }, quantity);

            addBtn.innerHTML = '<i class="fas fa-check"></i> Added!';
            setTimeout(() => {
                addBtn.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
            }, 1200);
        });
    }
});

// 🔹 Add product to cart
function addToCart(product, quantity) {
    const existing = cart.findIndex(item => item.name === product.name);
    if (existing !== -1) {
        cart[existing].quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    updateCartCount();
    updateCartDisplay();
    cartSidebar.classList.add('open');
    overlay.classList.add('active');
}

// 🔹 Update cart icon count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// 🔹 Show cart items
function updateCartDisplay() {
    cartItems.innerHTML = '';
    if (cart.length === 0) {
        cartItems.appendChild(emptyCartMessage.cloneNode(true));
        checkoutBtn.disabled = true;
    } else {
        checkoutBtn.disabled = false;
        cart.forEach((item, i) => {
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <h3>${item.name}</h3>
                <p>₨ ${item.price.toLocaleString()} x ${item.quantity} = ₨ ${(item.price * item.quantity).toLocaleString()}</p>
                <div>
                    <button class="decrease-item" data-i="${i}">-</button>
                    <button class="increase-item" data-i="${i}">+</button>
                    <button class="remove-item" data-i="${i}"><i class="fas fa-trash"></i></button>
                </div>
            `;
            cartItems.appendChild(div);
        });
    }
    bindCartControls();
    updateSummary();
}

// 🔹 Bind cart controls
function bindCartControls() {
    document.querySelectorAll('.decrease-item').forEach(btn => {
        btn.addEventListener('click', e => {
            const i = e.target.dataset.i;
            if (cart[i].quantity > 1) cart[i].quantity--;
            updateCartDisplay();
        });
    });
    document.querySelectorAll('.increase-item').forEach(btn => {
        btn.addEventListener('click', e => {
            const i = e.target.dataset.i;
            if (cart[i].quantity < 10) cart[i].quantity++;
            updateCartDisplay();
        });
    });
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', e => {
            const i = e.target.dataset.i;
            cart.splice(i, 1);
            updateCartDisplay();
            updateCartCount();
        });
    });
}

// 🔹 Update totals
function updateSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal + (cart.length > 0 ? shippingCost : 0);
    cartSubtotal.textContent = `₨ ${subtotal.toLocaleString()}`;
    cartShipping.textContent = cart.length > 0 ? `₨ ${shippingCost}` : '₨ 0';
    cartTotal.textContent = `₨ ${total.toLocaleString()}`;
}

// 🔹 Sidebar open/close
cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('open');
    overlay.classList.add('active');
});
closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    overlay.classList.remove('active');
});
overlay.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    overlay.classList.remove('active');
});

// init
updateCartDisplay();
