// AAVIRA — storefront interactions

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰";
    });
  });
}

const products = [...document.querySelectorAll(".product-card")];
const productGrid = document.querySelector(".product-grid");
const productSort = document.querySelector("#product-sort");

function sortProducts() {
  if (!productGrid || !productSort) return;

  const sortedProducts = [...products];
  const sortOrder = productSort.value;

  if (sortOrder === "price-low" || sortOrder === "price-high") {
    const direction = sortOrder === "price-low" ? 1 : -1;
    sortedProducts.sort((firstProduct, secondProduct) => {
      const firstPrice = Number(firstProduct.querySelector(".add-to-cart")?.dataset.price);
      const secondPrice = Number(secondProduct.querySelector(".add-to-cart")?.dataset.price);
      return (firstPrice - secondPrice) * direction;
    });
  } else if (sortOrder === "name") {
    sortedProducts.sort((firstProduct, secondProduct) => {
      const firstName = firstProduct.querySelector(".product-details h3")?.textContent.trim() || "";
      const secondName = secondProduct.querySelector(".product-details h3")?.textContent.trim() || "";
      return firstName.localeCompare(secondName);
    });
  }

  productGrid.append(...sortedProducts);
}

productSort?.addEventListener("change", sortProducts);

const addToCartButtons = document.querySelectorAll(".add-to-cart:not(:disabled)");
const cartButton = document.querySelector(".cart-button");
const cartCount = document.querySelector(".cart-count");
const cartDialog = document.querySelector(".cart-dialog");
const cartItems = document.querySelector(".cart-items");
const cartEmpty = document.querySelector(".cart-empty");
const cartTotal = document.querySelector(".cart-total");
const currency = new Intl.NumberFormat("en-IN");

function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem("aavira-cart") || "[]");
    return Array.isArray(savedCart)
      ? savedCart.filter((item) => item.name && Number.isFinite(item.price) && Number.isInteger(item.quantity) && item.quantity > 0)
      : [];
  } catch {
    return [];
  }
}

let cart = loadCart();

function saveCart() {
  try {
    localStorage.setItem("aavira-cart", JSON.stringify(cart));
  } catch {
    // The cart still works for this visit when browser storage is unavailable.
  }
}

function renderCart() {
  if (!cartCount || !cartItems || !cartEmpty || !cartTotal) return;

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  cartCount.textContent = itemCount;
  cartButton?.setAttribute("aria-label", `Shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`);
  cartEmpty.hidden = cart.length > 0;
  cartItems.replaceChildren();

  cart.forEach((item) => {
    const row = document.createElement("article");
    row.className = "cart-item";

    const description = document.createElement("div");
    description.className = "cart-item-description";
    const name = document.createElement("h3");
    name.textContent = item.name;
    const price = document.createElement("p");
    price.textContent = `NPR ${currency.format(item.price)} each`;
    description.append(name, price);

    const controls = document.createElement("div");
    controls.className = "cart-item-controls";
    const decrease = document.createElement("button");
    decrease.type = "button";
    decrease.textContent = "−";
    decrease.setAttribute("aria-label", `Remove one ${item.name}`);
    decrease.addEventListener("click", () => changeQuantity(item.name, -1));
    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;
    const increase = document.createElement("button");
    increase.type = "button";
    increase.textContent = "+";
    increase.setAttribute("aria-label", `Add one ${item.name}`);
    increase.addEventListener("click", () => changeQuantity(item.name, 1));
    controls.append(decrease, quantity, increase);

    const lineTotal = document.createElement("strong");
    lineTotal.textContent = `NPR ${currency.format(item.price * item.quantity)}`;
    row.append(description, controls, lineTotal);
    cartItems.append(row);
  });

  cartTotal.textContent = `NPR ${currency.format(subtotal)}`;
}

function changeQuantity(name, amount) {
  const item = cart.find((entry) => entry.name === name);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter((entry) => entry.name !== name);
  saveCart();
  renderCart();
}

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    if (!name || !Number.isFinite(price) || price <= 0) return;

    const existingItem = cart.find((item) => item.name === name);
    if (existingItem) existingItem.quantity += 1;
    else cart.push({ name, price, quantity: 1 });
    saveCart();
    renderCart();

    const originalText = button.textContent;
    button.textContent = "ADDED TO BAG ✓";
    button.disabled = true;
    window.setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
    }, 1000);
  });
});

