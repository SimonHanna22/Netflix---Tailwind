



let ProductsInCart = localStorage.getItem("ProductsInCart");
let allProducts = document.querySelector(".products");
let badge = document.querySelector(".badge");

let cartItems = ProductsInCart ? JSON.parse(ProductsInCart) : [];

drawCartProducts(cartItems);

function drawCartProducts(products){

    allProducts.innerHTML = products.map((item) => {
        return `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center">
            <div class="card cardy-cart text-center w-100">
                <img src=${item.img}
                     class="card-img-top"
                     style="height:300px; object-fit:cover;">

                <div class="card-body">
                    <h5 class="card-title">${item.name}</h5>
                    <h6>${item.categ}</h6>
                    <p>Price : $${(Number(item.price)) * (Number(item.quantity))}</p>
<button class="plus-btn" onclick="decreaseQuantity(event, ${item.id})">-</button>
        <span style="color: #000; font-size: 13px;">${item.quantity}</span>
<button class="plus-btn" onclick="increaseQuantity(event, ${item.id})">+</button>
                    <button class="btn btn-danger mt-3"
                        onclick="removeFromCart(${item.id})">
                        Remove From Cart
                    </button>

                </div>
            </div>
        </div>
        `;
    }).join("");

    updateBadge();
    calculateTotal();
}
function calculateTotal(){
    let total = cartItems.reduce((sum, item) => {
        return sum + (Number(item.price) * Number(item.quantity));
    }, 0);

    let totalSpan = document.getElementById("cartTotal");

    if(totalSpan){
        totalSpan.innerHTML = total;
    }
}

function removeFromCart(id){

    cartItems = cartItems.filter(item => item.id !== id);

    localStorage.setItem("ProductsInCart", JSON.stringify(cartItems));

    drawCartProducts(cartItems);
}



function updateBadge(){
    let storedItems = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
    if(!badge) return;
    // مجموع كل الـ quantities
    let totalCount = storedItems.reduce((sum, item) => sum + item.quantity, 0);
    badge.style.display = totalCount ? "block" : "none";
    badge.innerHTML = totalCount;
}


if(cartItems.length === 0){
    allProducts.innerHTML = "<h3>Your Cart Is Empty</h3>";
}



function increaseQuantity(event, id){
    event.stopPropagation(); // يمنع bubbling لو الكارت فيه click listener
    cartItems = cartItems.map(item =>
        item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    localStorage.setItem("ProductsInCart", JSON.stringify(cartItems));
    drawCartProducts(cartItems);
}

function decreaseQuantity(event, id){
    event.stopPropagation();
    cartItems = cartItems
        .map(item =>
            item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0);

    localStorage.setItem("ProductsInCart", JSON.stringify(cartItems));
    drawCartProducts(cartItems);
}

/////////////////////////////////////////////////////////////////////////////

let favDiv = document.querySelector(".favourite_products");

let favouriteItems = localStorage.getItem("Favourites")
    ? JSON.parse(localStorage.getItem("Favourites"))
    : [];

drawFavourite();

function drawFavourite(){

    if(!favDiv) return;

    if(favouriteItems.length === 0){
        favDiv.innerHTML = "<h4 style='text-align:center'>No Favourite Items Yet :( </h4>";
        return;
    }

    favDiv.innerHTML = favouriteItems.map(item => {

        return `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center">
            <div class="card text-center w-75">
                <img src=${item.img}
                     class="card-img-top"
                     style="height:300px; object-fit:cover;">

                <div class="card-body">
                    <h5 class="card-title">${item.name}</h5>
                    <h6>${item.categ}</h6>

                    <i class="fa-solid fa-heart"
                       style="color:red; cursor:pointer; font-size:20px"
                       onclick="removeFavourite(${item.id})">
                    </i>

                </div>
            </div>
        </div>
        `;

    }).join("");
}

function removeFavourite(id){

    favouriteItems = favouriteItems.filter(item => item.id !== id);

    localStorage.setItem("Favourites", JSON.stringify(favouriteItems));

    drawFavourite();
}


window.addEventListener("storage", function(){

    favouriteItems = localStorage.getItem("Favourites")
        ? JSON.parse(localStorage.getItem("Favourites"))
        : [];

    drawFavourite();
});