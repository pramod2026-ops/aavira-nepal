// ============================================
// AAVIRA — ELEGANCE, EVERY DAY
// Main JavaScript
// ============================================

// 1. MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  // Close menu after clicking a navigation link
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// 2. SHOPPING CART

let cart = [];

const cartCount = document.querySelector(".cart-count");
const cartButton = document.querySelector(".cart-button");
const addToCartButtons = document.querySelectorAll(".add-to-cart");

function updateCartCount() {
  if (cartCount) {
    cartCount.textContent = cart.length;
  }
}

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const productCard = button.closest(".product-card");

    if (!productCard) return;

    const productName = button.dataset.name;
    const productPrice = Number(button.dataset.price);

    if (!productName || !Number.isFinite(productPrice)) {
      console.error("Product information is missing or invalid.");
      return;
    }

    const product = {
      name: productName,
      price: productPrice,
    };

    cart.push(product);

    updateCartCount();

    const originalText = button.textContent;

    button.textContent = "ADDED TO BAG ✓";
    button.disabled = true;

    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
    }, 1200);

    console.log("Current cart:", cart);
  });
});

updateCartCount();

// 3. WISHLIST

const wishlistButtons = document.querySelectorAll(".wishlist-button");

wishlistButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");

    const isSelected = button.classList.contains("active");

    button.textContent = isSelected ? "♥" : "♡";
    button.setAttribute("aria-pressed", isSelected);
    button.setAttribute(
      "aria-label",
      isSelected ? "Remove from wishlist" : "Add to wishlist",
    );
  });
});

// 4. NEWSLETTER FORM

const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const emailInput = newsletterForm.querySelector('input[type="email"]');

    if (!emailInput) return;

    const email = emailInput.value.trim();

    if (!email || !emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }

    alert("Thank you for joining AAVIRA! ♡");

    newsletterForm.reset();
  });
}

// 5. SEARCH BUTTON

const searchButton = document.querySelector(".search-button");

if (searchButton) {
  searchButton.addEventListener("click", () => {
    const searchTerm = prompt("What are you looking for at AAVIRA?");

    if (searchTerm && searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase();

      const products = document.querySelectorAll(".product-card");

      let foundProduct = false;

      products.forEach((product) => {
        const productName =
          product.querySelector(".product-details h3")?.textContent
            .trim()
            .toLowerCase() || "";

        if (productName.includes(term)) {
          foundProduct = true;
          product.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });

          product.style.outline = "2px solid #B49A67";

          setTimeout(() => {
            product.style.outline = "";
          }, 2000);
        }
      });

      if (!foundProduct) {
        alert("No matching products found. Please try another search.");
      }
    }
  });
}

// 6. CART BUTTON

if (cartButton) {
  cartButton.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your shopping bag is currently empty.");
      return;
    }

    const cartSummary = cart
      .map((item, index) => {
        return `${index + 1}. ${item.name} — NPR ${item.price.toLocaleString("en-IN")}`;
      })
      .join("\n");

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    alert(
      `YOUR AAVIRA SHOPPING BAG\n\n${cartSummary}\n\nTotal: NPR ${total.toLocaleString("en-IN")}`,
    );
  });
}
