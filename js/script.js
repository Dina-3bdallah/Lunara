let navBtns = document.querySelector("#nav-btns");
let userInfo = document.querySelector("#user-info");
let user = document.querySelector("#user");
let cartIcon = document.querySelector(".shopping-cart");
let logoutBtn = document.querySelector(".logout-btn");

if (localStorage.getItem("firstName")) {
    navBtns.remove();
    userInfo.style.display = "flex";
    user.innerHTML = "hello, " + localStorage.getItem("firstName");
} else {
    cartIcon.style.display = "none";
    logoutBtn.style.display = "none";
}

logoutBtn.addEventListener("click", function() {
    localStorage.clear();
    setTimeout(() => {
        window.location = "login.html";
    }, 1500);
});

let allProducts = document.querySelector(".jewelry-cards");
let products = [
    {
        id: "item-1",
        title: "golden earring",
        price: "400",
        category: "earrings",
        imageUrl: "images/1.png"
    },
    {
        id: "item-2",
        title: "diamond earring",
        price: "840",
        category: "earrings",
        imageUrl: "images/2.png"
    },
    {
        id: "item-3",
        title: "gold earring",
        price: "670",
        category: "earrings",
        imageUrl: "images/3.png"
    },
    {
        id: "item-4",
        title: "diamond bracelet",
        price: "750",
        category: "bracelets",
        imageUrl: "images/4.png"
    },
    {
        id: "item-5",
        title: "golden ring",
        price: "315",
        category: "rings",
        imageUrl: "images/5.png"
    },
    {
        id: "item-6",
        title: "diamond necklace",
        price: "680",
        category: "necklaces",
        imageUrl: "images/6.png"
    },
    {
        id: "item-7",
        title: "diamond earring",
        price: "835",
        category: "earrings",
        imageUrl: "images/7.png"
    },
    {
        id: "item-8",
        title: "golden necklace",
        price: "465",
        category: "necklaces",
        imageUrl: "images/8.png"
    },
    {
        id: "item-9",
        title: "diamond bracelet",
        price: "915",
        category: "bracelets",
        imageUrl: "images/9.png"
    },
    {
        id: "item-10",
        title: "golden bracelet",
        price: "290",
        category: "bracelets",
        imageUrl: "images/10.png"
    },
    {
        id: "item-11",
        title: "diamond ring",
        price: "785",
        category: "rings",
        imageUrl: "images/11.png"
    },
    {
        id: "item-12",
        title: "golden necklace",
        price: "475",
        category: "necklaces",
        imageUrl: "images/12.png"
    },
    {
        id: "item-13",
        title: "golden ring",
        price: "295",
        category: "rings",
        imageUrl: "images/13.png"
    },
    {
        id: "item-14",
        title: "diamond necklace",
        price: "970",
        category: "necklaces",
        imageUrl: "images/14.png"
    },
    {
        id: "item-15",
        title: "golden bracelet",
        price: "560",
        category: "bracelets",
        imageUrl: "images/15.png"
    }
];

function drawItems(filteredProducts) {
    let x = filteredProducts.map((item) => {
        return `
            <div class="card">
                <img src="${item.imageUrl}" class="card-img-top" alt="">
                <div class="card-body">
                    <div class="card-content">
                        <h5 class="card-title">${item.title}</h5>
                        <p class="card-text">price: ${item.price}$</p>
                        <p class="card-text">category: ${item.category}</p>
                    </div>
                    <div class="cart">
                        <a href="#" class="btn add-btn" onClick="addToCart('${item.id}')">add to cart</a>
                        <i class="fa-solid fa-heart" onclick="addToFavourites('${item.id}')"></i>
                    </div>
                </div>
            </div>`;
    }).join("");
    allProducts.innerHTML = x;
}

function filterProducts() {
    let searchValue = searchInput.value.toLowerCase();
    let searchType = searchSelect.value;

    let filteredProducts = products.filter((item) => {
        if (searchType === "1") {
            return searchValue ? item.category.toLowerCase().startsWith(searchValue[0]) : true;
        } else {
            return item.title.toLowerCase().includes(searchValue);
        }
    });

    drawItems(filteredProducts);
}

drawItems(products);

let productsDiv = document.querySelector(".cart-products div");
let badge = document.querySelector(".badge");

let addedItem = localStorage.getItem("productsIncart") 
    ? JSON.parse(localStorage.getItem("productsIncart")) 
    : [];

if (addedItem.length > 0) {
    addedItem.forEach(item => {
        let totalPrice = parseInt(item.price) * (item.quantity || 1);
        productsDiv.innerHTML += `
            <div class="choosen-items" data-id="${item.id}">
                <div class="choosen">
                    <p>${item.title}</p>
                    <span>price: ${totalPrice}$</span>
                </div>
                <div class="controls">
                    <button class="minus">-</button>
                    <span class="quantity">${item.quantity || 1}</span>
                    <button class="plus">+</button>
                </div>
            </div>
        `;
    });
    updateBadge();
}

function updateBadge() {
    let totalQuantity = addedItem.reduce((sum, item) => sum + (item.quantity || 1), 0);
    badge.style.display = totalQuantity > 0 ? "flex" : "none";
    badge.innerHTML = totalQuantity;
}

