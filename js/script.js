
let div_reg = document.querySelector("#div-reg")
let userinfo = document.querySelector("#user_info")
let userr = document.querySelector("#user")

if(localStorage.getItem("useremail")){
    div_reg.remove()
    userinfo.style.display = "inline"
    userr.innerHTML=localStorage.getItem("fname")
}

////////////////////////////////////////////////////////////
let allproducts = document.querySelector(".products")
let products =[
    {
        id:1,
        name:"Wave Earing",
        categ:"Earing",
        price:300,
        img:"images/e5402bafe5ba36e5bbfa2502ec0b1398.jpg",
        quantity:1
    },
    {
        id:2,
        name:"Loli",
        categ:"Necklace",
        price:500,
        img:"images/download(2).jpg",
        quantity:1
    },
    {
        id:3,
        name:"Oyster",
        categ:"Necklace",
        price:550,
        img:"images/oysternecklace.jpg",
        quantity:1

    },
    {
        id:4,
        name:"Bagy",
        categ:"Earing",
        price:250,
        img:"images/download.jpg",
        quantity:1

    },
    {
        id:5,
        name:"Elegant Flower",
        categ:"Earing",
        price:350,
        img:"images/ElegantFlower.jpg",
        quantity:1

    },
    {
        id:6,
        name:"Sun shine",
        categ:"Necklace",
        price:700,
        img:"images/photo_2026-02-25_21-07-55.jpg",
        quantity:1

    },
    {
        id:7,
        name:"White Oval",
        categ:"Earing",
        price:350,
        img:"images/white-earing.jpg",
        quantity:1

    },
    {
        id:8,
        name:"Royal",
        categ:"Necklace",
        price:350,
        img:"images/green-neck.jpg",
        quantity:1

    },
    {
        id:9,
        name:"Sea Shell",
        categ:"Necklace",
        price:850,
        img:"images/1pc.jpg",
        quantity:1

    },
    {
        id:10,
        name:"Bakey",
        categ:"Earing",
        price:150,
        img:"images/CreatorBrandArchetypePersonality.jpg",
        quantity:1

    }
]

let addedItem = localStorage.getItem("ProductsInCart") ? JSON.parse(localStorage.getItem("ProductsInCart")) : [];


addedItem = addedItem.map(item => ({ ...item, quantity: item.quantity || 1 }));

let favouriteItems = localStorage.getItem("Favourites")
    ? JSON.parse(localStorage.getItem("Favourites"))
    : [];


function drawItem(){
    let y=products.map((item) => {
        let isInCart = addedItem.some((prod) => prod.id === item.id);
        let isFav = favouriteItems.some(fav => fav.id === item.id);

        return `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center">

        <div class="card cardy-home text-center w-100">
          <img src=${item.img}
               class="card-img-top"
               style="height:300px; object-fit:cover;">

          <div class="card-body">
            <h5 class="card-title dancing-script-welcomeee">${item.name}</h5>
            <h6 class="catg">${item.categ}</h6>
    <p class="card-text">Price : $${item.price}</p>
<i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"
   style="margin-right:6px; font-size:20px; cursor:pointer; color:${isFav ? 'red' : '#000'}"
   onclick="toggleFavourite(${item.id})">
</i>
    <button 
  class="btn  ${isInCart ? 'btn-danger' : 'btn-col'}"
  onclick="toggleCart(${item.id})">
  ${isInCart ? "Remove from cart" : "Add to cart"}
</button>
  </div>
</div> </div>
        `
    }).join("")
    allproducts.innerHTML=y;
}





drawItem();
let cartProductDiv = document.querySelector(".carts_products div")
let badge = document.querySelector(".badge")


if(addedItem) {
    addedItem.map(item => {
    cartProductDiv.innerHTML += ` <p class="pp" style=" font-size: 13px; color: #000; font-weight: 600;">${item.name}</p>
<button class="plus-btn" onclick="decreaseQuantity(event, ${item.id})">-</button>
        <span style="color: #000; font-size: 13px;">${item.quantity}</span>
<button class="plus-btn" onclick="increaseQuantity(event, ${item.id})">+</button>
        <p style="color: #000; font-size: 13px;margin-top: 10px;">Price : $${(item.price * item.quantity).toFixed(2)}</p>
        <hr>
        `    })
    badge.style.display = "block";
    badge.innerHTML = addedItem.length;
}




function drawCart() {
    cartProductDiv.innerHTML = "";
    addedItem.forEach(item => {
        cartProductDiv.innerHTML += `
            <p class="pp" style="font-size:13px;color:#000;font-weight:600">${item.name}</p>
            <button class="plus-btn" onclick="decreaseQuantity(event, ${item.id})">-</button>
            <span style="color:#000;font-size:13px">${item.quantity}</span>
            <button class="plus-btn" onclick="increaseQuantity(event, ${item.id})">+</button>
            <p style="color:#000;font-size:13px;margin-top:10px">Price : $${(item.price * item.quantity).toFixed(2)}</p>
            <hr>`;
    });

    updateBadge(); // مهم بعد كل رسم
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
}


    function addToCart(id){

    if(!localStorage.getItem("useremail")){
        window.location = "login.html";
        return;
    }

    let choosenItem = products.find(item => item.id === id);

    if(!addedItem.some(item => item.id === id)){
        addedItem.push({ ...choosenItem, quantity: 1 });
    }

    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
    updateBadge();
    drawCart();
    drawItem();

}

