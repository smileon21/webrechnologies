// Shopping Cart Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Cart array to store items
    let cart = [];
    
    // Product stock limits
    const stockLimits = {
        '1': 5, // Ultra Thin Laptop
        '2': 5, // Smartphone Pro
        '3': 5, // Smart Watch
        '4': 5  // Wireless Headphones
    };
    
    // Get DOM elements
    const cartIcon = document.querySelector('.cart-icon');
    const cartCount = document.querySelector('.cart-count');
    const cartElement = document.getElementById('cart');
    const cartItemsElement = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    // Show/hide cart when clicking cart icon
    cartIcon.addEventListener('click', function() {
        cartElement.classList.toggle('visible');
    });
    
    // Add event listeners to all "Add to Cart" buttons
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get product details from button attributes
            const id = this.getAttribute('data-id');
            const name = this.getAttribute('data-name');
            const price = parseFloat(this.getAttribute('data-price'));
            
            // Check if product is already in cart
            const existingItem = cart.find(item => item.id === id);
            const currentQuantity = existingItem ? existingItem.quantity : 0;
            
            // Check stock limit
            if (currentQuantity >= stockLimits[id]) {
                alert(`Sorry, "${name}" is out of stock! Maximum ${stockLimits[id]} per customer.`);
                return;
            }
            
            if (existingItem) {
                // Increase quantity if item exists
                existingItem.quantity += 1;
            } else {
                // Add new item to cart
                cart.push({
                    id: id,
                    name: name,
                    price: price,
                    quantity: 1
                });
            }
            
            // Update cart display
            updateCart();
            
            // Show cart after adding item
            cartElement.classList.add('visible');
        });
    });
    
    // Function to update cart display
    function updateCart() {
        // Update cart item count
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Clear current cart items display
        cartItemsElement.innerHTML = '';
        
        // Check if cart is empty
        if (cart.length === 0) {
            cartItemsElement.innerHTML = '<p class="empty-cart-message">Your cart is empty. Start shopping!</p>';
            cartTotalElement.textContent = 'Total: $0.00';
        } else {
            // Add each cart item to display
            cart.forEach(item => {
                const cartItemElement = document.createElement('div');
                cartItemElement.classList.add('cart-item');
                
                cartItemElement.innerHTML = `
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name} x${item.quantity}</div>
                        <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                        <div class="stock-info">Max: ${stockLimits[item.id]} per customer</div>
                    </div>
                    <button class="remove-from-cart" data-id="${item.id}">Remove</button>
                `;
                
                cartItemsElement.appendChild(cartItemElement);
            });
            
            // Add event listeners to remove buttons
            const removeButtons = document.querySelectorAll('.remove-from-cart');
            removeButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const itemId = this.getAttribute('data-id');
                    removeFromCart(itemId);
                });
            });
            
            // Update total price
            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotalElement.textContent = `Total: $${totalPrice.toFixed(2)}`;
        }
    }
    
    // Function to remove item from cart
    function removeFromCart(itemId) {
        const itemIndex = cart.findIndex(item => item.id === itemId);
        
        if (itemIndex !== -1) {
            if (cart[itemIndex].quantity > 1) {
                // Decrease quantity if more than 1
                cart[itemIndex].quantity -= 1;
            } else {
                // Remove item completely if quantity is 1
                cart.splice(itemIndex, 1);
            }
            
            // Update cart display
            updateCart();
        }
    }
    
    // Initialize cart on page load
    updateCart();
/*
    // Simple checkout functionality
function proceedToCheckout() {
    // Get cart total
    const totalElement = document.querySelector('.total-price');
    const totalAmount = parseFloat(totalElement.textContent.replace('$', ''));
    
    // Validate cart
    if (totalAmount <= 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Process checkout
    const paymentSuccess = processPayment(totalAmount);
    
    if (paymentSuccess) {
        alert(`Payment successful! Total: $${totalAmount.toFixed(2)}`);
        clearCart();
    } else {
        alert('Payment failed. Please try again.');
    }
}

function processPayment(amount) {
    // Simulate payment processing
    console.log(`Processing payment of $${amount}`);
    return true; // Always succeeds in this simple version
}

function clearCart() {
    // Clear cart logic here
    console.log('Cart cleared after successful checkout');
}

// Attach to button
document.getElementById('checkoutBtn').addEventListener('click', proceedToCheckout);*/
});