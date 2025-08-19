let cart = [];

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) {
        showToast("Error: Product not found!");
        console.error(`Product with id ${productId} not found`);
        return;
    }

    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    showToast(`${product.name} added to cart!`);
}

// Remove from cart
function removeFromCart(productId) {
    const cartItem = cart.find(item => item.id === productId);
    if (!cartItem) {
        showToast("Error: Item not in cart!");
        console.error(`Cannot remove. Product with id ${productId} not in cart`);
        return;
    }
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Change quantity
function changeQuantity(productId, delta) {
    const cartItem = cart.find(item => item.id === productId);
    if (!cartItem) {
        showToast("Error: Item not in cart!");
        console.error(`Cannot change quantity. Product with id ${productId} not in cart`);
        return;
    }

    cartItem.quantity += delta;
    if (cartItem.quantity <= 0) {
        cartItem.quantity = 0;
        removeFromCart(productId);
        showToast(`${cartItem.name} removed from cart!`);
        return;
    }

    updateCartUI();
}

// Clear cart
function clearCart() {
    if (cart.length === 0) {
        showToast("Cart is already empty!");
        return;
    }
    cart = [];
    updateCartUI();
}

// Calculate total
function getCartTotal() {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
}







 
