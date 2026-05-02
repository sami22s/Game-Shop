// ======= CART SYSTEM =======
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let discount = 0;

// Elements
const cartItems = document.getElementById('cartItems');
const checkoutBtn = document.getElementById('checkoutBtn');
const totalPriceEl = document.getElementById('totalPrice');
const discountInput = document.getElementById('discountCode');
const applyDiscount = document.getElementById('applyDiscount');
const checkoutModal = document.getElementById('checkoutModal');
const modalCart = document.getElementById('modalCart');
const modalTotal = document.getElementById('modalTotal');
const modalDiscount = document.getElementById('modalDiscount');
const closeModal = document.getElementById('closeModal');

// ======= ADD TO CART =======
document.querySelectorAll('.add-to-cart').forEach((btn) => {
  btn.addEventListener('click', () => {
    const productName = btn.parentElement.querySelector('h3').innerText;
    const productPrice = parseFloat(btn.parentElement.querySelector('p').innerText.replace('$', ''));

    const existing = cart.find(item => item.name === productName);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ name: productName, price: productPrice, quantity: 1 });
    }

    // Save to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();

    alert(`${productName} added to cart!`);
  });
});

// ======= RENDER CART =======
function renderCart() {
  if (!cartItems) return; 
  cartItems.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `${item.name} - $${item.price} x 
      <input type="number" min="1" value="${item.quantity}" 
      class="w-16 text-center border rounded" data-name="${item.name}">`;
    cartItems.appendChild(li);
    total += item.price * item.quantity;
  });

  totalPriceEl.innerText = (total - discount).toFixed(2);

  cartItems.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('change', function () {
      const item = cart.find(i => i.name === this.dataset.name);
      item.quantity = parseInt(this.value);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    });
  });
}

// ======= DISCOUNT =======
if (applyDiscount) {
  applyDiscount.addEventListener('click', () => {
    const code = discountInput.value.trim();
    if (code === "SAVE10") {
      discount = 10;
      alert("Discount Applied: $10 off");
      renderCart();
    } else {
      alert("Invalid discount code");
    }
  });
}

// ======= CHECKOUT =======
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    modalCart.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${item.name}</td><td>${item.quantity}</td><td>$${(item.price * item.quantity).toFixed(2)}</td>`;
      modalCart.appendChild(tr);
      total += item.price * item.quantity;
    });
    modalDiscount.innerText = discount.toFixed(2);
    modalTotal.innerText = (total - discount).toFixed(2);
    checkoutModal.classList.remove('hidden');

    // Clear cart
    cart = [];
    discount = 0;
    discountInput.value = '';
    localStorage.removeItem("cart");
    renderCart();
  });
}

// ======= CLOSE MODAL =======
if (closeModal) {
  closeModal.addEventListener('click', () => {
    checkoutModal.classList.add('hidden');
  });
}

// ======= INITIAL LOAD =======
renderCart();