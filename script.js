const products = [

    {
        id: 1,
        title: "Premium Hoodie",
        category: "Fashion",
        price: "₹2,499",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800",
        desc: "Luxury oversized hoodie with premium soft fabric."
    },

    {
        id: 2,
        title: "Smart Watch X",
        category: "Electronics",
        price: "₹5,999",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800",
        desc: "Track fitness and notifications with modern design."
    },

    {
        id: 3,
        title: "Neo Sneakers",
        category: "Shoes",
        price: "₹3,999",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800",
        desc: "Premium sneakers with futuristic street style."
    },

    {
        id: 4,
        title: "Wireless Headphones",
        category: "Audio",
        price: "₹2,999",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800",
        desc: "Crystal clear sound with deep bass experience."
    }

];

const productContainer = document.getElementById("products");

let cart = 0;

function showProducts() {

    products.forEach(product => {

        productContainer.innerHTML += `

        <div class="card">

            <img src="${product.image}">

            <div class="product-info">

                <div class="category">
                    ${product.category}
                </div>

                <div class="product-title">
                    ${product.title}
                </div>

                <div class="product-desc">
                    ${product.desc}
                </div>

                <div class="bottom">

                    <div class="price">
                        ${product.price}
                    </div>

                    <button class="add-btn" onclick="addToCart()">
                        Add To Cart
                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

function addToCart() {

    cart++;

    document.getElementById("cart-count").innerText = cart;

}

showProducts();