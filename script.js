/* ==========================================================================
   ByteForge Hardware - Storefront JavaScript (script.js)
   Beginner-friendly vanilla JS using taught class concepts:
   let/const, arrays, objects, for loops, functions, DOM manipulation,
   onclick/onkeyup/onsubmit events, localStorage, and JSON.
   ========================================================================== */

/* Product catalog array: stores all 11 ByteForge hardware products,
   their category, badge label, price, stock, image, description, and specs. */
const products = [
  {
    id: 1,
    name: "RTX 4070 Super 12GB",
    category: "gpu",
    badge: "GPU",
    price: 599,
    stock: "In Stock (8 units)",
    image: "images/rtx-4070-super.jpg",
    summary: "12GB GDDR6X, 7168 CUDA cores, triple-fan heatsink, 220W TDP, HDMI 2.1a & 3x DisplayPort 1.4a.",
    description: "Built for high-refresh 1440p gaming and 3D rendering workloads. Features Ada Lovelace architecture, DLSS 3 frame generation, a reinforced metal backplate, and a quiet triple-fan cooling assembly.",
    specs: [
      ["Memory", "12 GB GDDR6X (192-bit)"],
      ["CUDA Cores", "7,168 Cores"],
      ["Cooling", "Triple-Fan Axial Heatsink"],
      ["Power Draw (TDP)", "220W (650W PSU Recommended)"],
      ["Display Outputs", "1x HDMI 2.1a, 3x DisplayPort 1.4a"],
      ["Warranty", "2-Year Direct ByteForge Warranty"]
    ]
  },
  {
    id: 2,
    name: "ProCell 72Wh Laptop Battery",
    category: "gpu",
    badge: "Laptop Battery",
    price: 58,
    stock: "In Stock (15 units)",
    image: "images/laptop-battery.jpg",
    summary: "11.55V 6-cell Li-ion replacement battery with over-charge protection chip and 800+ cycle rating.",
    description: "OEM-grade 6-cell lithium-ion replacement battery engineered for workstation and ultrabook laptops. Stress-tested for voltage stability, thermal safety, and long cycle life.",
    specs: [
      ["Capacity", "72Wh / 6-Cell Li-ion"],
      ["Voltage", "11.55V"],
      ["Safety Chip", "Over-Charge & Short-Circuit Protection"],
      ["Rated Lifespan", "800+ Charge Cycles"],
      ["Included Tools", "Precision Screwdriver + Pry Tool"],
      ["Warranty", "2-Year Direct ByteForge Warranty"]
    ]
  },
  {
    id: 3,
    name: "AeroBlade Laptop Cooling Fan",
    category: "gpu",
    badge: "Cooling",
    price: 29,
    stock: "In Stock (22 units)",
    image: "images/laptop-cooling-fan.jpg",
    summary: "4-pin PWM 5V replacement blower fan with fluid-dynamic bearing for ultra-quiet thermal exhaust.",
    description: "Direct-fit replacement CPU/GPU blower fan designed to eliminate thermal throttling and noisy bearings in modern thin-and-light laptops.",
    specs: [
      ["Connector", "4-Pin PWM Header"],
      ["Operating Voltage", "5V DC / 0.5A"],
      ["Bearing Type", "Fluid-Dynamic Bearing (FDB)"],
      ["Noise Level", "21 dBA Max"],
      ["Blade Material", "High-Density Polymer"],
      ["Warranty", "2-Year Direct ByteForge Warranty"]
    ]
  },
  {
    id: 4,
    name: "ForgeDrive 2TB Gen4 NVMe",
    category: "storage",
    badge: "NVMe SSD",
    price: 149,
    stock: "In Stock (14 units)",
    image: "images/nvme-ssd.jpg",
    summary: "M.2 2280 PCIe 4.0 x4, 7,400 MB/s read, 6,800 MB/s write, DRAM cache, 1,200 TBW endurance.",
    description: "Flagship M.2 NVMe solid-state drive built for lightning-fast OS boot times, 4K video editing, and zero-stutter open-world game loading. Includes a slim graphene heat spreader.",
    specs: [
      ["Capacity", "2 TB"],
      ["Form Factor", "M.2 2280"],
      ["Interface", "PCIe Gen4 x4 NVMe 2.0"],
      ["Sequential Read / Write", "7,400 MB/s / 6,800 MB/s"],
      ["Endurance", "1,200 TBW with DRAM Cache"],
      ["Warranty", "2-Year Direct ByteForge Warranty"]
    ]
  },
  {
    id: 5,
    name: "VaultSpin 4TB 3.5\" HDD",
    category: "storage",
    badge: "Internal HDD",
    price: 94,
    stock: "In Stock (10 units)",
    image: "images/internal-hdd.jpg",
    summary: "4TB SATA III 6Gb/s internal hard drive, 7,200 RPM, 256MB cache, CMR recording for reliable archives.",
    description: "High-capacity 3.5-inch internal mechanical hard drive using Conventional Magnetic Recording (CMR) for consistent write speeds, cold backups, and home NAS builds.",
    specs: [
      ["Capacity", "4 TB"],
      ["Form Factor", "3.5-Inch Internal"],
      ["Interface", "SATA III 6 Gb/s"],
      ["Spindle Speed", "7,200 RPM"],
      ["Cache / Recording", "256 MB Cache / CMR"],
      ["Warranty", "2-Year Direct ByteForge Warranty"]
    ]
  },
  {
    id: 6,
    name: "VoltDDR5 32GB (2x16GB) Kit",
    category: "storage",
    badge: "DDR5 RAM",
    price: 119,
    stock: "In Stock (9 units)",
    image: "images/ddr5-ram.jpg",
    summary: "6000 MT/s CL30-36-36-76 timings, anodized aluminum heatspreaders, XMP 3.0 & EXPO ready.",
    description: "Matched dual-channel 32GB DDR5 desktop memory kit tuned for low latency on both Intel and AMD AM5 platforms. Tested for stability under sustained multi-tasking.",
    specs: [
      ["Capacity", "32 GB (2 x 16 GB Dual Channel)"],
      ["Speed", "6000 MT/s (PC5-48000)"],
      ["Timings", "CL30-36-36-76 at 1.35V"],
      ["Profiles", "Intel XMP 3.0 & AMD EXPO"],
      ["Heatspreader", "Anodized Matte Slate Aluminum"],
      ["Warranty", "2-Year Direct ByteForge Warranty"]
    ]
  },
  {
    id: 7,
    name: "PulseWing Pro Wireless Mouse",
    category: "peripherals",
    badge: "Gaming Mouse",
    price: 79,
    stock: "In Stock (18 units)",
    image: "images/gaming-mouse.jpg",
    summary: "54g ultralight shell, 26,000 DPI optical sensor, 2.4GHz 1000Hz dongle, and 80-hour USB-C battery.",
    description: "Competition-grade ultralight wireless mouse featuring crisp optical micro-switches, virgin PTFE skates, and lag-free 2.4GHz wireless connectivity.",
    specs: [
      ["Weight", "54 Grams"],
      ["Sensor", "26,000 DPI Optical Sensor"],
      ["Polling Rate", "1,000 Hz (1 ms Wireless)"],
      ["Battery Life", "Up to 80 Hours (USB-C Fast Charge)"],
      ["Switches", "Optical Micro-Switches (90M Clicks)"],
      ["Warranty", "2-Year Direct ByteForge Warranty"]
    ]
  },
  {
    id: 8,
    name: "ClarityCam 4K Ultra-HD",
    category: "peripherals",
    badge: "4K Webcam",
    price: 129,
    stock: "In Stock (6 units)",
    image: "images/webcam-4k.jpg",
    summary: "3840x2160 at 30fps / 1080p at 60fps, Sony STARVIS sensor, dual stereo mics, USB-C privacy shutter.",
    description: "Studio-clarity 4K streaming and conferencing webcam with HDR exposure balancing, fast phase-detection autofocus, and a built-in magnetic privacy shutter.",
    specs: [
      ["Resolution", "4K 30fps / 1080p 60fps"],
      ["Image Sensor", "Sony STARVIS Low-Light Sensor"],
      ["Microphones", "Dual Noise-Canceling Stereo Mics"],
      ["Connection", "USB-C to USB-A / USB-C Cable"],
      ["Mounting", "Monitor Clip + 1/4-Inch Tripod Thread"],
      ["Warranty", "2-Year Direct ByteForge Warranty"]
    ]
  },
  {
    id: 9,
    name: "StreamLite 1080p Webcam",
    category: "peripherals",
    badge: "1080p Webcam",
    price: 54,
    stock: "In Stock (19 units)",
    image: "images/webcam-1080p.jpg",
    summary: "Full HD 1080p at 60fps, wide 90-degree glass lens, auto low-light correction, universal clip mount.",
    description: "Reliable Full HD 60fps webcam designed for online classes, daily video meetings, and starter streaming setups with plug-and-play USB setup.",
    specs: [
      ["Resolution", "1920 x 1080 at 60 fps"],
      ["Field of View", "90-Degree Wide Glass Lens"],
      ["Focus Type", "Fixed-Focus Crisp Framing"],
      ["Connection", "USB 2.0 Plug-and-Play (1.8m Cable)"],
      ["Compatibility", "Windows, macOS, Linux"],
      ["Warranty", "2-Year Direct ByteForge Warranty"]
    ]
  },
  {
    id: 10,
    name: "ByteVault 1TB SATA III SSD",
    category: "storage",
    badge: "SATA SSD",
    price: 79,
    stock: "In Stock (16 units)",
    image: "images/sata-ssd.png",
    summary: "2.5-inch SATA III 6Gb/s SSD, 550 MB/s read, 520 MB/s write, ultra-low 2W-4W draw for laptop upgrades.",
    description: "Reliable 2.5-inch SATA III solid-state drive built for legacy laptop upgrades, silent secondary game libraries, and rapid boot conversions from older mechanical drives.",
    specs: [
      ["Sequential Read / Write", "550 / 520 MB/s"],
      ["Capacity", "1 TB"],
      ["Form Factor", "2.5-Inch SATA III (6 Gb/s)"],
      ["Power Draw", "2W - 4W"],
      ["Best Use Case", "Legacy Laptop Upgrades & Secondary Game Library"],
      ["Warranty", "2-Year Direct ByteForge Warranty"]
    ]
  },
  {
    id: 11,
    name: "RTX 4060 8GB",
    category: "gpu",
    badge: "GPU",
    price: 299,
    stock: "In Stock (11 units)",
    image: "images/rtx-4060.jpg",
    summary: "8GB GDDR6, 272 GB/s bandwidth, compact dual-fan cooler, 115W TDP, ideal for 1080p esports & SFF builds.",
    description: "Power-efficient Ada Lovelace graphics card engineered for high-FPS 1080p esports and compact small-form-factor (SFF) PC builds with DLSS 3 frame generation.",
    specs: [
      ["Memory", "8 GB GDDR6"],
      ["Memory Bandwidth", "272 GB/s Bandwidth"],
      ["Cooling", "Compact Dual-Fan Cooler"],
      ["Power Draw (TDP)", "115W TDP (550W PSU Recommended)"],
      ["Display Outputs", "1x HDMI 2.1a, 3x DisplayPort 1.4a"],
      ["Warranty", "2-Year Direct ByteForge Warranty"]
    ]
  }
];

