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


let ProductsInCart = localStorage.getItem("productsIncart");
let allProducts = document.querySelector(".products");
let carouselTrack = document.querySelector('.carousel-track');

if (ProductsInCart) {
    let items = JSON.parse(ProductsInCart);
    drawCartProducts(items);
}

function drawCartProducts(products) {
    let y = products.map((item) => {
        let totalPrice = parseInt(item.price) * (item.quantity || 1);
        return `
            <div class="card" data-id="${item.id}">
                <div class="row g-0">
                    <div class="col-md-5">
                        <img src="${item.imageUrl}" class="img-fluid rounded-start" alt="${item.title}">
                    </div>
                    <div class="col-md-7">
                        <div class="card-body">
                            <h5 class="card-title">${item.title}</h5>
                            <p class="card-text">category: ${item.category}</p>
                            <p class="card-text">price: ${totalPrice}$</p>
                            <div class="controls">
                                <div class="quantity-btns">
                                    <button class="minus">-</button>
                                    <span class="quantity">${item.quantity || 1}</span>
                                    <button class="plus">+</button>
                                </div>
                                <div class="remove">
                                    <button class="btn remove-btn">remove from cart</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
    allProducts.innerHTML = y;

    updateTotalPrice(products);

    updateCartEventListeners();
}

function updateTotalPrice(products) {
    let total = products.reduce((sum, item) => sum + (parseInt(item.price) * (item.quantity || 1)), 0);
    let totalPriceDiv = document.querySelector(".total-price");
    if (totalPriceDiv) {
        totalPriceDiv.textContent = `Total Price: ${total}$`;
    } else {
        allProducts.insertAdjacentHTML('afterend', `<div class="total-price">Total Price: ${total}$</div>`);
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
    document.querySelectorAll(".remove-btn").forEach(button => {
        button.removeEventListener("click", handleRemoveClick);
        button.addEventListener("click", handleRemoveClick);
    });
}

function handleMinusClick(event) {
    let itemDiv = event.target.closest(".card");
    let id = itemDiv.dataset.id;
    let items = JSON.parse(localStorage.getItem("productsIncart")) || [];
    let item = items.find(item => item.id === id);

    if (item && item.quantity > 1) {
        item.quantity--;
        itemDiv.querySelector(".quantity").innerHTML = item.quantity;
        itemDiv.querySelector(".card-text:last-of-type").innerHTML = `price: ${parseInt(item.price) * item.quantity}$`;
    } else if (item && item.quantity === 1) {
        items = items.filter(i => i.id !== id);
        itemDiv.remove();
    }

    localStorage.setItem("productsIncart", JSON.stringify(items));
    let updatedItems = JSON.parse(localStorage.getItem("productsIncart")) || [];
    updateTotalPrice(updatedItems);
}

function handlePlusClick(event) {
    let itemDiv = event.target.closest(".card");
    let id = itemDiv.dataset.id;
    let items = JSON.parse(localStorage.getItem("productsIncart")) || [];
    let item = items.find(item => item.id === id);

    if (item) {
        item.quantity++;
        itemDiv.querySelector(".quantity").innerHTML = item.quantity;
        itemDiv.querySelector(".card-text:last-of-type").innerHTML = `price: ${parseInt(item.price) * item.quantity}$`;
    }

    localStorage.setItem("productsIncart", JSON.stringify(items));
    let updatedItems = JSON.parse(localStorage.getItem("productsIncart")) || [];
    updateTotalPrice(updatedItems);
}

function handleRemoveClick(event) {
    let itemDiv = event.target.closest(".card");
    let id = itemDiv.dataset.id;
    let items = JSON.parse(localStorage.getItem("productsIncart")) || [];
    items = items.filter(item => item.id !== id);
    itemDiv.remove();
    localStorage.setItem("productsIncart", JSON.stringify(items));
    let updatedItems = JSON.parse(localStorage.getItem("productsIncart")) || [];
    updateTotalPrice(updatedItems);
}

const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
let currentIndex = 0;

function drawFavouritsInCarousel() {
    let favourits = localStorage.getItem("favouritsItems") 
        ? JSON.parse(localStorage.getItem("favouritsItems")) 
        : [];
    
    track.innerHTML = '';

    if (favourits.length > 0) {
        let slidesToAdd = [];
        for (let i = 0; i < favourits.length; i += 3) {
            let slideItems = favourits.slice(i, i + 3).map((item) => {
                return `
                    <div class="card" data-id="${item.id}">
                        <img src="${item.imageUrl}" class="card-img-top" alt="${item.title}">
                        <div class="card-body">
                            <div class="card-content">
                                <h5 class="card-title">${item.title}</h5>
                                <p class="card-text">Category: ${item.category}</p>
                            </div>
                            <div class="cart">
                                <i class="fa-solid fa-heart remove-fav"></i>
                            </div>
                        </div>
                    </div>
                `;
            }).join("");
            slidesToAdd.push(`<div class="carousel-slide">${slideItems}</div>`);
        }
        track.innerHTML = slidesToAdd.join("");
    } else {
        track.innerHTML = '<div class="carousel-slide"><p>No favourite items yet.</p></div>';
    }

    slides.length = 0;
    slides.push(...track.children);

    document.querySelectorAll(".remove-fav").forEach(icon => {
        icon.removeEventListener("click", handleRemoveFavClick);
        icon.addEventListener("click", handleRemoveFavClick);
    });

    updateCarousel();
}

function handleRemoveFavClick(event) {
    let card = event.target.closest(".card");
    let id = card.dataset.id;
    let favourits = JSON.parse(localStorage.getItem("favouritsItems")) || [];

    favourits = favourits.filter(item => item.id !== id);

    localStorage.setItem("favouritsItems", JSON.stringify(favourits));

    drawFavouritsInCarousel();
}

function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex === 0) ? slides.length - 1 : currentIndex - 1;
    updateCarousel();
});

nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex === slides.length - 1) ? 0 : currentIndex + 1;
    updateCarousel();
});

if (localStorage.getItem("favouritsItems")) {
    drawFavouritsInCarousel();
}