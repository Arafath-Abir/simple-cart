const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const emptyCart = document.getElementById("empty-cart");
const sortSelect = document.getElementById("sort-select");

// Render Products
function renderProducts(category='all') {
    let filtered = products;
    if(category==='sale') filtered = products.filter(p=>p.sale);
    else if(category!=='all') filtered = products.filter(p=>p.category===category);

    // Sorting
    const sort = sortSelect.value;
    if(sort==='low') filtered.sort((a,b)=>a.price-b.price);
    else if(sort==='high') filtered.sort((a,b)=>b.price-a.price);
    else if(sort==='new') filtered.sort((a,b)=>b.id-a.id);

    productList.innerHTML = "";
    filtered.forEach(product=>{
        const div = document.createElement("div");
        div.className="product-card bg-white shadow rounded-lg p-4 flex flex-col";

        div.innerHTML=`
            <div class="relative">
                <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover rounded mb-3 border"/>
                ${product.sale?`<span class="sale-badge absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">SALE</span>`:''}
            </div>
            <div class="flex justify-between items-start">
                <div class="flex-grow">
                    <h3 class="text-lg font-semibold">${product.name}</h3>
                    <p class="text-sm text-gray-600 mt-1">${product.description}</p>
                </div>
                <div class="flex items-center ml-2 bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                    <i class="fas fa-star mr-1"></i> ${product.rating}
                </div>
            </div>
            <div class="mt-3 flex justify-between items-center">
                <p class="font-bold text-lg">$${product.price.toFixed(2)}</p>
                <button class="add-to-cart-btn bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">Add to Cart</button>
            </div>
        `;

        div.querySelector(".add-to-cart-btn").addEventListener("click",()=>{
            if(addToCart(product.id)) showNotification(`✅ Added ${product.name} to cart`);
        });

        productList.appendChild(div);
    });
}

// Update Cart UI
function updateCart() {
    saveCart();
    emptyCart.style.display=cart.length>0?"none":"block";
    cartItems.innerHTML="";
    if(cart.length===0) { cartItems.appendChild(emptyCart); }
    else cart.forEach(item=>{
        const li = document.createElement("li");
        li.className="cart-item bg-gray-50 p-3 rounded-lg flex justify-between items-center";
        li.innerHTML=`
            <div class="flex items-center">
                <img src="${item.image}" alt="${item.name}" class="w-12 h-12 object-cover rounded mr-3 border">
                <div>
                    <p class="font-medium">${item.name}</p>
                    <p class="text-sm text-gray-600">$${item.price.toFixed(2)} × ${item.quantity}</p>
                </div>
            </div>
            <div class="flex items-center gap-3">
                <span class="font-bold">$${(item.price*item.quantity).toFixed(2)}</span>
                <button class="remove-btn text-red-500 hover:text-red-700"><i class="fas fa-trash"></i></button>
            </div>
        `;
        li.querySelector(".remove-btn").addEventListener("click",()=>{ removeFromCart(item.id); showNotification(`❌ Removed ${item.name} from cart`); });
        cartItems.appendChild(li);
    });

    document.getElementById("cart-subtotal").textContent=`$${getCartSubtotal().toFixed(2)}`;
    document.getElementById("discount").textContent=`-$${getDiscount().toFixed(2)}`;
    document.getElementById("cart-total").textContent=`$${getCartTotal().toFixed(2)}`;
    updateCartCount();
}

// Notifications
function showNotification(message) {
    const existing=document.querySelector('.notification');
    if(existing) existing.remove();
    const notification=document.createElement('div');
    notification.className='notification fixed top-4 right-4 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg z-50';
    notification.textContent=message;
    document.body.appendChild(notification);
    setTimeout(()=>{notification.remove();},3000);
}

// Buttons
document.getElementById("clear-cart").addEventListener("click", clearCart);
document.getElementById("checkout").addEvent