/* Track active catalog category and applied promo discount */
let currentCategory = "all";
let appliedDiscount = 0;

/* Reads the shopping cart array from browser localStorage using JSON.parse(). */
function getCart() {
  let saved = localStorage.getItem("byteforge_cart");
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

/* Saves the shopping cart array to localStorage as text using JSON.stringify(). */
function saveCart(cart) {
  localStorage.setItem("byteforge_cart", JSON.stringify(cart));
}

/* Reads the saved wishlist product IDs array from localStorage. */
function getWishlist() {
  let saved = localStorage.getItem("byteforge_wishlist");
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

/* Saves the wishlist product IDs array to localStorage. */
function saveWishlist(list) {
  localStorage.setItem("byteforge_wishlist", JSON.stringify(list));
}

/* Searches the products array with a for loop and returns the matching product object. */
function findProductById(productId) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === productId) {
      return products[i];
    }
  }
  return null;
}

/* Checks whether a product ID is currently saved in the user's wishlist. */
function isWishlisted(productId) {
  let list = getWishlist();
  for (let i = 0; i < list.length; i++) {
    if (list[i] === productId) {
      return true;
    }
  }
  return false;
}

/* Updates the Cart (N) count in the navbar and Wishlist (N) count if on products.html. */
function updateCartBadge() {
  let cart = getCart();
  let totalItems = 0;
  for (let i = 0; i < cart.length; i++) {
    totalItems = totalItems + cart[i].quantity;
  }

  let badge = document.getElementById("cart-count");
  if (badge) {
    badge.textContent = totalItems;
  }

  let wishBadge = document.getElementById("wishlist-count");
  if (wishBadge) {
    wishBadge.textContent = getWishlist().length;
  }
}

