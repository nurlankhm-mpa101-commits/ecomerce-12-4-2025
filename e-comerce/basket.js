let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.getElementById("cart-count").innerText = cart.length;

const basketItems = document.getElementById("basket-items");
const basketTotal = document.getElementById("basket-total");

// Render Basket
function loadBasket() {

    basketItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        basketItems.innerHTML += `
            <div class="basket-item d-flex align-items-center mb-3 p-2 border rounded">
                <img src="${item.img}" style="width:80px; height:80px; object-fit:cover; border-radius:5px;">

                <div class="ml-3">
                    <h5>${item.name}</h5>
                    <p>$${item.price}</p>
                </div>

                <button class="btn btn-danger ml-auto"
                        onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    basketTotal.innerText = total.toFixed(2);
}

loadBasket();

// Remove item
function removeItem(i) {
    cart.splice(i, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    document.getElementById("cart-count").innerText = cart.length;
    loadBasket();
}

// basket icon click
document.getElementById("basket-icon").addEventListener("click", ()=> {
    window.location.href = "basket.html";
});
