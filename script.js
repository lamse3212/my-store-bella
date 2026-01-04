// NEW Product Data - Ensure these IDs match your HTML buttons!
const products = {
    'L001': { name: 'hp 1040g5', price: 27000 },
    'L002': { name: 'lenovo thinkpad 11e', price: 15000 },
    'L003': { name: 'hp ryzen 5', price: 29000 },
    'L004': { name: 'yoga x1 carbon', price: 45000 },
    'L005': { name: 'yoga T490s', price: 27000 },
    'L006': { name: 'yoga370', price: 26000 },
    'L007': { name: 'yoga x380', price: 30000 },
    'L008': { name: 'hp Zbook 14 G7', price: 85000 }
};

document.addEventListener('DOMContentLoaded', () => {
    
    // Function to load and display the cart count on all pages
    function updateCartCountDisplay() {
        const cart = JSON.parse(localStorage.getItem('cartItems')) || [];
        const cartCountElement = document.getElementById('cart-count');
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        
        if (cartCountElement) {
            cartCountElement.textContent = count;
        }
        return cart; // Return the cart array for use in other functions
    }
    
    updateCartCountDisplay(); // Initialize the count on page load

    // ----------------------------------------------------
    // 1. Dynamic Greeting and Date
    // ----------------------------------------------------
    const greetingDisplay = document.getElementById('greeting-display');
    
    function setGreeting() {
        const now = new Date();
        const hour = now.getHours();
        let greeting;

        if (hour < 12) {
            greeting = "Good morning";
        } else if (hour < 18) {
            greeting = "Good afternoon";
        } else {
            greeting = "Good evening";
        }

        const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const currentDate = now.toLocaleDateString(undefined, dateOptions);

        if (greetingDisplay) {
            greetingDisplay.textContent = `${greeting}! Today is ${currentDate}.`;
        }
    }

    setGreeting();


    // ----------------------------------------------------
    // 2. Simple Shopping Cart Feature
    // ----------------------------------------------------
    
    // Function to handle adding items to the cart
    function handleAddToCart(event) {
        if (event.target.classList.contains('add-to-cart')) {
            const productId = event.target.dataset.productId;
            const cartItem = products[productId];
            
            if (!cartItem) {
                alert("Error: Product ID not found in inventory!");
                return; // Exit if product ID is invalid
            }

            let cart = JSON.parse(localStorage.getItem('cartItems')) || [];
            let existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    id: productId,
                    name: cartItem.name,
                    price: cartItem.price,
                    quantity: 1
                });
            }

            // Save updated cart to localStorage
            localStorage.setItem('cartItems', JSON.stringify(cart));
            
            updateCartCountDisplay();
            
            alert(`${cartItem.name} added to the cart!`);
        }
    }

    // Attach the event listener to the product container on the index page
    const productContainer = document.getElementById('product-container');
    if (productContainer) {
        productContainer.addEventListener('click', handleAddToCart);
    }
    
    // ----------------------------------------------------
    // 3. Cart Page Rendering Logic
    // ----------------------------------------------------
    const cartContainer = document.getElementById('cart-items-container');

    function renderCart() {
        if (!cartContainer) return; // Only run on cart.html
        
        const cart = updateCartCountDisplay(); // Get the current cart and update count
        cartContainer.innerHTML = ''; // Clear previous content
        let totalCount = 0;
        let totalPrice = 0;

        if (cart.length === 0) {
            cartContainer.innerHTML = '<p>Your cart is empty. Go to the <a href="index.html">Products page</a> to start shopping!</p>';
        } else {
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                totalPrice += itemTotal;
                totalCount += item.quantity;
                
                const itemElement = document.createElement('div');
                itemElement.classList.add('cart-item');
                
                // Format price with KSH currency and commas
                const formattedPrice = item.price.toLocaleString('en-US', { style: 'currency', currency: 'KSH', minimumFractionDigits: 0 });
                const formattedTotal = itemTotal.toLocaleString('en-US', { style: 'currency', currency: 'KSH', minimumFractionDigits: 0 });

                itemElement.innerHTML = `
                    <div class="cart-item-details">
                        <span class="item-name">${item.name}</span>
                        <p class="item-price">Price: ${formattedPrice} x ${item.quantity} = ${formattedTotal}</p>
                    </div>
                    <button class="remove-item" data-product-id="${item.id}">Remove</button>
                `;
                cartContainer.appendChild(itemElement);
            });
        }
        
        // Update the summary section
        document.getElementById('summary-item-count').textContent = totalCount;
        
        // Format Total Price
        const formattedTotalPrice = totalPrice.toLocaleString('en-US', { style: 'currency', currency: 'KSH', minimumFractionDigits: 2 });
        document.getElementById('summary-total-price').textContent = formattedTotalPrice;
    }

    function handleRemoveItem(event) {
        if (event.target.classList.contains('remove-item')) {
            const productId = event.target.dataset.productId;
            
            let cart = JSON.parse(localStorage.getItem('cartItems')) || [];
            
            // Filter out the item to remove it completely
            cart = cart.filter(item => item.id !== productId); 
            
            localStorage.setItem('cartItems', JSON.stringify(cart));
            
            // Re-render the cart page
            renderCart();
            updateCartCountDisplay();
        }
    }
    
    // Run the cart renderer if we are on the cart page
    if (cartContainer) {
        renderCart();
        cartContainer.addEventListener('click', handleRemoveItem);

        document.getElementById('checkout-button').addEventListener('click', () => {
             alert("Proceeding to checkout! (This is a demo, no actual transaction will occur.)");
        });
    }

    // ----------------------------------------------------
    // 4. Form Validation 
    // ----------------------------------------------------
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        function validateEmail(email) {
            return email.includes('@'); 
        }

        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            let isValid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            
            if (name.value.trim() === '') {
                document.getElementById('name-error').textContent = 'Name is required.';
                isValid = false;
            } else {
                document.getElementById('name-error').textContent = '';
            }

            if (!validateEmail(email.value.trim())) {
                document.getElementById('email-error').textContent = 'Email must contain "@".';
                isValid = false;
            } else {
                document.getElementById('email-error').textContent = '';
            }

            if (message.value.trim() === '') {
                document.getElementById('message-error').textContent = 'Message is required.';
                isValid = false;
            } else {
                document.getElementById('message-error').textContent = '';
            }

            if (isValid) {
                alert('Form submitted successfully! (No actual server submission)');
                contactForm.reset();
                document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
            }
        });
    }
});