renderCart();

const wishlistButtons = document.querySelectorAll(".wishlist-button");
wishlistButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isSelected = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(isSelected));
    button.setAttribute("aria-label", isSelected ? "Remove from wishlist" : "Add to wishlist");
    button.classList.toggle("active", isSelected);
    button.textContent = isSelected ? "♥" : "♡";
  });
});

const searchDialog = document.querySelector(".search-dialog");
const searchButton = document.querySelector(".search-button");
const searchInput = document.querySelector("#product-search");
const searchMessage = document.querySelector(".search-message");
const categoryLinks = document.querySelectorAll("[data-category-filter]");
const productFilterMessage = document.querySelector(".product-filter-message");
const productEmptyState = document.querySelector(".product-empty-state");
const clearProductFilterButton = document.querySelector(".clear-product-filter");
const categoryNames = {
  all: "all categories",
  tops: "Tops & T-shirts and Shirts & Blouses",
  bottoms: "Trousers",
  dresses: "Dresses",
};
let activeCategory = "all";

function applyProductFilters() {
  const term = searchInput?.value.trim().toLocaleLowerCase() || "";
  let visibleCount = 0;

  products.forEach((product) => {
    const matchesSearch = product.textContent.toLocaleLowerCase().includes(term);
    const productCategories = (product.dataset.categories || "").split(/\s+/);
    const matchesCategory = activeCategory === "all" || productCategories.includes(activeCategory);
    product.hidden = !(matchesSearch && matchesCategory);
    if (!product.hidden) visibleCount += 1;
  });

  if (searchMessage) {
    searchMessage.textContent = term && visibleCount === 0
      ? "No products match your search and selected category. Try changing or clearing a filter."
      : term
        ? `${visibleCount} ${visibleCount === 1 ? "piece" : "pieces"} found in the collection.`
        : "Search by product name, color, or style.";
  }

  if (productFilterMessage) {
    productFilterMessage.textContent = activeCategory === "all"
      ? `Showing ${visibleCount} of ${products.length} products.`
      : `Showing ${visibleCount} ${visibleCount === 1 ? "product" : "products"} in ${categoryNames[activeCategory] || "this category"}.`;
  }

  if (productEmptyState) {
    productEmptyState.hidden = visibleCount > 0;
    const emptyMessage = productEmptyState.querySelector("p");
    if (emptyMessage) {
      emptyMessage.textContent = term
        ? "No products match your search and selected category."
        : `No products are listed in ${categoryNames[activeCategory] || "this category"} yet.`;
    }
  }
}

function selectCategory(category, selectedLink) {
  activeCategory = category;
  categoryLinks.forEach((link) => {
    if (link === selectedLink) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  applyProductFilters();
}

categoryLinks.forEach((link) => {
  link.addEventListener("click", () => {
    selectCategory(link.dataset.categoryFilter || "all", link);
  });
});

clearProductFilterButton?.addEventListener("click", () => {
  if (searchInput) searchInput.value = "";
  selectCategory("all", null);
});

applyProductFilters();

searchButton?.addEventListener("click", () => {
  searchDialog?.showModal();
  searchInput?.focus();
});
searchInput?.addEventListener("input", applyProductFilters);
document.querySelector(".search-close")?.addEventListener("click", () => searchDialog?.close());
searchDialog?.addEventListener("close", () => {
  if (searchInput) searchInput.value = "";
  applyProductFilters();
});

cartButton?.addEventListener("click", () => cartDialog?.showModal());
document.querySelector(".cart-close")?.addEventListener("click", () => cartDialog?.close());
document.querySelector(".continue-shopping")?.addEventListener("click", () => cartDialog?.close());

const newsletterForm = document.querySelector(".newsletter-form");
const newsletterMessage = document.querySelector(".newsletter-message");
newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!newsletterMessage) return;
  newsletterMessage.textContent = "Thanks for your interest. Newsletter sign-up will be available when the service is connected.";
});