/* Shows a temporary feedback banner at the bottom-right when an item is added. */
function showToast(message) {
  let toast = document.getElementById("toast-banner");
  if (!toast) {
    return;
  }
  toast.textContent = message;
  toast.style.display = "block";
  setTimeout(function () {
    toast.style.display = "none";
  }, 2500);
}

/* Adds a product (with optional quantity) to the cart array and saves to localStorage. */
function addToCart(productId, qty) {
  let amount = 1;
  if (qty && qty > 0) {
    amount = qty;
  }

  let product = findProductById(productId);
  if (!product) {
    return;
  }

  let cart = getCart();
  let found = false;

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      cart[i].quantity = cart[i].quantity + amount;
      found = true;
    }
  }

  if (!found) {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: amount
    });
  }

  saveCart(cart);
  updateCartBadge();
  showToast(product.name + " added to your cart!");
}

/* Adds or removes a product ID from the wishlist and updates the screen. */
function toggleWishlist(productId) {
  let list = getWishlist();
  let foundIndex = -1;

  for (let i = 0; i < list.length; i++) {
    if (list[i] === productId) {
      foundIndex = i;
    }
  }

  let product = findProductById(productId);
  if (foundIndex !== -1) {
    list.splice(foundIndex, 1);
    saveWishlist(list);
    if (product) {
      showToast(product.name + " removed from wishlist.");
    }
  } else {
    list.push(productId);
    saveWishlist(list);
    if (product) {
      showToast(product.name + " saved to wishlist!");
    }
  }

  updateCartBadge();

  if (document.getElementById("product-grid")) {
    let searchInput = document.getElementById("search-input");
    let query = searchInput ? searchInput.value : "";
    displayProducts(currentCategory, query);
  }
  if (document.getElementById("detail-wishlist-btn")) {
    updateDetailWishlistButton(productId);
  }
  updateFeaturedWishlistButtons();
}

