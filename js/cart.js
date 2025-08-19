let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if(!product) return false;

    const existing = cart.find(item => item.id===productId);
    if(existing) existing.quantity++;
    else cart.push({...product, quantity:1});

    updateCart();
    return true;
}

function removeFromCart(productId) {
    cart = cart.filter(item=>item.id!==productId);
    updateCart();
}

function clearCart() {
    cart = [];
    updateCart();
    showNotification("🛒 Cart cleared");
}

function getCartSubtotal() {
    return cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
}

function getDiscount() { return getCartSubtotal()*0.2; }
function getCartTotal() { return getCartSubtotal()-getDiscount()+ (cart.length>0?4.99:0); }

function updateCartCount() {
    const count = cart.reduce((sum,item)=>sum+item.quantity,0);
    document.getElementById('cart-count').textContent = count;
    document.getElementById('cart-count-display').textContent = `${count} item${count!==1?'s':''}`;
}

function saveCart() { localStorage.setItem('cart',JSON.stringify(cart)); }

    

 
