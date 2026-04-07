// ------------------ PRODUCTS DATA ------------------
const products = [
  { id: 1, name: "Shoes", price: 999, image: "https://rukmini1.flixcart.com/image/1500/1500/xif0q/shoe/d/t/r/-original-imahgcs8fdkwhrgs.jpeg?q=70" },
  { id: 2, name: "Shirt", price: 499, image: "https://www.beyours.in/cdn/shop/files/ink-blue-flatlay_112d96ee-9d83-441f-a5d8-bdf7896ffa69.jpg?v=1766647527" },
  { id: 3, name: "Watch", price: 1999, image: "https://m.media-amazon.com/images/I/81vfGKbHxcL._SL1500_.jpg" },
  { id: 4, name: "Bag", price: 1499, image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/091172/01/mod01/fnd/EEA/fmt/png/PUMA-Phase-Packable-Tote-Bag" },
  { id: 5, name: "Sunglasses", price: 799, image: "https://media.oakley.com/cms/caas/v1/media/2285064/data/97ad8dc0b4944b32956ebebbcffba53d/portrait_ratio375x600/750/ww-meta-new-colors-cover-fhr-m.jpg" },
  { id: 6, name: "Headphones", price: 2999, image: "https://www.jabra.com/-/media/Images/Category-Pages/Evolve-Series/Intros/Evolve3-Intro.png?h=800&iar=0&w=800&hash=261DCD4D3BA6E124121B84605B89B1BC" },
  { id: 7, name: "Laptop", price: 49999, image: "https://cdn.thewirecutter.com/wp-content/media/2024/07/laptopstopicpage-2048px-3685-3x2-1.jpg?auto=webp&quality=75&crop=1:1,smart&width=1024" },
  { id: 8, name: "Smartphone", price: 45000, image: "https://mc.bajajfinserv.in/media/catalog/product/g/a/galaxys24marblegrey_add4.jpeg" },
  { id: 9, name: "Tablet", price: 14999, image: "https://5.imimg.com/data5/SELLER/Default/2023/8/333148412/MD/WM/ZK/193960296/apple-i-pad-pro-12-9-inch-tablet-500x500.jpg" },
  { id: 10, name: "Camera", price: 29999, image: "https://img.freepik.com/premium-psd/professional-dslr-camera-with-lens_633842-43874.jpg?semt=ais_hybrid&w=740&q=80" },
  { id: 11, name: "Gaming Console", price: 39999, image: "https://www.stuff.tv/wp-content/uploads/sites/2/2024/08/Best-Gaming-Console-Playstation-5.jpg?w=1024" },
  { id: 12, name: "Fitness Tracker", price: 4999, image: "https://img.freepik.com/free-vector/realistic-design-fitness-trackers_23-2148509775.jpg" },
];

// ------------------ CART INITIALIZATION ------------------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ------------------ UPDATE CART COUNT ------------------
function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  cartCount.textContent = cart.length;

  cartCount.classList.add("animate");
  setTimeout(() => cartCount.classList.remove("animate"), 400);
}


// ------------------ SHOW MESSAGE ------------------
function showMessage(text, card = null) {
    if(card) {
        let msg = card.querySelector(".card-message");
        if(!msg){
            msg = document.createElement("div");
            msg.classList.add("card-message");
            card.appendChild(msg);
        }
        msg.textContent = text;
        msg.style.opacity = "1";
        setTimeout(()=>{ msg.style.opacity = "0"; }, 1500);
    } else {
        const message = document.getElementById("message");
        if(message){
            message.textContent = text;
            message.style.display = "block";
            setTimeout(()=>{ message.style.display = "none"; }, 2000);
        }
    }
}

// ------------------ DISPLAY PRODUCTS ------------------
const productsContainer = document.getElementById("products");

function displayProducts() {
    productsContainer.innerHTML = "";
    products.forEach((product) => {
        const div = document.createElement("div");
        div.classList.add("product");
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button>Add to Cart</button>
        `;
        div.querySelector("button").addEventListener("click", () => addToCart(product.id, div));
        productsContainer.appendChild(div);
    });
}

// ------------------ ADD TO CART ------------------
function addToCart(id, cardElement) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if(!existing) cart.push({ ...product, quantity: 1 });
    else existing.quantity += 1;

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();

    showMessage("Added to cart ✅", cardElement);
    displayCartItems();
}

// ------------------ DISPLAY CART ITEMS ------------------
function displayCartItems() {
    const cartContainer = document.getElementById("cart-dropdown");
    if(!cartContainer) return;

    cartContainer.innerHTML = "";
    let totalPrice = 0;

    if(cart.length === 0){
        cartContainer.innerHTML = "<p>Cart is empty 🛒</p>";
        return;
    }

    cart.forEach(item => {
        totalPrice += item.price * item.quantity;
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
            <p>${item.name} x ${item.quantity} - ₹${item.price * item.quantity}</p>
            <button class="remove-btn">Remove</button>
        `;
        div.querySelector(".remove-btn").addEventListener("click", ()=> removeFromCart(item.id));
        cartContainer.appendChild(div);
    });

    const totalDiv = document.createElement("div");
    totalDiv.classList.add("cart-total");
    totalDiv.innerHTML = `<b>Total: ₹${totalPrice}</b>`;
    cartContainer.appendChild(totalDiv);
}

// ------------------ REMOVE FROM CART ------------------
function removeFromCart(id){
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    displayCartItems();
    showMessage("Removed from cart ❌");
}

// ------------------ TOGGLE CART DROPDOWN ------------------
const cartIcon = document.getElementById("cart-icon");
if(cartIcon){
    cartIcon.addEventListener("click", (e)=>{
        e.stopPropagation();
        const dropdown = document.getElementById("cart-dropdown");
        dropdown.classList.toggle("show");
    });
    document.addEventListener("click", ()=>{
        const dropdown = document.getElementById("cart-dropdown");
        dropdown.classList.remove("show");
    });
}

// ------------------ INITIALIZE ------------------
displayProducts();
updateCartCount();
displayCartItems();