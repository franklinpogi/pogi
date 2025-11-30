let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cart-count"); 
const cartCountText = document.getElementById("cart-count-text"); 

const notify = document.createElement("div");
notify.id = "notify";
notify.className = "notify hidden";
notify.innerHTML = `
    <i class="fas fa-check-circle"></i>
    <span id="notify-text">Added!</span>
`;
document.body.appendChild(notify);

function showNotification(message) {
    const notifyText = document.getElementById("notify-text");
    notifyText.textContent = message;
    notify.classList.remove("hidden");

    setTimeout(() => notify.classList.add("show"), 10);

    setTimeout(() => {
        notify.classList.remove("show");
        setTimeout(() => notify.classList.add("hidden"), 300);
    }, 2000);
}

function setupCartButtons() {
    document.querySelectorAll(".book-card").forEach((card) => {
        const buyBtn = card.querySelector(".buy-btn");
        const addBtn = card.querySelector(".add-cart");

        if (buyBtn) {
            buyBtn.addEventListener("click", () => {
                addToCart(card, false); 
                window.location.href = "cart.html";
            });
        }

        if (addBtn) {
            addBtn.addEventListener("click", () => addToCart(card, true)); 
        }
    });
}

function addToCart(card, notifyUser = true) {
    const bookName = card.querySelector("h4").textContent;
    const price = parseFloat(card.querySelector("p").textContent.replace("₱",""));
    const img = card.querySelector("img").src;

    const existingItem = cartItems.find(item => item.name === bookName);
    if(existingItem){
        existingItem.qty += 1;
    } else {
        cartItems.push({
            name: bookName,
            price: price,
            qty: 1,
            img: img,
        });
    }

    localStorage.setItem("cart", JSON.stringify(cartItems));
    updateCartCount();
    if(notifyUser) showNotification(`${bookName} added to cart!`);
}
function updateCartCount() {
    if (cartCount) cartCount.textContent = cartItems.length;
    if (cartCountText) cartCountText.textContent = `Your Cart: ${cartItems.length}`;
}
updateCartCount();

if (document.getElementById("cart-items")) {
    const container = document.getElementById("cart-items");
    const totalEl = document.getElementById("cart-total");

    function renderCart() {
        container.innerHTML = "";
        let total = 0;

        cartItems.forEach((item, i) => {
            const div = document.createElement("div");
            div.className = "cart-item";

            div.innerHTML = `
                <img src="${item.img}" class="cart-item-img">
                <div class="cart-item-info">
                    <p>${item.name}</p>
                    <p>₱${item.price} x <span class="item-qty">${item.qty}</span></p>
                    <div class="qty-controls">
                        <button class="decrease-btn">-</button>
                        <button class="increase-btn">+</button>
                    </div>
                </div>
                <button class="remove-btn">Remove</button>
            `;

            container.appendChild(div);
            total += item.price * item.qty;

            div.querySelector(".remove-btn").addEventListener("click", () => {
                cartItems.splice(i, 1);
                localStorage.setItem("cart", JSON.stringify(cartItems));
                updateCartCount();
                renderCart();
            });

            div.querySelector(".increase-btn").addEventListener("click", () => {
                cartItems[i].qty += 1;
                localStorage.setItem("cart", JSON.stringify(cartItems));
                updateCartCount();
                renderCart();
            });

            div.querySelector(".decrease-btn").addEventListener("click", () => {
                if(cartItems[i].qty > 1){
                    cartItems[i].qty -= 1;
                    localStorage.setItem("cart", JSON.stringify(cartItems));
                    updateCartCount();
                    renderCart();
                }
            });
        });

        totalEl.textContent = `₱${total.toFixed(2)}`;
    }

    renderCart();
}

const checkoutPopup = document.getElementById("checkout-popup");
const popupClose = document.getElementById("popup-close");