function addToCart(id) {
    if (!localStorage.getItem("firstName")) {
        window.location = "login.html";
        return;
    }

    let choosenItem = products.find((item) => item.id === id);
    let existingItem = addedItem.find((item) => item.id === id);

    if (choosenItem) {
        if (existingItem) {
            existingItem.quantity = (existingItem.quantity || 1) + 1;
            let itemDiv = productsDiv.querySelector(`[data-id='${id}'] .quantity`);
            if (itemDiv) {
                itemDiv.innerHTML = existingItem.quantity;
            }
            let priceSpan = productsDiv.querySelector(`[data-id='${id}'] .choosen span`);
            if (priceSpan) {
                priceSpan.innerHTML = `price: ${parseInt(existingItem.price) * existingItem.quantity}$`;
            }
        } else {
            choosenItem.quantity = 1;
            addedItem.push(choosenItem);
            let totalPrice = parseInt(choosenItem.price) * choosenItem.quantity;
            productsDiv.innerHTML += `
                <div class="choosen-items" data-id="${choosenItem.id}">
                    <div class="choosen">
                        <p>${choosenItem.title}</p>
                        <span>price: ${totalPrice}$</span>
                    </div>
                    <div class="controls">
                        <button class="minus">-</button>
                        <span class="quantity">${choosenItem.quantity}</span>
                        <button class="plus">+</button>
                    </div>
                </div>
            `;
        }

        localStorage.setItem("productsIncart", JSON.stringify(addedItem));
        updateBadge();
        updateCartEventListeners();
    }
}

function updateCartEventListeners() {
    document.querySelectorAll(".minus").forEach(button => {
        button.removeEventListener("click", handleMinusClick);
        button.addEventListener("click", handleMinusClick);
    });
    document.querySelectorAll(".plus").forEach(button => {
        button.removeEventListener("click", handlePlusClick);
        button.addEventListener("click", handlePlusClick);
    });
}

function handleMinusClick(event) {
    event.stopPropagation();
    let itemDiv = event.target.closest(".choosen-items");
    let id = itemDiv.dataset.id;
    let item = addedItem.find(item => item.id === id);

    if (item && item.quantity > 1) {
        item.quantity--;
        itemDiv.querySelector(".quantity").innerHTML = item.quantity;
        itemDiv.querySelector(".choosen span").innerHTML = `price: ${parseInt(item.price) * item.quantity}$`;
    } else if (item && item.quantity === 1) {
        addedItem = addedItem.filter(i => i.id !== id);
        itemDiv.remove();
    }

    localStorage.setItem("productsIncart", JSON.stringify(addedItem));
    updateBadge();
}

function handlePlusClick(event) {
    event.stopPropagation();
    let itemDiv = event.target.closest(".choosen-items");
    let id = itemDiv.dataset.id;
    let item = addedItem.find(item => item.id === id);

    if (item) {
        item.quantity++;
        itemDiv.querySelector(".quantity").innerHTML = item.quantity;
        itemDiv.querySelector(".choosen span").innerHTML = `price: ${parseInt(item.price) * item.quantity}$`;
    }

    localStorage.setItem("productsIncart", JSON.stringify(addedItem));
    updateBadge();
}

let cartProducts = document.querySelector(".cart-products");
cartIcon.addEventListener("click", opencart);

function opencart(event) {
    event.stopPropagation();
    if (cartProducts.innerHTML.trim() !== "") {
        cartProducts.style.display = cartProducts.style.display === "block" ? "none" : "block";
    }
}

updateCartEventListeners();

function addToFavourites(id) {
    if (!localStorage.getItem("firstName")) {
        window.location = "login.html";
        return;
    }

    let choosenItem = products.find((item) => item.id === id);
    let favourits = localStorage.getItem("favouritsItems") 
        ? JSON.parse(localStorage.getItem("favouritsItems")) 
        : [];

    if (choosenItem) {
        let existingItem = favourits.find((item) => item.id === id);
        if (!existingItem) {
            choosenItem.quantity = 1;
            favourits.push(choosenItem);
            localStorage.setItem("favouritsItems", JSON.stringify(favourits));
        } else {
            alert("Already in favourites!");
        }
    }
}

document.addEventListener("click", function (e) {
    if (e.target.classList.contains("add-btn")) {
        e.preventDefault();
        let btn = e.target;

        if (!btn.classList.contains("in-cart")) {
            btn.innerHTML = "Remove from Cart";
            btn.style.background = "transparent";
            btn.style.border = "1px solid red";
            btn.style.color = "red";
            btn.classList.add("in-cart");
        } else {
            btn.innerHTML = "Add to Cart";
            btn.style.background = "";
            btn.style.border = "none";
            btn.style.color = "";
            btn.classList.remove("in-cart");
        }
    }
});

document.addEventListener("click", function (e) {
    if (e.target.classList.contains("fa-heart")) {
        e.preventDefault();
        let heart = e.target;
        heart.style.color = "red";
        heart.style.cursor = "default";
    }
});

let searchSelect = document.querySelector(".form-select");
let searchInput = document.querySelector(".search-form input");
let searchForm = document.querySelector(".search-form");

searchInput.addEventListener("input", filterProducts);
searchSelect.addEventListener("change", filterProducts);

searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    filterProducts();
});