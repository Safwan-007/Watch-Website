 // Cart functionality
        let cart = [];
        let cartCount = 0;
        const cartModal = document.querySelector('.cart-modal');
        const cartItems = document.querySelector('.cart-items');
        const cartTotal = document.getElementById('cart-total-price');
        const cartCountElement = document.querySelector('.cart-count');
        const cartIcon = document.querySelector('.cart-icon');
        const closeCart = document.querySelector('.close-cart');
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');

        // Open cart modal
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            cartModal.classList.add('active');
        });

        // Close cart modal
        closeCart.addEventListener('click', () => {
            cartModal.classList.remove('active');
        });

        // Mobile menu toggle
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Add to cart functionality
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const productCard = e.target.closest('.product-card');
                const productName = productCard.querySelector('h4').textContent;
                const productPrice = parseFloat(productCard.querySelector('.product-price').textContent.replace('$', ''));
                const productImage = productCard.querySelector('img').src;
                
                // Check if product already in cart
                const existingProduct = cart.find(item => item.name === productName);
                
                if (existingProduct) {
                    existingProduct.quantity += 1;
                } else {
                    cart.push({
                        name: productName,
                        price: productPrice,
                        image: productImage,
                        quantity: 1
                    });
                }
                
                updateCart();
                cartModal.classList.add('active');
                
                // Animation for button
                e.target.textContent = 'Added!';
                setTimeout(() => {
                    e.target.textContent = 'Add to Cart';
                }, 1500);
            });
        });

        // Order now functionality
        document.querySelectorAll('.order-now').forEach(button => {
            button.addEventListener('click', (e) => {
                const productCard = e.target.closest('.product-card');
                const productName = productCard.querySelector('h4').textContent;
                const productPrice = parseFloat(productCard.querySelector('.product-price').textContent.replace('$', ''));
                const productImage = productCard.querySelector('img').src;
                
                // Clear cart and add only this product
                cart = [{
                    name: productName,
                    price: productPrice,
                    image: productImage,
                    quantity: 1
                }];
                
                updateCart();
                cartModal.classList.add('active');
                
                // Animation for button
                e.target.textContent = 'Ordering...';
                setTimeout(() => {
                    e.target.textContent = 'Order Now';
                }, 1500);
            });
        });

        // Update cart function
        function updateCart() {
            cartCount = cart.reduce((total, item) => total + item.quantity, 0);
            cartCountElement.textContent = cartCount;
            
            cartItems.innerHTML = '';
            let total = 0;
            
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const cartItem = document.createElement('div');
                cartItem.classList.add('cart-item');
                cartItem.innerHTML = `
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                    </div>
                    <button class="cart-item-remove"><i class="fas fa-times"></i></button>
                `;
                
                cartItems.appendChild(cartItem);
                
                // Remove item functionality
                cartItem.querySelector('.cart-item-remove').addEventListener('click', () => {
                    cart = cart.filter(cartItem => cartItem.name !== item.name);
                    updateCart();
                });
            });
            
            cartTotal.textContent = total.toFixed(2);
        }

        // Order now button in cart
        // document.querySelector('.order-now-btn').addEventListener('click', () => {
        //     if (cart.length > 0) {
        //         alert('Thank you for your order! Your items will be shipped soon.');
        //         cart = [];
        //         updateCart();
        //         cartModal.classList.remove('active');
        //     } else {
        //         alert('Your cart is empty. Add some products first.');
        //     }
        // });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (window.innerWidth <= 768) {
                        navLinks.classList.remove('active');
                    }
                }
            });
        });

        // Form submission
        // document.querySelector('.contact-form form').addEventListener('submit', function(e) {
        //     e.preventDefault();
        //     this.reset();
        // });
// ✅ Contact Form JS
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault(); // page reload hone se rokta hai

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if(name && email && message){
    alert("✅ Message Sent!\n\nName: " + name + "\nEmail: " + email + "\nMessage: " + message);
    this.reset(); // form clear kar dega
  } else {
    alert("⚠️ Please fill all fields.");
  }
});
  


        