const STUDIO_WHATSAPP = "917907897436"; // Replace with your WhatsApp number (country code + number, no +)
const localImage = fileName => `lyto-storefront/images/${encodeURIComponent(fileName)}`;

const products = [
  { id: 1, name: "Dagger Pendant Necklace", category: "Men", spec: "Silver-tone • Pendant", price: 179, tag: "NEW", image: localImage("WhatsApp Image 2026-10-24 at 10.09.14 PM (1).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.16 PM (1).jpeg") },
  { id: 2, name: "Nail Cross Necklace", category: "Men", spec: "Silver-tone • Cross pendant", price: 179, tag: "", image: localImage("WhatsApp Image 2026-11-28 at 8.10.53 PM (3).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.26 PM (2).jpeg") },
  { id: 3, name: "Bullet Pendant Necklace", category: "Men", spec: "Silver-tone • Pendant", price: 189, tag: "", image: localImage("WhatsApp Image 2026-11-28 at 8.10.53 PM.jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.25 PM (1).jpeg") },
  { id: 4, name: "Silver O-Link Chain", category: "Bracelets", spec: "Silver-tone • 18 in", price: 49, tag: "BESTSELLER", image: localImage("WhatsApp Image 2026-10-24 at 10.09.18 PM.jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.24 PM (1).jpeg") },
  { id: 5, name: "Box Chain", category: "Bracelets", spec: "Silver-tone • Everyday chain", price: 49, tag: "", image: localImage("WhatsApp Image 2026-10-24 at 10.09.14 PM.jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.29 PM (1).jpeg") },
  { id: 6, name: "Butterfly Pendant Necklaces", category: "Women", spec: "Silver", price: 69, tag: "", image: localImage("WhatsApp Image 2026-11-28 at 8.10.53 PM (1).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.19 PM (1).jpeg") },
  { id: 8, name: "Heart Necklace", category: "Women", spec: "Silver-tone • Heart pendant", price: 149, tag: "", image: localImage("WhatsApp Image 2026-11-28 at 8.10.53 PM (2).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.28 PM (1).jpeg") },
  { id: 9, name: "Wood & Crystal Octagon Necklace", category: "Men", spec: "Gold-tone • Natural stone", price: 159, tag: "", image: localImage("WhatsApp Image 2026-10-24 at 10.09.23 PM (1).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.21 PM (1).jpeg") },
  { id: 10, name: "Heart Pendant Necklace", category: "Women", spec: "Rose gold-tone • Pendant", price: 149, tag: "", image: localImage("WhatsApp Image 2026-10-24 at 10.09.22 PM.jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.17 PM (2).jpeg") },
  { id: 11, name: "Ruby Star Necklace", category: "Men", spec: "Silver-tone • Ruby-red accent", price: 179, tag: "NEW", image: localImage("WhatsApp Image 2026-11-16 at 9.35.29 PM.jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.30 PM (1).jpeg") },
  { id: 12, name: "Natural Stone Necklace", category: "Men", spec: "Silver-tone • Turquoise pendant", price: 159, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 2.30.09 PM.jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.30 PM (2).jpeg") },
  { id: 13, name: "Peacock-Inspired Necklace & Earring Set", category: "Women", spec: "Gold-tone • Necklace & earrings", price: 219, tag: "SET", image: localImage("WhatsApp Image 2026-10-23 at 8.27.06 AM.jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.30 PM.jpeg") },
  { id: 14, name: "Geometric Amber Pendant Necklace", category: "Men", spec: "Gold-tone • Gemstone pendant", price: 149, tag: "", image: localImage("WhatsApp Image 2026-10-24 at 10.09.23 PM.jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.26 PM (3).jpeg") },
  { id: 15, name: "Dual-Chain Bracelet", category: "Bracelets", spec: "Silver-tone • Blue & red crystals", price: 179, tag: "", image: localImage("WhatsApp Image 2026-10-24 at 10.09.19 PM.jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.26 PM (1).jpeg") },
  { id: 16, name: "Evil Eye Charm Bracelet", category: "Bracelets", spec: "Silver-tone • Adjustable", price: 39, tag: "", image: localImage("WhatsApp Image 2026-10-24 at 10.09.20 PM (2).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.20 PM.jpeg") },
  { id: 17, name: "Tulip Bloom Bracelet", category: "Bracelets", spec: "Gold-plated • Pink gem accents", price: 199, tag: "NEW", image: localImage("WhatsApp Image 2026-12-05 at 11.42.37 AM (4).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-10-24 at 10.09.28 PM.jpeg") },
  { id: 18, name: "Heart Infinity Rings", category: "Rings", spec: "Silver • Couple's set", price: 169, tag: "SET", image: localImage("WhatsApp Image 2026-11-22 at 12.17.23 PM (2).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-22 at 12.17.23 PM (3).jpeg") },
  { id: 19, name: "Eternity Bands Necklace", category: "Rings", spec: "Silver • Interlocking couple's set", price: 169, tag: "SET", image: localImage("WhatsApp Image 2026-11-22 at 12.17.23 PM.jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-22 at 12.17.23 PM (4).jpeg") },

  { id: 20, name: "Biker Dog Tag Pendant & Chain", category: "Men", spec: "Stainless steel", price: null, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (10).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (9).jpeg") },
  { id: 21, name: "Franco Chain Bracelet", category: "Bracelets", spec: "Silver-tone", price: null, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (19).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (11).jpeg") },
  { id: 22, name: "Franco Chain Bracelet", category: "Bracelets", spec: "Gold-tone", price: null, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (46).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (21).jpeg") },
  { id: 23, name: "Heart Pendant & Chain", category: "Women", spec: "Clear heart", price: 229, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (2).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (12).jpeg") },
  { id: 24, name: "Heart Pendant & Chain", category: "Women", spec: "Green heart", price: 239, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (7).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (4).jpeg") },
  { id: 25, name: "Classy Hair Claw Clips", category: "Hair Accessories", spec: "Pastel set", price: null, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (6).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (13).jpeg") },
  { id: 27, name: "Floral Jewel Chain & Earrings", category: "Women", spec: "Gold-tone set", price: 319, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.42 PM (1).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (16).jpeg") },
  { id: 28, name: "Flower Hair Claws", category: "Hair Accessories", spec: "Flower set", price: null, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (42).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (18).jpeg") },
  { id: 29, name: "Classic Huggie Hoop Earrings", category: "Earrings", spec: "Silver-tone", price: null, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (47).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (3).jpeg") },
  { id: 30, name: "Classic Huggie Hoop Earrings", category: "Earrings", spec: "Gold-tone", price: null, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (45).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (22).jpeg") },
  { id: 32, name: "Multi Tulip Lariat Chain", category: "Women", spec: "Gold-tone • Pink and red accents", price: 299, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (20).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (33).jpeg") },
  { id: 33, name: "Tulip Lariat Chain", category: "Women", spec: "Gold-tone • Tulip accents", price: 249, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (26).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (34).jpeg") },
  { id: 34, name: "Tulip Lariat Chain", category: "Women", spec: "Gold-tone • Tulip accents", price: 249, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (40).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (25).jpeg") },
  { id: 35, name: "Teardrop Pendant & Chain", category: "Women", spec: "Gold-tone • Pink stone", price: 279, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (1).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (28).jpeg") },
  { id: 36, name: "Couples Heart Necklaces", category: "Women", spec: "Silver-tone pair", price: 199, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (30).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (29).jpeg") },
  { id: 37, name: "Butterfly Pendant & Chain", category: "Women", spec: "Gold-tone", price: 199, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (5).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (37).jpeg") },
  { id: 40, name: "Matte Hair Claw Clips", category: "Hair Accessories", spec: "Pastel set", price: null, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (17).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (39).jpeg") },
  { id: 41, name: "Classic Stud Earrings", category: "Earrings", spec: "Gold-tone • Stud set", price: null, tag: "", image: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (49).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-11-20 at 3.19.44 PM (38).jpeg") },
  { id: 42, name: "Thick Gold Snake Chains", category: "Men", spec: "Gold-tone • Thick snake chain", price: 169, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.43.13 AM.jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM.jpeg") },
  { id: 43, name: "Daisy Charm Bracelet", category: "Bracelets", spec: "Gold-tone • Daisy charms", price: 229, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.42.37 AM (3).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (1).jpeg") },
  { id: 44, name: "Infinity Couple Bracelets", category: "Bracelets", spec: "Gold-tone and silver-tone • Couple set", price: 369, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.43.13 AM (5).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (2).jpeg") },
  { id: 45, name: "Silver Cross Necklace", category: "Men", spec: "Silver-tone • Cross pendant", price: 149, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.42.37 AM (6).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (3).jpeg") },
  { id: 46, name: "Heart Charm Bracelet", category: "Bracelets", spec: "Gold-tone • Open-heart charm", price: 99, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.43.13 AM (3).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (4).jpeg") },
  { id: 47, name: "Tulip Bracelet", category: "Bracelets", spec: "Gold-tone • Tulip accents", price: 219, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.42.37 AM (7).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (5).jpeg") },
  { id: 48, name: "Pookie Bow Bracelet", category: "Bracelets", spec: "Gold-tone • Bow charm", price: 99, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.43.13 AM (2).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (6).jpeg") },
  { id: 49, name: "Red Gem Snake Chain Necklace", category: "Men", spec: "Gold-tone • Red gemstone pendant", price: 199, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.42.37 AM (1).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (7).jpeg") },
  { id: 50, name: "Infinity Knot Bracelet", category: "Bracelets", spec: "Gold-tone • Infinity knot", price: 219, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.42.37 AM (2).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (8).jpeg") },
  { id: 51, name: "Thin Silver Snake Chain", category: "Men", spec: "Silver-tone • Thin snake chain", price: 149, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.43.12 AM (2).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (9).jpeg") },
  { id: 52, name: "Gold Cross Necklace", category: "Men", spec: "Gold-tone • Cross pendant", price: 159, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.42.37 AM.jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (10).jpeg") },
  { id: 53, name: "Double-Strand Daisy Bracelet", category: "Bracelets", spec: "Gold-tone • Flower charms", price: null, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.43.13 AM (1).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (11).jpeg") },
  { id: 54, name: "Minimal Gold Chain", category: "Men", spec: "Gold-tone • Snake chain", price: 149, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.43.13 AM (4).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (12).jpeg") },
  { id: 55, name: "Thick Silver Snake Chain", category: "Men", spec: "Silver-tone • Thick snake chain", price: 159, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.43.12 AM.jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (13).jpeg") },
  { id: 56, name: "Heart Chain Necklace", category: "Women", spec: "Gold-tone • Open-heart pendant", price: 129, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.43.12 AM (1).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (14).jpeg") },
  { id: 57, name: "Black Gem Necklace", category: "Men", spec: "Gold-tone • Black gemstone pendant", price: 179, tag: "", image: localImage("WhatsApp Image 2026-12-05 at 11.42.37 AM (5).jpeg"), secondaryImage: localImage("WhatsApp Image 2026-12-05 at 11.47.53 AM (15).jpeg") }
];

let activeFilter = "All";
let searchTerm = "";
let cart = [];
let cartScrollY = 0;
let orderCode = String(Math.floor(10000 + Math.random() * 90000));

const mensGroup = document.getElementById("mensGroup");
const womensGroup = document.getElementById("womensGroup");
const braceletsGroup = document.getElementById("braceletsGroup");
const ringsGroup = document.getElementById("ringsGroup");
const earringsGroup = document.getElementById("earringsGroup");
const hairAccessoriesGroup = document.getElementById("hairAccessoriesGroup");
const mensGrid = document.getElementById("mensGrid");
const womensGrid = document.getElementById("womensGrid");
const braceletsGrid = document.getElementById("braceletsGrid");
const ringsGrid = document.getElementById("ringsGrid");
const earringsGrid = document.getElementById("earringsGrid");
const hairAccessoriesGrid = document.getElementById("hairAccessoriesGrid");
const emptyState = document.getElementById("emptyState");

const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartFooter = document.getElementById("checkoutForm");
const orderCodeBanner = document.getElementById("orderCodeBanner");
const toast = document.getElementById("toast");

const money = value => `Rs. ${new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0
}).format(value)}`;

function buildCardHTML(product, idx) {
  return `
    <article class="product-card reveal" style="transition-delay: ${(idx % 4) * 65}ms">
      <div class="product-image-wrap">
        <img class="product-image-primary" src="${product.image}" alt="${product.name} product photo" loading="lazy">
        <img class="product-image-secondary" src="${product.secondaryImage}" alt="${product.name} product card" loading="lazy" aria-hidden="true">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <button class="image-toggle" type="button" data-image-toggle aria-pressed="false" aria-label="View product card for ${product.name}">View card</button>
        <button class="quick-add" data-add="${product.id}">Add to bag&nbsp; +</button>
      </div>
      <div class="product-info">
        <div>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-spec">${product.spec}</p>
        </div>
        <span class="product-price">${product.price === null ? "Price on request" : money(product.price)}</span>
      </div>
    </article>
  `;
}

function renderProducts() {
  const sort = document.getElementById("sortSelect").value;
  const sortFn = (a, b) => {
    if (a.price === null) return b.price === null ? 0 : 1;
    if (b.price === null) return -1;
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    return 0;
  };

  const searchTokens = searchTerm.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const directMatches = searchTokens.length
    ? products.filter(p => {
      const searchableText = `${p.name} ${p.category} ${p.spec}`.toLowerCase();
      return searchTokens.every(token => searchableText.includes(token));
    })
    : [];
  const directMatchIds = new Set(directMatches.map(p => p.id));
  const relatedCategories = new Set(directMatches.map(p => p.category));
  const searchRelevance = p => {
    if (!searchTokens.length) return 0;
    if (directMatchIds.has(p.id)) return 2;
    return relatedCategories.has(p.category) ? 1 : 0;
  };

  const categories = [
    { name: "Men", group: mensGroup, grid: mensGrid, count: "mensCount" },
    { name: "Women", group: womensGroup, grid: womensGrid, count: "womensCount" },
    { name: "Bracelets", group: braceletsGroup, grid: braceletsGrid, count: "braceletsCount" },
    { name: "Rings", group: ringsGroup, grid: ringsGrid, count: "ringsCount" },
    { name: "Earrings", group: earringsGroup, grid: earringsGrid, count: "earringsCount" },
    { name: "Hair Accessories", group: hairAccessoriesGroup, grid: hairAccessoriesGrid, count: "hairAccessoriesCount" }
  ].sort((a, b) =>
    directMatches.filter(p => p.category === b.name).length -
    directMatches.filter(p => p.category === a.name).length
  );

  let nextGroup = mensGroup;
  let visibleCount = 0;
  categories.forEach(category => {
    const items = products
      .filter(p => p.category === category.name &&
        (activeFilter === "All" || activeFilter === category.name) &&
        (!searchTokens.length || searchRelevance(p) > 0))
      .sort((a, b) => searchRelevance(b) - searchRelevance(a) || sortFn(a, b));
    category.group.hidden = items.length === 0;
    category.grid.innerHTML = items.map((p, i) => buildCardHTML(p, i)).join("");
    document.getElementById(category.count).textContent = `${String(items.length).padStart(2, "0")} Pieces`;
    category.group.parentElement.insertBefore(category.group, nextGroup);
    nextGroup = category.group.nextElementSibling;
    visibleCount += items.length;
  });

  emptyState.hidden = visibleCount !== 0;
  initScrollReveal();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2000);
}

function addToCart(id) {
  if (cart.length === 0) {
    orderCode = String(Math.floor(10000 + Math.random() * 90000));
  }
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });
  renderCart();
  showToast("Added to bag");
}

function changeQuantity(id, change) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== id);
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const hasOnRequest = cart.some(item => {
    const product = products.find(p => p.id === item.id);
    return product && product.price === null;
  });
  const subtotal = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product && product.price !== null ? product.price : 0) * item.quantity;
  }, 0);

  const total = subtotal;

  const subtotalText = hasOnRequest && subtotal > 0 ? `${money(subtotal)} + on request` : (hasOnRequest ? "On request" : money(subtotal));
  const totalText = hasOnRequest && total > 0 ? `${money(total)} + on request` : (hasOnRequest ? "On request" : money(total));

  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerCount").textContent = `(${count})`;
  document.getElementById("orderCodeDisplay").textContent = `#${orderCode}`;
  document.getElementById("cartSubtotal").textContent = subtotalText;
  document.getElementById("cartTotal").textContent = totalText;

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    const priceText = product.price === null ? "Price on request" : money(product.price);
    return `
      <div class="cart-row">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <h3>${product.name}</h3>
          <p>${priceText} &bull; ${product.spec}</p>
          <div class="quantity-control">
            <button data-quantity="${product.id}" data-change="-1" aria-label="Decrease">−</button>
            <span>${item.quantity}</span>
            <button data-quantity="${product.id}" data-change="1" aria-label="Increase">+</button>
          </div>
        </div>
        <button class="remove-item" data-remove="${product.id}" aria-label="Remove">×</button>
      </div>`;
  }).join("");

  const isEmpty = cart.length === 0;
  cartEmpty.classList.toggle("show", isEmpty);
  cartFooter.style.display = isEmpty ? "none" : "block";
  orderCodeBanner.style.display = isEmpty ? "none" : "flex";
}
function openCart() {
  if (!cartDrawer.classList.contains("open")) {
    cartScrollY = window.scrollY;
    document.body.style.setProperty("--cart-scroll-y", `-${cartScrollY}px`);
    document.documentElement.classList.add("cart-open");
    document.body.classList.add("cart-open");
  }
  cartDrawer.classList.add("open");
  overlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}
function closeCart() {
  const wasOpen = cartDrawer.classList.contains("open");
  cartDrawer.classList.remove("open");
  overlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  if (wasOpen) {
    document.documentElement.classList.remove("cart-open");
    document.body.classList.remove("cart-open");
    document.body.style.removeProperty("--cart-scroll-y");
    window.scrollTo(0, cartScrollY);
  }
}

document.getElementById("filterList").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
  renderProducts();
});

document.getElementById("sortSelect").addEventListener("change", renderProducts);

document.getElementById("catalogue").addEventListener("click", event => {
  const imageToggle = event.target.closest("[data-image-toggle]");
  if (imageToggle) {
    const imageWrap = imageToggle.closest(".product-image-wrap");
    const showingCard = imageWrap.classList.toggle("show-product-card");
    imageToggle.setAttribute("aria-pressed", String(showingCard));
    imageToggle.textContent = showingCard ? "View photo" : "View card";
    imageToggle.setAttribute("aria-label", `View ${showingCard ? "product photo" : "product card"} for ${imageWrap.nextElementSibling.querySelector(".product-name").textContent}`);
    imageWrap.querySelector(".product-image-primary").setAttribute("aria-hidden", String(showingCard));
    imageWrap.querySelector(".product-image-secondary").setAttribute("aria-hidden", String(!showingCard));
    return;
  }

  const button = event.target.closest("[data-add]");
  if (button) {
    addToCart(Number(button.dataset.add));
    openCart();
  }
});

cartItems.addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) changeQuantity(Number(quantityButton.dataset.quantity), Number(quantityButton.dataset.change));
  if (removeButton) removeFromCart(Number(removeButton.dataset.remove));
});

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", event => { if (event.key === "Escape") closeCart(); });

document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchPanel").classList.toggle("open");
  document.getElementById("searchInput").focus();
});
document.getElementById("closeSearch").addEventListener("click", () => {
  document.getElementById("searchPanel").classList.remove("open");
  document.getElementById("searchInput").value = "";
  searchTerm = "";
  document.body.classList.remove("search-active");
  renderProducts();
});
document.getElementById("searchInput").addEventListener("input", event => {
  const wasSearchActive = document.body.classList.contains("search-active");
  searchTerm = event.target.value;
  const hasSearchTerm = searchTerm.trim().length > 0;
  document.body.classList.toggle("search-active", hasSearchTerm);
  activeFilter = "All";
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === "All"));
  renderProducts();
  if (hasSearchTerm && !wasSearchActive) {
    document.getElementById("catalogue").scrollIntoView({ block: "start" });
  }
});

document.getElementById("mobileMenuButton").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open"));
});

const stickyHeader = document.querySelector(".site-header");
const updateStickyHeader = () => stickyHeader.classList.toggle("is-scrolled", window.scrollY > 0);
window.addEventListener("scroll", updateStickyHeader, { passive: true });
updateStickyHeader();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("contactStatus").textContent = "Note received — our studio will reply shortly.";
  event.target.reset();
});

const cornerLogo = document.querySelector(".corner-logo");
const footer = document.querySelector(".site-footer");

if (cornerLogo && footer) {
  const footerObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      cornerLogo.classList.toggle("is-at-footer", entry.isIntersecting);
    });
  }, { threshold: 0.05 });
  footerObserver.observe(footer);
}

document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  if (cart.length === 0) return;

  const customerFields = {
    name: document.getElementById("customerName"),
    state: document.getElementById("customerState"),
    city: document.getElementById("customerCity"),
    address: document.getElementById("customerAddress"),
    pincode: document.getElementById("customerPincode")
  };
  const missingField = Object.values(customerFields).find(field => !field.value.trim());
  if (missingField) {
    missingField.setCustomValidity("Please fill out this field.");
    missingField.reportValidity();
    return;
  }
  Object.values(customerFields).forEach(field => field.setCustomValidity(""));

  const customer = Object.fromEntries(
    Object.entries(customerFields).map(([key, field]) => [key, field.value.trim()])
  );
  const hasOnRequest = cart.some(item => {
    const product = products.find(p => p.id === item.id);
    return product && product.price === null;
  });
  const subtotal = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product && product.price !== null ? product.price : 0) * item.quantity;
  }, 0);
  const total = subtotal;

  const formatRs = value => `${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(value)} Rs`;
  const formatSpec = spec => spec.replace(/\s*[•·]\s*/g, " ").replace(/\s+/g, " ").trim();
  const formatTotalAmount = amount => hasOnRequest && amount > 0 ? `${formatRs(amount)} + on request` : (hasOnRequest ? "On request" : formatRs(amount));

  const itemLines = cart.flatMap((item, i) => {
    const product = products.find(p => p.id === item.id);
    const rateText = product.price === null ? "On request" : formatRs(product.price * item.quantity);
    return [
      `${i + 1}. *${product.name}*`,
      `(_${formatSpec(product.spec)}_) *x${item.quantity}*`,
      `RATE : *${rateText}*`,
      ""
    ];
  });

  const message = [
    `*LYTO ORDER #${orderCode}*`,
    "",
    ...itemLines,
    `*Subtotal:* *${formatTotalAmount(subtotal)}*`,
    `*Total:* *${formatTotalAmount(total)}*`,
    `*Name:* ${customer.name}`,
    `*State:* ${customer.state}`,
    `*City:* ${customer.city}`,
    `*Address:* ${customer.address}`,
    `*Pincode:* ${customer.pincode}`
  ].join("\n");

  window.open(`https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank");
});
document.querySelectorAll("#checkoutForm [required]").forEach(field => {
  field.addEventListener("input", () => field.setCustomValidity(""));
});
document.getElementById("continueShopping").addEventListener("click", closeCart);

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal:not(.is-visible)");
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );
  elements.forEach(el => observer.observe(el));
}

function initHeroSlideshow() {
  const slides = Array.from(document.querySelectorAll(".hero-image"));
  if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let activeIndex = 0;
  window.setInterval(() => {
    slides[activeIndex].classList.remove("is-active");
    slides[activeIndex].setAttribute("aria-hidden", "true");
    activeIndex = (activeIndex + 1) % slides.length;
    slides[activeIndex].classList.add("is-active");
    slides[activeIndex].setAttribute("aria-hidden", "false");
  }, 3000);
}

renderProducts();
renderCart();
initScrollReveal();
initHeroSlideshow();