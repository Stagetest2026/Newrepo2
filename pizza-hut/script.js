const MENU = [
  { id: "margherita", name: "Margherita", description: "Tomato, mozzarella and fresh basil.", price: 11.99 },
  { id: "pepperoni", name: "Pepperoni", description: "Double pepperoni and mozzarella.", price: 13.49 },
  { id: "veggie", name: "Garden Veggie", description: "Peppers, onion, mushroom, olive and sweetcorn.", price: 12.99 },
  { id: "bbq-chicken", name: "BBQ Chicken", description: "Smoky BBQ sauce, chicken and red onion.", price: 14.49 },
  { id: "garlic-bread", name: "Garlic Bread", description: "Baked with garlic butter and herbs.", price: 4.99 },
  { id: "wings", name: "Hot Wings", description: "Six wings tossed in buffalo sauce.", price: 7.49 },
  { id: "cinnamon-sticks", name: "Cinnamon Sticks", description: "Warm dough sticks with cinnamon sugar.", price: 5.49 },
  { id: "cola", name: "Cola 500ml", description: "Chilled soft drink.", price: 2.5 },
];

const cart = new Map();
const money = (value) => `$${value.toFixed(2)}`;

const menuList = document.getElementById("menu-items");
const cartPanel = document.getElementById("cart");
const cartToggle = document.getElementById("cart-toggle");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartStatus = document.getElementById("cart-status");

for (const item of MENU) {
  const article = document.createElement("article");
  article.className = "menu-item";

  const title = document.createElement("h3");
  title.textContent = item.name;
  const description = document.createElement("p");
  description.textContent = item.description;
  const footer = document.createElement("footer");
  const price = document.createElement("span");
  price.className = "price";
  price.textContent = money(item.price);
  const add = document.createElement("button");
  add.type = "button";
  add.className = "add-button";
  add.textContent = "Add";
  add.addEventListener("click", () => addToCart(item));

  footer.append(price, add);
  article.append(title, description, footer);
  menuList.append(article);
}

function addToCart(item) {
  const line = cart.get(item.id) ?? { item, quantity: 0 };
  line.quantity += 1;
  cart.set(item.id, line);
  cartStatus.textContent = "";
  render();
}

function changeQuantity(id, delta) {
  const line = cart.get(id);
  if (!line) return;
  line.quantity += delta;
  if (line.quantity <= 0) cart.delete(id);
  render();
}

function render() {
  cartItems.replaceChildren();
  let count = 0;
  let total = 0;

  if (cart.size === 0) {
    const empty = document.createElement("li");
    empty.className = "cart-empty";
    empty.textContent = "Your cart is empty.";
    cartItems.append(empty);
  }

  for (const { item, quantity } of cart.values()) {
    count += quantity;
    total += item.price * quantity;

    const row = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = `${item.name} × ${quantity}`;
    const amount = document.createElement("span");
    amount.textContent = money(item.price * quantity);

    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", `Remove one ${item.name}`);
    minus.addEventListener("click", () => changeQuantity(item.id, -1));

    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", `Add one ${item.name}`);
    plus.addEventListener("click", () => changeQuantity(item.id, 1));

    row.append(label, amount, minus, plus);
    cartItems.append(row);
  }

  cartCount.textContent = count;
  cartTotal.textContent = money(total);
}

function setCartOpen(open) {
  cartPanel.hidden = !open;
  cartToggle.setAttribute("aria-expanded", String(open));
}

cartToggle.addEventListener("click", () => setCartOpen(cartPanel.hidden));
document.getElementById("cart-close").addEventListener("click", () => setCartOpen(false));

document.getElementById("checkout").addEventListener("click", () => {
  if (cart.size === 0) {
    cartStatus.textContent = "Add something to your cart first.";
    return;
  }
  cartStatus.textContent = "Demo only: no order was placed.";
});

const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const invalid = [...form.querySelectorAll("[required]")].find((field) => !field.checkValidity());
  if (invalid) {
    formStatus.textContent = "Please fill in every field with a valid value.";
    invalid.focus();
    return;
  }
  formStatus.textContent = "Thanks! This is a demo, so your message was not sent.";
  form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
render();
