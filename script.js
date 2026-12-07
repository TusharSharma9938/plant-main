// Simple variables to store cart items and total price
let cartItems = [];
let totalPrice = 0;

// Get HTML elements for navigation and cart
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const cartCountEl = document.getElementById("cart-count");
const cartItemsCountEl = document.getElementById("cart-items-count");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const clearCartBtn = document.getElementById("clear-cart");
const addButtons = document.querySelectorAll(".add-btn");

// Toggle mobile navigation menu
menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("show");
});

// Close mobile menu when a link is clicked
const links = navLinks.querySelectorAll("a");
for (let i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    navLinks.classList.remove("show");
  });
}

// Update the cart display on the page
function updateCartDisplay() {
  cartCountEl.textContent = cartItems.length;
  cartItemsCountEl.textContent = cartItems.length;
  cartTotalEl.textContent = "₹" + totalPrice;

  if (cartItems.length === 0) {
    cartItemsEl.textContent = "No plants added yet.";
  } else {
    cartItemsEl.textContent = "Added: " + cartItems.join(", ");
  }
}

// Add click event to each Add to Cart button
for (let i = 0; i < addButtons.length; i++) {
  addButtons[i].addEventListener("click", function () {
    const plantName = this.getAttribute("data-name");
    const plantPrice = Number(this.getAttribute("data-price"));

    cartItems.push(plantName);
    totalPrice = totalPrice + plantPrice;
    updateCartDisplay();
  });
}

// Clear all items from the cart
clearCartBtn.addEventListener("click", function () {
  cartItems = [];
  totalPrice = 0;
  updateCartDisplay();
});

// Basic contact form validation
const contactForm = document.getElementById("contact-form");
const formMsg = document.getElementById("form-msg");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Check if any field is empty
  if (name === "" || email === "" || message === "") {
    formMsg.style.color = "#b42318";
    formMsg.textContent = "Please fill in your name, email, and message.";
    return;
  }

  // Simple check for '@' and '.' in email
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    formMsg.style.color = "#b42318";
    formMsg.textContent = "Please enter a valid email address.";
    return;
  }

  formMsg.style.color = "#1b4d3e";
  formMsg.textContent = "Thank you, " + name + "! Your message has been submitted.";
  contactForm.reset();
});
