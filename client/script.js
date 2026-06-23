let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ---------------- ADD TO CART ---------------- */
function addToCart(name, price) {
  let existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      name: name,
      price: price,
      qty: 1
    });
  }

  saveCart();
  updateCartCount();

  alert(name + " added to cart!");
}

/* ---------------- SAVE CART ---------------- */
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

/* ---------------- CART COUNT (NAVBAR) ---------------- */
function updateCartCount() {
  let count = 0;

  cart.forEach(item => {
    count += item.qty;
  });

  let cartCountElement = document.getElementById("cartCount");
  if (cartCountElement) {
    cartCountElement.innerText = count;
  }
}

/* ---------------- INIT ---------------- */
updateCartCount();