/* Updates wishlist button labels on index.html featured product cards. */
function updateFeaturedWishlistButtons() {
  let buttons = document.querySelectorAll('[id^="feat-wish-"]');
  for (let i = 0; i < buttons.length; i++) {
    let btn = buttons[i];
    let productId = parseInt(btn.id.replace("feat-wish-", ""), 10);
    if (isWishlisted(productId)) {
      btn.textContent = "Saved";
      btn.className = "wishlist-btn saved";
    } else {
      btn.textContent = "Save";
      btn.className = "wishlist-btn";
    }
  }
}

/* Saves the clicked category from index.html and opens products.html filtered to it. */
function goToCategory(category) {
  localStorage.setItem("byteforge_category", category);
  window.location.href = "products.html";
}

/* Saves the clicked product ID and opens product-details.html. */
function viewProduct(productId) {
  localStorage.setItem("byteforge_selected_product", productId);
  window.location.href = "product-details.html";
}

/* Renders filtered/searched product cards into #product-grid on products.html. */
function displayProducts(category, searchText) {
  let grid = document.getElementById("product-grid");
  if (!grid) {
    return;
  }

  let query = "";
  if (searchText) {
    query = searchText.trim().toLowerCase();
  }

  let html = "";
  let matchCount = 0;

  for (let i = 0; i < products.length; i++) {
    let item = products[i];

    let categoryMatch = false;
    if (category === "all") {
      categoryMatch = true;
    } else if (category === "wishlist") {
      categoryMatch = isWishlisted(item.id);
    } else if (item.category === category) {
      categoryMatch = true;
    }

    let nameLower = item.name.toLowerCase();
    let badgeLower = item.badge.toLowerCase();
    let searchMatch = (query === "" || nameLower.indexOf(query) !== -1 || badgeLower.indexOf(query) !== -1);

    if (categoryMatch && searchMatch) {
      matchCount = matchCount + 1;
      let wishClass = isWishlisted(item.id) ? "wishlist-btn saved" : "wishlist-btn";
      let wishLabel = isWishlisted(item.id) ? "Saved" : "Save";

      html = html +
        '<article class="product-card">' +
          '<span class="card-badge">' + item.badge + '</span>' +
          '<button type="button" class="' + wishClass + '" onclick="toggleWishlist(' + item.id + ')">' + wishLabel + '</button>' +
          '<img src="' + item.image + '" alt="' + item.name + '" class="product-img">' +
          '<div class="product-card-body">' +
            '<h3>' + item.name + '</h3>' +
            '<p class="stock-text">' + item.stock + '</p>' +
            '<p class="product-specs">' + item.summary + '</p>' +
            '<div class="product-footer">' +
              '<span class="price-tag">$' + item.price.toFixed(2) + '</span>' +
              '<div class="card-actions">' +
                '<button type="button" class="btn-secondary btn-sm" onclick="viewProduct(' + item.id + ')">Details</button>' +
                '<button type="button" class="btn-primary btn-sm" onclick="addToCart(' + item.id + ')">Add to Cart</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>';
    }
  }

  if (category === "all" && query === "") {
    html = html +
      '<article class="product-card custom-order-card">' +
        '<span class="card-badge">CUSTOM ORDER</span>' +
        '<div class="custom-order-visual" aria-hidden="true">' +
          '<div class="custom-order-icon">+</div>' +
          '<span class="custom-order-visual-label">BUILD DESK // SPECIAL SOURCING</span>' +
        '</div>' +
        '<div class="product-card-body">' +
          '<h3>Need a Specific Part?</h3>' +
          '<p class="stock-text custom-order-tag">Custom Sourcing &bull; 24h Quote</p>' +
          '<p class="product-specs">Looking for an unlisted GPU, laptop replacement part, or compatibility-checked build component? Reserve or request it directly from our technicians.</p>' +
          '<div class="product-footer">' +
            '<span class="custom-order-meta">CUSTOM INQUIRY</span>' +
            '<a href="order.html" class="btn-primary btn-sm">Request Part &#8594;</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  if (matchCount === 0) {
    let requestCta = "";
    if (category !== "wishlist") {
      requestCta = '<p style="margin-top: 14px;"><a href="order.html" class="btn-primary btn-sm">Request a Custom Part &#8594;</a></p>';
    }
    html = '<div class="empty-cart-box"><h3>No matching hardware found</h3><p>Try clearing your search text or selecting "All Products".</p>' + requestCta + '</div>';
  }

  grid.innerHTML = html;

  let countLabel = document.getElementById("product-result-count");
  if (countLabel) {
    countLabel.textContent = "Showing " + matchCount + " product(s)";
  }
}

