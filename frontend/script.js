const container =
document.getElementById("product-container");

// FETCH PRODUCTS

fetch("http://localhost:8080/products")

.then(response => response.json())

.then(products => {

    displayProducts(products);

    updateCartCount();

    // SEARCH

    document.getElementById("search")
    .addEventListener("input", function(){

        const value =
        this.value.toLowerCase();

        const filtered =
        products.filter(product =>

            product.name
            .toLowerCase()
            .includes(value)
        );

        displayProducts(filtered);
    });

    // CATEGORY FILTER

    document.getElementById("category-filter")
    .addEventListener("change",function(){

        const category = this.value;

        if(category === "all"){

            displayProducts(products);

        }else{

            const filtered =
            products.filter(product =>
                product.category === category
            );

            displayProducts(filtered);
        }
    });
});

// DISPLAY PRODUCTS

function displayProducts(products){

    container.innerHTML = "";

    products.forEach(product => {

        const card =
        document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `

            <img
            src="images/${product.imageUrl}"
            class="product-image">

            <h2>${product.name}</h2>

            <p>${product.description}</p>

            <div class="rating">

                ⭐ ${product.rating || 4.5}

            </div>

            <h3>₹${product.price}</h3>

            <button
            class="view-btn"
            onclick="
            viewProduct(
            '${product.name}',
            '${product.description}',
            ${product.price},
            '${product.imageUrl}',
            '${product.rating || 4.5}',
            '${product.category}'
            )">

            View Details

            </button>

            <div class="card-buttons">

                <button onclick="
                addToCart(
                ${product.id},
                '${product.name}',
                ${product.price})">

                Add To Cart

                </button>

                <button onclick="
                addToWishlist(
                ${product.id},
                '${product.name}',
                ${product.price})">

                Wishlist

                </button>

            </div>
        `;

        container.appendChild(card);
    });
}

// ADD TO CART

function addToCart(id,name,price){

    let cart =
    JSON.parse(localStorage.getItem("cart"))
    || [];

    let existingProduct =
    cart.find(item => item.id === id);

    if(existingProduct){

        existingProduct.quantity++;

    }else{

        cart.push({

            id,
            name,
            price,
            quantity: 1
        });
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    showToast("Product Added To Cart 🛒");
}

// UPDATE CART COUNT

function updateCartCount(){

    let cart =
    JSON.parse(localStorage.getItem("cart"))
    || [];

    document.getElementById("cart-count")
    .innerText = cart.length;
}

// TOAST

function showToast(message){

    const toast =
    document.getElementById("toast");

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);
}

// DARK MODE

const darkBtn =
document.getElementById("dark-mode-btn");

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark");
}

darkBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

    }else{

        localStorage.setItem("theme","light");
    }
});

// WISHLIST

function addToWishlist(id,name,price){

    let wishlist =
    JSON.parse(localStorage.getItem("wishlist"))
    || [];

    let existing =
    wishlist.find(item => item.id === id);

    if(!existing){

        wishlist.push({

            id,
            name,
            price
        });

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

        showToast("Added To Wishlist ❤️");

    }else{

        showToast("Already In Wishlist ❤️");
    }
}

// PRODUCT MODAL

function viewProduct(
name,
description,
price,
image,
rating,
category
){

    document.getElementById("product-modal")
    .style.display = "flex";

    document.getElementById("modal-body")
    .innerHTML = `

        <img
        src="images/${image}"
        class="modal-image">

        <h2>${name}</h2>

        <p>${description}</p>

        <div class="rating">

            ⭐ ${rating}

        </div>

        <h3>₹${price}</h3>

        <p>

            Category:
            ${category}

        </p>

        <button onclick="
        addToCart(
        0,
        '${name}',
        ${price}
        )">

        Add To Cart

        </button>
    `;
}

// CLOSE MODAL

document.getElementById("close-modal")
.addEventListener("click",()=>{

    document.getElementById("product-modal")
    .style.display = "none";
});

// CLOSE MODAL ON OUTSIDE CLICK

window.onclick = function(event){

    const modal =
    document.getElementById("product-modal");

    if(event.target === modal){

        modal.style.display = "none";
    }
};

// HERO BUTTON

function scrollToProducts(){

    document.getElementById("product-container")
    .scrollIntoView({

        behavior: "smooth"
    });
}