function removeFromCart(id){
    addedItem = addedItem.filter(item => item.id !== id);
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
        updateBadge();
    drawCart();
    drawItem(); // لتحديث نص الزرار

}


// ضبط الـ quantity لكل منتج في addedItem

function toggleCart(id){
    let existingItem = addedItem.find(item => item.id === id);
    if(existingItem){
        removeFromCart(id);
    } else {
        addToCart(id);
    }
}

function increaseQuantity(event, id){
    event.stopPropagation(); // يمنع bubbling
    addedItem = addedItem.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item);
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
        updateBadge();
    drawCart();

}

function decreaseQuantity(event, id){
    event.stopPropagation(); 
    addedItem = addedItem.map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
                        .filter(item => item.quantity > 0);
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
    updateBadge();
    drawCart();
}

function updateBadge(){
    let storedItems = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
    if(!badge) return;
    // مجموع كل الـ quantities
    let totalCount = storedItems.reduce((sum, item) => sum + item.quantity, 0);
    badge.style.display = totalCount ? "block" : "none";
    badge.innerHTML = totalCount;
}

function toggleFavourite(id){


    let existingItem = favouriteItems.find(item => item.id === id);

    if(existingItem){
        // يشيله
        favouriteItems = favouriteItems.filter(item => item.id !== id);
    } else {
        // يضيفه
        let choosenItem = products.find(item => item.id === id);
        favouriteItems.push(choosenItem);
    }

    localStorage.setItem("Favourites", JSON.stringify(favouriteItems));

    drawItem(); // عشان اللون يتحدث
    drawFavourite(); // لو عندك ليستة مفضلة مرسومة
}



let favDiv = document.querySelector(".favourite_products");

function drawFavourite(){



    if(!favDiv) return;

    favDiv.innerHTML = favouriteItems.map(item => {
        return `
        <div>
            <p>${item.name}</p>
            <button onclick="removeFavourite(${item.id})">
                Remove
            </button>
            <hr>
        </div>
        `;
    }).join("");

    localStorage.setItem("Favourites", JSON.stringify(favouriteItems));
}


function removeFavourite(id){
    favouriteItems = favouriteItems.filter(item => item.id !== id);
    localStorage.setItem("Favourites", JSON.stringify(favouriteItems));
    drawFavourite();
    drawItem();
}

drawItem();
drawFavourite();



///////////////////////////////////////////////////////////////////////


let shoppingCartIcon = document.querySelector(".shopping-cart")
let cartsProducts = document.querySelector(".carts_products")
shoppingCartIcon.addEventListener("click", opencart)

function opencart(){
     if(cartProductDiv.innerHTML !=""){
         if(cartsProducts.style.display=="block"){
            cartsProducts.style.display="none"
         }else {
            cartsProducts.style.display="block"
         }
     } 
}

/////////////////////////////////////////////////////////////////////////////////////////////

let searchInput = document.getElementById("searchInput");
let dropdownItems = document.querySelectorAll(".dropdown-item");
let dropdownBtn = document.getElementById("dropdownMenuButton1");

let searchType = "name"; // default search by name

// لما يختار من الدروب داون
dropdownItems.forEach(item => {
    item.addEventListener("click", function(e){
        e.preventDefault();
        searchType = this.dataset.type;
        // تغيير نص الزرار
        dropdownBtn.textContent = this.textContent;
    });
});


// Live Search
if(searchInput){

    searchInput.addEventListener("keyup", function(){

        let searchValue = searchInput.value.toLowerCase();

        let filteredProducts = products.filter(item => {

            if(searchType === "name"){
                return item.name.toLowerCase().includes(searchValue);
            } else {
                return item.categ.toLowerCase().includes(searchValue);
            }

        });

        drawFilteredItems(filteredProducts);
    });

}

function drawFilteredItems(arr){

    let y = arr.map((item) => {
        let isInCart = addedItem.some(prod => prod.id === item.id);
        return `
       <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center">

        <div class="card text-center w-100">
          <img src=${item.img}
               class="card-img-top"
               style="height:300px; object-fit:cover;">

          <div class="card-body">
            <h5 class="card-title dancing-script-welcomeee">${item.name}</h5>
            <h6 class="catg">${item.categ}</h6>
    <p class="card-text">Price : $${item.price}</p>
    <i class="fa-regular fa-heart" style="margin-right: 6px; font-size: 20px; "></i>
 <button class="btn btn-col" onclick="toggleCart(${item.id})">
        ${isInCart ? "Remove from cart" : "Add to cart"}
      </button>  </div>
</div> </div>
        `
    }).join("");

    allproducts.innerHTML = y;
}


dropdownItems.forEach(item => {
    item.addEventListener("click", function(e){
        e.preventDefault();

        searchType = this.dataset.type;
        dropdownBtn.textContent = this.textContent;

        if(searchType === "name"){
            searchInput.placeholder = "Enter product name...";
        } else {
            searchInput.placeholder = "Enter category...";
        }
    });
});
