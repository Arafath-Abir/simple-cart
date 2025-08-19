const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const toast = document.getElementById("toast");
const clearCartBtn = document.getElementById("clear-cart");
const checkoutBtn = document.getElementById("checkout");

const checkoutModal = document.getElementById("checkout-modal");
const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");
const closeCheckoutBtn = document.getElementById("close-checkout");
const confirmPurchaseBtn = document.getElementById("confirm-purchase");

// Render products
function renderProducts() {
    productList.innerHTML = "";
    products.forEach(product => {
        const div = document.createElement("div");
        div.className = "bg-white p-4 rounded-lg shadow hover:shadow-xl transition duration-300";
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="w-full h-40 object-cover rounded mb-2">
            <h3 class="font-semibold text-lg">${product.name}</h3>
            <p class="text-gray-500 text-sm mb-2">${product.description}</p>
            <div class="flex justify-between items-center">
                <span class="font-bold text-green-600">$${product.price}</span>
                <button onclick="addToCart(${product.id})"
                    class="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition">Add</button>
            </div>
        `;
        productList.appendChild(div);
    });
}

// Update cart UI
function updateCartUI() {
    cartItems.innerHTML = "";
    cart.forEach(item => {
        const li = document.createElement("li");
        li.className = "flex justify-between items-center p-2 border-b";
        li.innerHTML = `
            <img src="${item.image}" class="w-10 h-10 rounded mr-2">
            <span class="flex-1">${item.name}</span>
            <div class="flex items-center gap-2">
                <button onclick="changeQuantity(${item.id}, -1)" class="text-gray-500 hover:text-gray-700">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)" class="text-gray-500 hover:text-gray-700">+</button>
            </div>
            <span class="font-bold">$${(item.price * item.quantity).toFixed(2)}</span>
            <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 ml-2">✖</button>
        `;
        cartItems.appendChild(li);
    });

    cartTotal.textContent = `$${getCartTotal()}`;
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Toast notification
function showToast(message) {
    toast.textContent = message;
    toast.classList.remove("hidden");
    toast.classList.add("opacity-100");
    setTimeout(() => {
        toast.classList.add("hidden");
    }, 2000);
}

// Checkout modal
checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("Cart is empty! Add items first.");
        console.warn("Checkout attempted with empty cart");
        return;
    }

    checkoutItems.innerHTML = "";
    cart.forEach(item => {
        if (!item || !item.name || !item.price) {
            console.error("Invalid item detected in cart:", item);
            return;
        }
        const li = document.createElement("li");
        li.className = "flex justify-between";
        li.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        `;
        checkoutItems.appendChild(li);
    });

    checkoutTotal.textContent = `$${getCartTotal()}`;
    checkoutModal.classList.remove("hidden");
});

// Close modal
closeCheckoutBtn.addEventListener("click", () => {
    checkoutModal.classList.add("hidden");
});

// Confirm purchase
confirmPurchaseBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("Cart is empty! Cannot confirm purchase.");
        console.warn("Confirm purchase attempted with empty cart");
        return;
    }

    showToast("Purchase successful!");
    cart = [];
    updateCartUI();
    checkoutModal.classList.add("hidden");
});

// Event listeners
clearCartBtn.addEventListener("click", clearCart);

// Initial render
renderProducts();
updateCartUI();