/* Handles category filter button clicks on products.html and highlights the active button. */
function filterProducts(category, clickedButton) {
  currentCategory = category;

  let buttons = document.querySelectorAll(".filter-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].className = "filter-btn";
  }
  if (clickedButton) {
    clickedButton.className = "filter-btn active";
  }

  let searchInput = document.getElementById("search-input");
  let query = searchInput ? searchInput.value : "";
  displayProducts(currentCategory, query);
}

/* Filters the product grid live as the user types in the search bar. */
function searchProducts() {
  let searchInput = document.getElementById("search-input");
  let query = searchInput ? searchInput.value : "";
  displayProducts(currentCategory, query);
}

/* Updates the Save/Saved wishlist button state on product-details.html. */
function updateDetailWishlistButton(productId) {
  let wishBtn = document.getElementById("detail-wishlist-btn");
  if (!wishBtn) {
    return;
  }
  if (isWishlisted(productId)) {
    wishBtn.textContent = "Saved in Wishlist";
    wishBtn.className = "btn-secondary btn-saved-active";
  } else {
    wishBtn.textContent = "Save to Wishlist";
    wishBtn.className = "btn-secondary";
  }
}

/* Populates product-details.html with the selected product's image, specs, and price. */
function renderProductDetails() {
  let nameEl = document.getElementById("detail-name");
  if (!nameEl) {
    return;
  }

  let savedId = localStorage.getItem("byteforge_selected_product");
  let productId = savedId ? Number(savedId) : 1;
  let product = findProductById(productId);
  if (!product) {
    product = products[0];
  }

  document.getElementById("detail-image").src = product.image;
  document.getElementById("detail-image").alt = product.name;
  document.getElementById("detail-badge").textContent = product.badge;
  document.getElementById("detail-name").textContent = product.name;
  document.getElementById("detail-price").textContent = "$" + product.price.toFixed(2);
  document.getElementById("detail-stock").textContent = product.stock;
  document.getElementById("detail-description").textContent = product.description;

  let specsBody = document.getElementById("detail-specs-body");
  let rowsHtml = "";
  for (let i = 0; i < product.specs.length; i++) {
    rowsHtml = rowsHtml +
      "<tr>" +
        "<th>" + product.specs[i][0] + "</th>" +
        "<td>" + product.specs[i][1] + "</td>" +
      "</tr>";
  }
  specsBody.innerHTML = rowsHtml;

  let addBtn = document.getElementById("detail-add-btn");
  addBtn.setAttribute("onclick", "addToCartFromDetails(" + product.id + ")");

  let wishBtn = document.getElementById("detail-wishlist-btn");
  wishBtn.setAttribute("onclick", "toggleWishlist(" + product.id + ")");
  updateDetailWishlistButton(product.id);
}