if (popupClose) {
    popupClose.addEventListener("click", () => {
        checkoutPopup.classList.remove("show");
        setTimeout(() => checkoutPopup.classList.add("hidden"), 300);

        cartItems = [];
        localStorage.setItem("cart", JSON.stringify(cartItems));
        updateCartCount();

        window.location.href = "index.html";
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const checkoutButton = document.getElementById("checkout-btn") || document.querySelector(".checkout-btn");
    const checkoutPopup = document.getElementById("checkout-popup");
    const popupClose = document.getElementById("popup-close");

    if (!checkoutButton || !checkoutPopup || !popupClose) return;

    checkoutButton.addEventListener("click", () => {
        if (cartItems.length === 0) {
            showNotification("Your cart is empty!");
            return;
        }

        checkoutPopup.classList.remove("hidden");
        setTimeout(() => checkoutPopup.classList.add("show"), 10);
    });

    popupClose.addEventListener("click", () => {
        checkoutPopup.classList.remove("show");
        setTimeout(() => checkoutPopup.classList.add("hidden"), 300);

        cartItems = [];
        localStorage.setItem("cart", JSON.stringify(cartItems));
        updateCartCount();
        renderCart();

        window.location.href = "index.html";
    });
});

document.querySelectorAll(".genre-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        const genre = btn.dataset.genre;

        document.querySelectorAll(".book-card").forEach((card) => {
            const g = card.dataset.genre;
            card.style.display = genre === "all" || g === genre ? "block" : "none";
        });
    });
});

if (document.getElementById("search-btn")) {
    document.getElementById("search-btn").addEventListener("click", () => {
        const query = document.getElementById("search-input").value.toLowerCase();

        document.querySelectorAll(".book-card").forEach((card) => {
            const title = card.querySelector("h4").textContent.toLowerCase();
            card.style.display = title.includes(query) ? "block" : "none";
        });
    });
}

window.addEventListener("load", () => {
    const loader = document.getElementById("loading-screen");
    if(loader){
        loader.style.opacity = "0";
        setTimeout(() => loader.style.display = "none", 500);
    }
});

const themeToggle = document.getElementById("theme-toggle");

if(localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

if(themeToggle){
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
    });
}

const booksData = [
    {name:"Horry Potter", genre:"drama", img:"book2.jpg"},
    {name:"George Orwell 1984", genre:"romance", img:"book3.jpg"},
    {name:"Harper Lee", genre:"fiction", img:"book5.jpg"},
    {name:"Lost Boy", genre:"drama", img:"book6.jpg"},
    {name:"Alice in Borderline", genre:"romance", img:"book7.jpg"},
    {name:"From the Thicket", genre:"fiction", img:"book8.jpg"},
    {name:"A Tail of Two Cities", genre:"drama", img:"book9.jpg"},
    {name:"Utopia", genre:"romance", img:"book10.jpg"},
];

function getRandomPrice() { return Math.floor(Math.random() * 200) + 50; }
function getRandomRating() { return Math.floor(Math.random() * 5) + 1; }

function generateCards(containerSelector, horizontal = false){
    const container = document.querySelector(containerSelector);
    if(!container) return;

    container.innerHTML = '';
    container.style.display = horizontal ? "flex" : "grid";
    container.style.gridTemplateColumns = horizontal ? "" : "repeat(2,1fr)";
    container.style.gap = "15px";

    booksData.forEach(book => {
        let stars = '';
        for(let i=0;i<5;i++){
            stars += i < getRandomRating() ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>';
        }

        const div = document.createElement('div');
        div.className = 'book-card';
        div.dataset.genre = book.genre;
        div.innerHTML = `
            <img src="${book.img}" alt="${book.name}">
            <h4>${book.name}</h4>
            <div class="rating">${stars}</div>
            <p>₱${getRandomPrice()}</p>
            <button class="buy-btn">Buy Now</button>
            <button class="add-cart"><i class="fas fa-cart-plus"></i> Add to Cart</button>
        `;

        container.appendChild(div);
    });

    setupCartButtons();
}

function generatePopularBooks() {
    const container = document.getElementById('popular-books');
    if (!container) return;

    container.innerHTML = '';
    
    const popularBooks = booksData.slice(0, 4);

    popularBooks.forEach(book => {
        let stars = '';
        for (let i = 0; i < 5; i++) {
            stars += i < getRandomRating() ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>';
        }

        const div = document.createElement('div');
        div.className = 'book-card';
        div.dataset.genre = book.genre;
        div.innerHTML = `
            <img src="${book.img}" alt="${book.name}">
            <h4>${book.name}</h4>
            <div class="rating">${stars}</div>
            <p>₱${getRandomPrice()}</p>
            <button class="buy-btn">Buy Now</button>
            <button class="add-cart"><i class="fas fa-cart-plus"></i> Add to Cart</button>
        `;
        container.appendChild(div);
    });

    setupCartButtons();
}

generatePopularBooks();
generateCards('.scrollable-cards', true);
generateCards('.cards', false);