
const products = [
    {
        id: 1,
        name: "Nike Air Max 2024",
        price: 120,
        img: "img/shop/1.jpg"
    },
    {
        id: 2,
        name: "Adidas UltraBoost",
        price: 140,
        img: "img/shop/2.jpg"
    },
    {
        id: 3,
        name: "Puma RS-X",
        price: 110,
        img: "img/shop/3.jpg"
    },
    {
        id: 4,
        name: "Jordan Retro 4",
        price: 250,
        img: "img/shop/4.jpg"
    }
];



let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

document.getElementById("cart-count").innerText = cart.length;
document.getElementById("wishlist-count").innerText = wishlist.length;

const container = document.getElementById("product-container");



function loadProducts() {
    container.innerHTML = "";

    products.forEach((prod, index) => {
        const isInWish = wishlist.some(item => item.id === prod.id);

        container.innerHTML += `
            <div class="col-lg-3 col-md-4 col-12">
                <div class="product-card">

                    <img src="${prod.img}" alt="product">

                    <i class="${isInWish ? "fa-solid" : "fa-regular"} fa-heart wishlist-heart"
                       onclick="toggleWishlist(${prod.id})"></i>

                    <h4>${prod.name}</h4>
                    <p>$${prod.price}</p>

                    <button class="add-btn" onclick="addToCart(${prod.id})">
                        Add to Basket
                    </button>
                </div>
            </div>
        `;
    });
}

loadProducts();



function addToCart(id) {
    const item = products.find(p => p.id === id);

    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));

    document.getElementById("cart-count").innerText = cart.length;
}



function toggleWishlist(id) {
    const product = products.find(p => p.id === id);

    const existing = wishlist.findIndex(item => item.id === id);

    if (existing === -1) {
        wishlist.push(product);
    } else {
        wishlist.splice(existing, 1);
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    document.getElementById("wishlist-count").innerText = wishlist.length;

    loadProducts(); 
}



document.getElementById("basket-icon").addEventListener("click", () => {
    window.location.href = "basket.html";
});

document.getElementById("wishlist-icon").addEventListener("click", () => {
    window.location.href = "wishlist.html";
});