/* Reads the quantity input on product-details.html and adds that amount to the cart. */
function addToCartFromDetails(productId) {
  let qtyInput = document.getElementById("detail-qty");
  let qty = Number(qtyInput.value);
  if (isNaN(qty) || qty < 1) {
    qty = 1;
    qtyInput.value = 1;
  }
  addToCart(productId, qty);
}

/* Increases or decreases a cart item's quantity, removing it if quantity drops to 0. */
function changeQuantity(productId, delta) {
  let cart = getCart();
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      cart[i].quantity = cart[i].quantity + delta;
      if (cart[i].quantity <= 0) {
        cart.splice(i, 1);
      }
      break;
    }
  }
  saveCart(cart);
  updateCartBadge();
  renderCart();
}

/* Removes one item completely from the shopping cart. */
function removeFromCart(productId) {
  let cart = getCart();
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      cart.splice(i, 1);
      break;
    }
  }
  saveCart(cart);
  updateCartBadge();
  renderCart();
}

/* Empties the entire shopping cart after asking the user to confirm. */
function clearCart() {
  if (confirm("Are you sure you want to empty your shopping cart?")) {
    saveCart([]);
    appliedDiscount = 0;
    updateCartBadge();
    renderCart();
  }
}

/* Checks the promo code input (BYTE20 = 20% off) and recalculates cart totals. */
function applyPromoCode() {
  let input = document.getElementById("promo-input");
  let msg = document.getElementById("promo-message");
  let code = input.value.trim().toUpperCase();

  if (code === "BYTE20") {
    appliedDiscount = 0.20;
    msg.textContent = "Promo code BYTE20 applied! 20% discount added.";
    msg.className = "status-message status-success";
  } else {
    appliedDiscount = 0;
    msg.textContent = "Invalid promo code. Use BYTE20 for 20% off.";
    msg.className = "status-message status-error";
  }

  renderCart();
}

