const menu = [
  { id: 1, name: "Jollof Rice + Chicken", price: 30 },
  { id: 2, name: "Banku + Tilapia", price: 35 },
  { id: 3, name: "Fufu + Light Soup", price: 28 },
  { id: 4, name: "Waakye + Fish", price: 25 },
  { id: 5, name: "Kelewele", price: 12 }
];

const cart = [];

const menuDiv = document.getElementById("menu-items");
const cartDiv = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

// Show menu
menu.forEach(item => {
  const div = document.createElement("div");
  div.className = "menu-item";
  div.innerHTML = `
    <span>${item.name} - ₵${item.price}</span>
    <button onclick="addToCart(${item.id})">Add</button>
  `;
  menuDiv.appendChild(div);
});

// Add to cart
function addToCart(id) {
  const item = menu.find(i => i.id === id);
  cart.push(item);
  renderCart();
}

// Render cart
function renderCart() {
  cartDiv.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <span>${item.name}</span>
      <button onclick="removeItem(${index})">Remove</button>
    `;
    cartDiv.appendChild(div);
  });

  totalEl.textContent = "₵" + total.toFixed(2);
}

// Remove item
function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

// Order form
document.getElementById("orderForm").addEventListener("submit", e => {
  e.preventDefault();

  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  const name = document.getElementById("name").value;

  document.getElementById("message").textContent =
    `Thanks ${name}! Your order is on the way 🚚`;

  cart.length = 0;
  renderCart();
});