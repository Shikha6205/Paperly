let products = JSON.parse(localStorage.getItem("products")) || [];

// Add product
function addProduct() {
    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    let image = document.getElementById("image").value;

    if (!name || !price || !image) {
        alert("Please fill all fields");
        return;
    }

    let product = {
        name,
        price,
        image
    };

    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));

    clearInputs();
    showProducts();
}

// Display products
function showProducts() {
    let container = document.getElementById("productList");
    container.innerHTML = "";

    products.forEach((p, index) => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${p.image}" />
                <div>
                    <h3>${p.name}</h3>
                    <p>₹ ${p.price}</p>
                </div>
            </div>
        `;
    });
}

// Clear inputs
function clearInputs() {
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("image").value = "";
}

// Logout
function logout() {
    window.location.href = "login.html";
}

// Load on start
showProducts();