/* Renders all selected cart items, subtotals, discount, and grand total on cart.html. */
function renderCart() {
  let tbody = document.getElementById("cart-items-body");
  if (!tbody) {
    return;
  }

  let cart = getCart();
  let emptyBox = document.getElementById("empty-cart-box");
  let cartContent = document.getElementById("cart-content");

  if (cart.length === 0) {
    emptyBox.style.display = "block";
    cartContent.style.display = "none";
    return;
  }

  emptyBox.style.display = "none";
  cartContent.style.display = "block";

  let rowsHtml = "";
  let subtotal = 0;

  for (let i = 0; i < cart.length; i++) {
    let item = cart[i];
    let itemTotal = item.price * item.quantity;
    subtotal = subtotal + itemTotal;

    rowsHtml = rowsHtml +
      "<tr>" +
        "<td>" +
          '<div class="cart-item-info">' +
            '<img src="' + item.image + '" alt="' + item.name + '" class="cart-thumb">' +
            "<strong>" + item.name + "</strong>" +
          "</div>" +
        "</td>" +
        "<td>$" + item.price.toFixed(2) + "</td>" +
        "<td>" +
          '<div class="qty-controls">' +
            '<button type="button" class="qty-btn" onclick="changeQuantity(' + item.id + ', -1)">-</button>' +
            '<span class="qty-value">' + item.quantity + "</span>" +
            '<button type="button" class="qty-btn" onclick="changeQuantity(' + item.id + ', 1)">+</button>' +
          "</div>" +
        "</td>" +
        "<td><strong>$" + itemTotal.toFixed(2) + "</strong></td>" +
        "<td>" +
          '<button type="button" class="btn-danger" onclick="removeFromCart(' + item.id + ')">Remove</button>' +
        "</td>" +
      "</tr>";
  }

  tbody.innerHTML = rowsHtml;

  let discountAmount = subtotal * appliedDiscount;
  let grandTotal = subtotal - discountAmount;

  document.getElementById("cart-subtotal").textContent = "$" + subtotal.toFixed(2);
  document.getElementById("cart-discount").textContent = "-$" + discountAmount.toFixed(2);
  document.getElementById("cart-total").textContent = "$" + grandTotal.toFixed(2);
}

/* Validates the checkout form on cart.html and shows an order confirmation message. */
function validateCheckout() {
  let cart = getCart();
  let statusBox = document.getElementById("checkout-message");

  if (cart.length === 0) {
    statusBox.textContent = "Your cart is empty. Please add a product before checking out.";
    statusBox.className = "status-message status-error";
    return false;
  }

  let name = document.getElementById("checkout-name").value.trim();
  let email = document.getElementById("checkout-email").value.trim();
  let address = document.getElementById("checkout-address").value.trim();
  let payment = document.querySelector('input[name="payment_method"]:checked');

  if (name === "" || email === "" || address === "") {
    statusBox.textContent = "Please fill in your full name, email, and shipping address.";
    statusBox.className = "status-message status-error";
    return false;
  }

  if (email.indexOf("@") === -1) {
    statusBox.textContent = "Please enter a valid email address containing '@'.";
    statusBox.className = "status-message status-error";
    return false;
  }

  if (!payment) {
    statusBox.textContent = "Please select a payment method.";
    statusBox.className = "status-message status-error";
    return false;
  }

  let totalText = document.getElementById("cart-total").textContent;
  let orderNumber = "BF-" + Math.floor(10000 + Math.random() * 90000);

  alert("Thank you, " + name + "! Your ByteForge order " + orderNumber + " (" + totalText + ") has been placed.");

  saveCart([]);
  appliedDiscount = 0;
  updateCartBadge();
  renderCart();

  let orderConfirm = document.getElementById("order-confirmed-box");
  if (orderConfirm) {
    orderConfirm.style.display = "block";
    orderConfirm.innerHTML =
      "<h3>Order Confirmed: " + orderNumber + "</h3>" +
      "<p>Thank you, <strong>" + name + "</strong>! A receipt for <strong>" + totalText +
      "</strong> (" + payment.value + ") has been sent to <strong>" + email + "</strong>.</p>";
  }

  return false;
}

/* Validates the customer support inquiry form on contact.html. */
function validateContactForm() {
  let name = document.getElementById("contact-name").value.trim();
  let email = document.getElementById("contact-email").value.trim();
  let message = document.getElementById("contact-message").value.trim();
  let statusBox = document.getElementById("contact-status");

  if (name === "" || email === "" || message === "") {
    statusBox.textContent = "Please complete your name, email, and message before submitting.";
    statusBox.className = "status-message status-error";
    return false;
  }

  if (email.indexOf("@") === -1) {
    statusBox.textContent = "Please enter a valid email address.";
    statusBox.className = "status-message status-error";
    return false;
  }

  statusBox.textContent = "Thank you, " + name + "! Our ByteForge support team will reply to " + email + " within 24 hours.";
  statusBox.className = "status-message status-success";

  document.getElementById("contact-name").value = "";
  document.getElementById("contact-email").value = "";
  document.getElementById("contact-message").value = "";
  return false;
}

/* Validates the custom part inquiry form on order.html without reloading the page. */
function validateOrderForm() {
  let name = document.getElementById("full-name").value.trim();
  let email = document.getElementById("email").value.trim();
  let component = document.getElementById("component-select").value;
  let qty = document.getElementById("quantity").value;
  let statusBox = document.getElementById("order-status");

  if (name === "" || email === "") {
    statusBox.textContent = "Please enter both your Full Name and Email Address.";
    statusBox.className = "status-message status-error";
    return false;
  }

  if (email.indexOf("@") === -1) {
    statusBox.textContent = "Please enter a valid email address.";
    statusBox.className = "status-message status-error";
    return false;
  }

  statusBox.textContent = "Reservation request submitted for " + qty + "x " + component.toUpperCase() + ". Our technicians will contact " + email + " shortly.";
  statusBox.className = "status-message status-success";
  return false;
}

/* Runs automatically when any page finishes loading to set badges and dynamic views. */
function initPage() {
  updateCartBadge();
  updateFeaturedWishlistButtons();

  if (document.getElementById("product-grid")) {
    let savedCat = localStorage.getItem("byteforge_category");
    let startCategory = "all";
    if (savedCat) {
      startCategory = savedCat;
      localStorage.removeItem("byteforge_category");
    }

    currentCategory = startCategory;
    let btnId = "filter-" + startCategory;
    let activeBtn = document.getElementById(btnId);
    if (activeBtn) {
      let buttons = document.querySelectorAll(".filter-btn");
      for (let i = 0; i < buttons.length; i++) {
        buttons[i].className = "filter-btn";
      }
      activeBtn.className = "filter-btn active";
    }

    displayProducts(startCategory, "");
  }

  if (document.getElementById("detail-name")) {
    renderProductDetails();
  }

  if (document.getElementById("cart-items-body")) {
    renderCart();
  }
}

initPage();
