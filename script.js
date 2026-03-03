const STORAGE_KEYS = {
  products: "ison3d_products",
  homeContent: "ison3d_home_content",
  orderForm: "ison3d_order_form_config",
  orders: "ison3d_order_submissions",
  groupChat: "ison3d_group_chat",
  adminRequests: "ison3d_admin_requests",
  adminAuth: "ison3d_admin_authenticated"
};

const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "ison3d123"
};

const DEFAULT_PRODUCTS = [
  {
    id: "p1",
    name: "Precision Gear Set",
    price: 34.99,
    rating: 4.8,
    size: "Small, Medium",
    extraInfo: "Best for test rigs and mechanical prototypes.",
    image: "images/products/precision-gear.jpg"
  },
  {
    id: "p2",
    name: "Drone Arm Pair",
    price: 42.5,
    rating: 4.7,
    size: "Medium, Large",
    extraInfo: "Impact-resistant design for quad builds.",
    image: "images/products/drone-arm.jpg"
  },
  {
    id: "p3",
    name: "Controller Shell",
    price: 58.0,
    rating: 4.9,
    size: "Small, Medium, Large",
    extraInfo: "Snap-fit shell with smooth edge finishing.",
    image: "images/products/controller-shell.jpg"
  },
  {
    id: "p4",
    name: "Prototype Enclosure",
    price: 67.25,
    rating: 4.6,
    size: "Medium, Large",
    extraInfo: "Clean panel fit for electronics projects.",
    image: "images/products/prototype-enclosure.jpg"
  },
  {
    id: "p5",
    name: "Mini Terrain Pack",
    price: 26.75,
    rating: 4.5,
    size: "Small",
    extraInfo: "High-detail mini scenery print set.",
    image: "images/products/mini-terrain.jpg"
  },
  {
    id: "p6",
    name: "Mounting Bracket Kit",
    price: 31.2,
    rating: 4.7,
    size: "Small, Medium",
    extraInfo: "Functional brackets for quick installs.",
    image: "images/products/bracket-kit.jpg"
  }
];

const DEFAULT_ORDER_FORM_CONFIG = {
  fields: [
    { id: "customerName", label: "Your Name", type: "text", required: true },
    { id: "product", label: "Product", type: "product", required: true },
    { id: "quantity", label: "Quantity", type: "number", required: true, min: 1, defaultValue: 1 },
    {
      id: "size",
      label: "Size (if available)",
      type: "select",
      required: false,
      options: ["Small", "Medium", "Large"]
    },
    {
      id: "extraInfo",
      label: "Extra Info",
      type: "textarea",
      required: false,
      placeholder: "Color, deadline, file notes, or special print instructions"
    }
  ]
};

const DEFAULT_HOME_CONTENT = {
  eyebrow: "Precision 3D Printing",
  headingPrefix: "Build Better Parts with",
  headingAccent: "ISON 3D",
  subtext:
    "From one-off prototypes to small production runs, we deliver clean, accurate, and fast-turnaround prints for makers, teams, and businesses.",
  primaryCta: "Start an Order",
  secondaryCta: "Browse Products",
  feature1Title: "Fast Turnaround",
  feature1Text: "Most jobs quoted in hours, not days.",
  feature2Title: "Reliable Quality",
  feature2Text: "Dimension checks and finish options available.",
  feature3Title: "Direct Support",
  feature3Text: "Talk directly with our print team through chat."
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function ensureSeedData() {
  if (!localStorage.getItem(STORAGE_KEYS.products)) {
    writeJSON(STORAGE_KEYS.products, DEFAULT_PRODUCTS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.homeContent)) {
    writeJSON(STORAGE_KEYS.homeContent, DEFAULT_HOME_CONTENT);
  }
  if (!localStorage.getItem(STORAGE_KEYS.orderForm)) {
    writeJSON(STORAGE_KEYS.orderForm, DEFAULT_ORDER_FORM_CONFIG);
  }
  if (!localStorage.getItem(STORAGE_KEYS.orders)) {
    writeJSON(STORAGE_KEYS.orders, []);
  }
  if (!localStorage.getItem(STORAGE_KEYS.groupChat)) {
    writeJSON(STORAGE_KEYS.groupChat, [
      { name: "ISON3D", text: "Welcome to group chat. Anyone can post here.", ts: Date.now() - 60000 },
      { name: "ISON3D", text: "Use Special Request to send admin-only needs.", ts: Date.now() - 30000 }
    ]);
  }
  if (!localStorage.getItem(STORAGE_KEYS.adminRequests)) {
    writeJSON(STORAGE_KEYS.adminRequests, []);
  }
}

function getProducts() {
  const loaded = readJSON(STORAGE_KEYS.products, DEFAULT_PRODUCTS);
  return Array.isArray(loaded) ? loaded : DEFAULT_PRODUCTS;
}

function getOrderFormConfig() {
  const loaded = readJSON(STORAGE_KEYS.orderForm, DEFAULT_ORDER_FORM_CONFIG);
  if (!loaded || !Array.isArray(loaded.fields)) return DEFAULT_ORDER_FORM_CONFIG;
  return loaded;
}

function getHomeContent() {
  const loaded = readJSON(STORAGE_KEYS.homeContent, DEFAULT_HOME_CONTENT);
  return loaded && typeof loaded === "object" ? { ...DEFAULT_HOME_CONTENT, ...loaded } : DEFAULT_HOME_CONTENT;
}

function setAdminAuth(isAuthed) {
  localStorage.setItem(STORAGE_KEYS.adminAuth, isAuthed ? "true" : "false");
}

function isAdminAuthed() {
  return localStorage.getItem(STORAGE_KEYS.adminAuth) === "true";
}

function parseNumber(value, fallback) {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function toFieldId(value, fallback) {
  const cleaned = String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+(.)/g, (_, chr) => chr.toUpperCase())
    .replace(/[^a-zA-Z0-9]/g, "");
  return cleaned || fallback;
}

function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function initNav() {
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mainMenu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    menu.classList.toggle("open");
  });
}

function makeStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return `${"★".repeat(full)}${half ? "☆" : ""}${"·".repeat(empty)}`;
}

function formatTime(ts) {
  return new Date(ts).toLocaleString();
}

function initHomePage() {
  const eyebrow = document.getElementById("homeEyebrow");
  if (!eyebrow) return;

  const content = getHomeContent();

  const apply = (id, value) => {
    const node = document.getElementById(id);
    if (!node) return;
    node.textContent = value;
  };

  apply("homeEyebrow", content.eyebrow);
  apply("homeHeadingPrefix", content.headingPrefix);
  apply("homeHeadingAccent", content.headingAccent);
  apply("homeSubtext", content.subtext);
  apply("homePrimaryCta", content.primaryCta);
  apply("homeSecondaryCta", content.secondaryCta);
  apply("homeFeature1Title", content.feature1Title);
  apply("homeFeature1Text", content.feature1Text);
  apply("homeFeature2Title", content.feature2Title);
  apply("homeFeature2Text", content.feature2Text);
  apply("homeFeature3Title", content.feature3Title);
  apply("homeFeature3Text", content.feature3Text);
}

function initProductsPage() {
  const tableBody = document.getElementById("productTableBody");
  if (!tableBody) return;

  const products = getProducts();
  const filterInput = document.getElementById("productFilter");
  const sortSelect = document.getElementById("sortBy");

  function renderTable(list) {
    tableBody.innerHTML = list
      .map(
        (p) => `<tr>
          <td>${p.name}</td>
          <td>$${Number(p.price).toFixed(2)}</td>
          <td class="rating" title="${p.rating} out of 5">${makeStars(Number(p.rating))} (${p.rating})</td>
          <td>${p.size || "N/A"}</td>
          <td>${p.extraInfo || "-"}</td>
        </tr>`
      )
      .join("");

    const count = list.length;
    const avgRating = count ? list.reduce((sum, p) => sum + Number(p.rating), 0) / count : 0;
    const avgPrice = count ? list.reduce((sum, p) => sum + Number(p.price), 0) / count : 0;

    document.getElementById("kpiCount").textContent = String(count);
    document.getElementById("kpiAvg").textContent = avgRating.toFixed(2);
    document.getElementById("kpiPrice").textContent = `$${avgPrice.toFixed(2)}`;
  }

  function applyFilters() {
    const q = filterInput.value.trim().toLowerCase();
    const sort = sortSelect.value;
    const filtered = products.filter((p) => {
      const haystack = `${p.name} ${p.size || ""} ${p.extraInfo || ""}`.toLowerCase();
      return haystack.includes(q);
    });

    filtered.sort((a, b) => {
      if (sort === "price-asc") return Number(a.price) - Number(b.price);
      if (sort === "price-desc") return Number(b.price) - Number(a.price);
      if (sort === "rating-desc") return Number(b.rating) - Number(a.rating);
      return String(a.name).localeCompare(String(b.name));
    });

    renderTable(filtered);
  }

  filterInput.addEventListener("input", applyFilters);
  sortSelect.addEventListener("change", applyFilters);
  applyFilters();

  const carouselTrack = document.getElementById("carouselTrack");
  const dotsWrap = document.getElementById("carouselDots");
  const prev = document.getElementById("prevSlide");
  const next = document.getElementById("nextSlide");

  if (!carouselTrack || !dotsWrap || !prev || !next) return;

  let current = 0;
  let timer;

  function renderCarousel() {
    carouselTrack.innerHTML = products
      .map(
        (p, i) => `<figure class="slide ${i === current ? "active" : ""}">
          <img src="${p.image || "logo.png"}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='logo.png';" />
          <figcaption class="slide-caption">${p.name}</figcaption>
        </figure>`
      )
      .join("");

    dotsWrap.innerHTML = products
      .map(
        (_, i) => `<button class="dot ${i === current ? "active" : ""}" data-index="${i}" aria-label="Go to slide ${i + 1}"></button>`
      )
      .join("");
  }

  function goto(index) {
    current = (index + products.length) % products.length;
    renderCarousel();
  }

  function restartAuto() {
    clearInterval(timer);
    timer = setInterval(() => goto(current + 1), 4500);
  }

  dotsWrap.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement) || !target.classList.contains("dot")) return;
    goto(Number(target.dataset.index));
    restartAuto();
  });

  prev.addEventListener("click", () => {
    goto(current - 1);
    restartAuto();
  });

  next.addEventListener("click", () => {
    goto(current + 1);
    restartAuto();
  });

  renderCarousel();
  restartAuto();
}

function renderOrderField(field, products) {
  const wrapper = document.createElement("div");
  wrapper.className = field.type === "textarea" ? "full" : "";

  const label = document.createElement("label");
  label.setAttribute("for", field.id);
  label.textContent = field.label;

  let input;

  if (field.type === "textarea") {
    input = document.createElement("textarea");
    input.rows = 4;
    if (field.placeholder) input.placeholder = field.placeholder;
  } else if (field.type === "select") {
    input = document.createElement("select");
    const empty = document.createElement("option");
    empty.value = "";
    empty.textContent = "Select";
    input.appendChild(empty);
    (field.options || []).forEach((option) => {
      const item = document.createElement("option");
      item.value = option;
      item.textContent = option;
      input.appendChild(item);
    });
  } else if (field.type === "product") {
    input = document.createElement("select");
    const empty = document.createElement("option");
    empty.value = "";
    empty.textContent = "Select product";
    input.appendChild(empty);

    products.forEach((p) => {
      const item = document.createElement("option");
      item.value = p.name;
      item.textContent = `${p.name} ($${Number(p.price).toFixed(2)})`;
      input.appendChild(item);
    });
  } else {
    input = document.createElement("input");
    input.type = field.type || "text";
    if (field.min !== undefined) input.min = String(field.min);
    if (field.defaultValue !== undefined) input.value = String(field.defaultValue);
  }

  input.id = field.id;
  input.name = field.id;
  input.required = !!field.required;

  wrapper.appendChild(label);
  wrapper.appendChild(input);
  return wrapper;
}

function initOrderingPage() {
  const form = document.getElementById("orderForm");
  const fieldsContainer = document.getElementById("orderFields");
  const queue = document.getElementById("orderQueue");
  if (!form || !fieldsContainer) return;

  const products = getProducts();
  const config = getOrderFormConfig();

  fieldsContainer.innerHTML = "";
  config.fields.forEach((field) => {
    fieldsContainer.appendChild(renderOrderField(field, products));
  });

  function renderQueue() {
    if (!queue) return;
    const items = readJSON(STORAGE_KEYS.orders, []);
    if (!items.length) {
      queue.innerHTML = '<p class="tiny-note">No orders submitted yet.</p>';
      return;
    }

    queue.innerHTML = items
      .slice()
      .reverse()
      .slice(0, 8)
      .map((item) => {
        const details = Object.entries(item)
          .filter(([key]) => key !== "createdAt")
          .map(([key, value]) => `<p><strong>${key}:</strong> ${String(value || "-")}</p>`)
          .join("");

        return `<article class="queue-item">
          <h3>Order Submission</h3>
          ${details}
          <p class="tiny-note">Submitted ${formatTime(item.createdAt)}</p>
        </article>`;
      })
      .join("");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    payload.createdAt = Date.now();

    const orders = readJSON(STORAGE_KEYS.orders, []);
    orders.push(payload);
    writeJSON(STORAGE_KEYS.orders, orders);

    const status = document.getElementById("orderStatus");
    status.textContent = "Order submitted. It is now queued for admin review.";

    form.reset();
    const qty = document.getElementById("quantity");
    if (qty) qty.value = "1";
    renderQueue();
  });

  renderQueue();
}

function initChatPage() {
  const chatBox = document.getElementById("groupChatBox");
  const chatForm = document.getElementById("groupChatForm");
  const groupName = document.getElementById("groupName");
  const groupMessage = document.getElementById("groupMessage");
  const specialForm = document.getElementById("specialRequestForm");
  const requestQueue = document.getElementById("requestQueue");
  const requestStatus = document.getElementById("requestStatus");

  if (!chatBox || !chatForm || !groupName || !groupMessage || !specialForm || !requestQueue || !requestStatus) {
    return;
  }

  function renderGroupChat() {
    const messages = readJSON(STORAGE_KEYS.groupChat, []);
    chatBox.innerHTML = messages
      .slice(-40)
      .map((msg) => {
        const css = msg.name === "ISON3D" ? "msg bot" : "msg user";
        return `<div class="${css}"><strong>${msg.name}:</strong> ${msg.text}</div>`;
      })
      .join("");
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function renderRequestQueue() {
    const requests = readJSON(STORAGE_KEYS.adminRequests, []);
    if (!requests.length) {
      requestQueue.innerHTML = '<p class="tiny-note">No special requests sent yet.</p>';
      return;
    }

    requestQueue.innerHTML = requests
      .slice()
      .reverse()
      .slice(0, 8)
      .map(
        (item) => `<article class="queue-item">
          <h3>${item.requestName}</h3>
          <p><strong>Contact:</strong> ${item.requestContact}</p>
          <p>${item.requestMessage}</p>
          <p class="tiny-note">Sent ${formatTime(item.createdAt)}</p>
        </article>`
      )
      .join("");
  }

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = groupMessage.value.trim();
    if (!text) return;

    const messages = readJSON(STORAGE_KEYS.groupChat, []);
    messages.push({
      name: groupName.value.trim() || "Guest",
      text,
      ts: Date.now()
    });

    writeJSON(STORAGE_KEYS.groupChat, messages);
    groupMessage.value = "";
    renderGroupChat();
  });

  specialForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const payload = {
      requestName: document.getElementById("requestName").value.trim(),
      requestContact: document.getElementById("requestContact").value.trim(),
      requestMessage: document.getElementById("requestMessage").value.trim(),
      createdAt: Date.now()
    };

    const requests = readJSON(STORAGE_KEYS.adminRequests, []);
    requests.push(payload);
    writeJSON(STORAGE_KEYS.adminRequests, requests);

    requestStatus.textContent = "Special request sent to admin queue.";
    specialForm.reset();
    renderRequestQueue();
  });

  renderGroupChat();
  renderRequestQueue();
}

function initAdminLoginPage() {
  const form = document.getElementById("adminLoginForm");
  if (!form) return;

  if (isAdminAuthed()) {
    window.location.href = "admin.html";
    return;
  }

  const status = document.getElementById("adminLoginStatus");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = document.getElementById("adminUser").value.trim();
    const password = document.getElementById("adminPass").value;

    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      setAdminAuth(true);
      status.textContent = "Login successful. Redirecting to admin dashboard...";
      window.setTimeout(() => {
        window.location.href = "admin.html";
      }, 500);
      return;
    }

    status.textContent = "Invalid login. Use the configured admin credentials.";
  });
}

function initAdminPage() {
  const productsList = document.getElementById("adminProductsList");
  if (!productsList) return;

  if (!isAdminAuthed()) {
    window.location.href = "admin-login.html";
    return;
  }

  const fieldsList = document.getElementById("adminOrderFieldsList");
  const ordersQueue = document.getElementById("adminOrdersQueue");
  const requestsQueue = document.getElementById("adminRequestsQueue");
  const chatQueue = document.getElementById("adminGroupChatQueue");
  const adminStatus = document.getElementById("adminStatus");
  const homeForm = document.getElementById("adminHomeForm");

  const orderSearch = document.getElementById("adminOrderSearch");
  const requestSearch = document.getElementById("adminRequestSearch");
  const chatSearch = document.getElementById("adminChatSearch");

  const importFile = document.getElementById("adminImportFile");

  const kpiProducts = document.getElementById("adminKpiProducts");
  const kpiFields = document.getElementById("adminKpiFields");
  const kpiOrders = document.getElementById("adminKpiOrders");
  const kpiRequests = document.getElementById("adminKpiRequests");
  const kpiChat = document.getElementById("adminKpiChat");

  let products = getProducts();
  let homeContent = getHomeContent();
  let fieldConfig = getOrderFormConfig().fields;

  function setStatus(message) {
    adminStatus.textContent = message;
  }

  function updateKPIs() {
    kpiProducts.textContent = String(products.length);
    kpiFields.textContent = String(fieldConfig.length);
    kpiOrders.textContent = String(readJSON(STORAGE_KEYS.orders, []).length);
    kpiRequests.textContent = String(readJSON(STORAGE_KEYS.adminRequests, []).length);
    kpiChat.textContent = String(readJSON(STORAGE_KEYS.groupChat, []).length);
  }

  function setupTabs() {
    const tabs = Array.from(document.querySelectorAll(".admin-tab"));
    const panels = Array.from(document.querySelectorAll(".admin-tab-panel"));

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.tab;
        tabs.forEach((x) => x.classList.toggle("active", x === tab));
        panels.forEach((panel) => {
          const show = panel.dataset.panel === key;
          panel.classList.toggle("admin-hidden", !show);
        });
      });
    });
  }

  function renderProductsEditor() {
    productsList.innerHTML = products
      .map(
        (p, index) => `<article class="admin-item" data-index="${index}">
          <div class="admin-item-grid">
            <div><label>Name</label><input data-key="name" value="${escapeHTML(p.name || "")}" /></div>
            <div><label>Price</label><input data-key="price" type="number" step="0.01" value="${escapeHTML(p.price ?? "")}" /></div>
            <div><label>Rating</label><input data-key="rating" type="number" min="0" max="5" step="0.1" value="${escapeHTML(p.rating ?? "")}" /></div>
            <div><label>Size</label><input data-key="size" value="${escapeHTML(p.size || "")}" /></div>
            <div class="full"><label>Extra Info</label><input data-key="extraInfo" value="${escapeHTML(p.extraInfo || "")}" /></div>
            <div class="full"><label>Image URL/Path</label><input data-key="image" placeholder="https://... or images/products/file.jpg" value="${escapeHTML(p.image || "")}" /></div>
            <div><label>Upload Image File</label><input data-key="imageFile" type="file" accept="image/*" /></div>
            <div><label>Preview</label><img class="admin-image-preview" src="${escapeHTML(p.image || "logo.png")}" alt="Product preview" /></div>
          </div>
          <button class="btn btn-secondary admin-remove-product" type="button">Remove</button>
        </article>`
      )
      .join("");

    productsList.querySelectorAll("[data-key='imageFile']").forEach((fileInput) => {
      fileInput.addEventListener("change", () => {
        const input = fileInput;
        const item = input.closest(".admin-item");
        const file = input.files?.[0];
        if (!item || !file) return;

        const reader = new FileReader();
        reader.onload = () => {
          const imgValue = String(reader.result || "");
          const imageInput = item.querySelector("[data-key='image']");
          const preview = item.querySelector(".admin-image-preview");
          if (imageInput instanceof HTMLInputElement) imageInput.value = imgValue;
          if (preview instanceof HTMLImageElement) preview.src = imgValue;
          setStatus("Image file loaded for product. Save Products to keep it.");
        };
        reader.readAsDataURL(file);
      });
    });

    productsList.querySelectorAll("[data-key='image']").forEach((imageInput) => {
      imageInput.addEventListener("input", () => {
        const input = imageInput;
        const item = input.closest(".admin-item");
        if (!item) return;
        const preview = item.querySelector(".admin-image-preview");
        if (preview instanceof HTMLImageElement) {
          preview.src = input.value.trim() || "logo.png";
          preview.onerror = () => {
            preview.src = "logo.png";
          };
        }
      });
    });

    productsList.querySelectorAll(".admin-remove-product").forEach((button) => {
      button.addEventListener("click", () => {
        const item = button.closest(".admin-item");
        const index = Number(item.dataset.index);
        products.splice(index, 1);
        renderProductsEditor();
        updateKPIs();
      });
    });
  }

  function renderHomeEditor() {
    if (!homeForm) return;
    document.getElementById("adminHomeEyebrow").value = homeContent.eyebrow || "";
    document.getElementById("adminHomeHeadingPrefix").value = homeContent.headingPrefix || "";
    document.getElementById("adminHomeHeadingAccent").value = homeContent.headingAccent || "";
    document.getElementById("adminHomeSubtext").value = homeContent.subtext || "";
    document.getElementById("adminHomePrimaryCta").value = homeContent.primaryCta || "";
    document.getElementById("adminHomeSecondaryCta").value = homeContent.secondaryCta || "";
    document.getElementById("adminHomeFeature1Title").value = homeContent.feature1Title || "";
    document.getElementById("adminHomeFeature1Text").value = homeContent.feature1Text || "";
    document.getElementById("adminHomeFeature2Title").value = homeContent.feature2Title || "";
    document.getElementById("adminHomeFeature2Text").value = homeContent.feature2Text || "";
    document.getElementById("adminHomeFeature3Title").value = homeContent.feature3Title || "";
    document.getElementById("adminHomeFeature3Text").value = homeContent.feature3Text || "";
  }

  function collectHomeEditor() {
    return {
      eyebrow: document.getElementById("adminHomeEyebrow").value.trim(),
      headingPrefix: document.getElementById("adminHomeHeadingPrefix").value.trim(),
      headingAccent: document.getElementById("adminHomeHeadingAccent").value.trim(),
      subtext: document.getElementById("adminHomeSubtext").value.trim(),
      primaryCta: document.getElementById("adminHomePrimaryCta").value.trim(),
      secondaryCta: document.getElementById("adminHomeSecondaryCta").value.trim(),
      feature1Title: document.getElementById("adminHomeFeature1Title").value.trim(),
      feature1Text: document.getElementById("adminHomeFeature1Text").value.trim(),
      feature2Title: document.getElementById("adminHomeFeature2Title").value.trim(),
      feature2Text: document.getElementById("adminHomeFeature2Text").value.trim(),
      feature3Title: document.getElementById("adminHomeFeature3Title").value.trim(),
      feature3Text: document.getElementById("adminHomeFeature3Text").value.trim()
    };
  }

  function collectProductsEditor() {
    const items = Array.from(productsList.querySelectorAll(".admin-item"));
    return items.map((item, index) => {
      const get = (key) => item.querySelector(`[data-key="${key}"]`).value.trim();
      return {
        id: products[index]?.id || `p${Date.now()}${index}`,
        name: get("name") || `Product ${index + 1}`,
        price: parseNumber(get("price"), 0),
        rating: parseNumber(get("rating"), 0),
        size: get("size"),
        extraInfo: get("extraInfo"),
        image: get("image") || "logo.png"
      };
    });
  }

  function renderFieldsEditor() {
    fieldsList.innerHTML = fieldConfig
      .map(
        (field, index) => `<article class="admin-item" data-index="${index}">
          <div class="admin-item-grid">
            <div><label>Question Label</label><input data-key="label" value="${escapeHTML(field.label || "")}" /></div>
            <div><label>Field ID</label><input data-key="id" value="${escapeHTML(field.id || "")}" /></div>
            <div>
              <label>Type</label>
              <select data-key="type">
                <option value="text" ${field.type === "text" ? "selected" : ""}>Text</option>
                <option value="number" ${field.type === "number" ? "selected" : ""}>Number</option>
                <option value="select" ${field.type === "select" ? "selected" : ""}>Select</option>
                <option value="textarea" ${field.type === "textarea" ? "selected" : ""}>Textarea</option>
                <option value="product" ${field.type === "product" ? "selected" : ""}>Product Dropdown</option>
              </select>
            </div>
            <div>
              <label>Required</label>
              <select data-key="required">
                <option value="true" ${field.required ? "selected" : ""}>Yes</option>
                <option value="false" ${!field.required ? "selected" : ""}>No</option>
              </select>
            </div>
            <div class="full"><label>Options (comma-separated for Select)</label><input data-key="options" value="${escapeHTML((field.options || []).join(", "))}" /></div>
            <div class="full"><label>Placeholder</label><input data-key="placeholder" value="${escapeHTML(field.placeholder || "")}" /></div>
          </div>
          <button class="btn btn-secondary admin-remove-field" type="button">Remove Question</button>
        </article>`
      )
      .join("");

    fieldsList.querySelectorAll(".admin-remove-field").forEach((button) => {
      button.addEventListener("click", () => {
        const item = button.closest(".admin-item");
        const index = Number(item.dataset.index);
        fieldConfig.splice(index, 1);
        renderFieldsEditor();
        updateKPIs();
      });
    });
  }

  function collectFieldsEditor() {
    const items = Array.from(fieldsList.querySelectorAll(".admin-item"));
    return items.map((item, index) => {
      const get = (key) => item.querySelector(`[data-key="${key}"]`).value.trim();
      const type = get("type") || "text";
      const label = get("label") || `Question ${index + 1}`;
      const base = {
        id: toFieldId(get("id"), `field${index + 1}`),
        label,
        type,
        required: get("required") === "true"
      };

      if (type === "select") {
        base.options = get("options")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      }

      const placeholder = get("placeholder");
      if (placeholder) base.placeholder = placeholder;
      return base;
    });
  }

  function includeByQuery(text, query) {
    if (!query) return true;
    return String(text).toLowerCase().includes(query);
  }

  function renderDataQueues() {
    const orderQuery = (orderSearch?.value || "").trim().toLowerCase();
    const requestQuery = (requestSearch?.value || "").trim().toLowerCase();
    const chatQuery = (chatSearch?.value || "").trim().toLowerCase();

    const orders = readJSON(STORAGE_KEYS.orders, []);
    const requests = readJSON(STORAGE_KEYS.adminRequests, []);
    const chats = readJSON(STORAGE_KEYS.groupChat, []);

    const filteredOrders = orders.filter((item) => includeByQuery(JSON.stringify(item), orderQuery));
    const filteredRequests = requests.filter((item) => includeByQuery(`${item.requestName} ${item.requestContact} ${item.requestMessage}`, requestQuery));
    const filteredChats = chats.filter((item) => includeByQuery(`${item.name} ${item.text}`, chatQuery));

    ordersQueue.innerHTML = filteredOrders.length
      ? filteredOrders
          .slice()
          .reverse()
          .slice(0, 80)
          .map((item) => {
            const details = Object.entries(item)
              .filter(([key]) => key !== "createdAt")
              .map(([key, value]) => `<p><strong>${escapeHTML(key)}:</strong> ${escapeHTML(String(value || "-"))}</p>`)
              .join("");
            return `<article class="queue-item"><h3>Order Submission</h3>${details}<p class="tiny-note">${formatTime(item.createdAt)}</p></article>`;
          })
          .join("")
      : '<p class="tiny-note">No matching order submissions.</p>';

    requestsQueue.innerHTML = filteredRequests.length
      ? filteredRequests
          .slice()
          .reverse()
          .slice(0, 80)
          .map(
            (item) => `<article class="queue-item"><h3>${escapeHTML(item.requestName || "Unknown")}</h3><p>Contact: ${escapeHTML(item.requestContact || "-")}</p><p>${escapeHTML(item.requestMessage || "")}</p><p class="tiny-note">${formatTime(item.createdAt)}</p></article>`
          )
          .join("")
      : '<p class="tiny-note">No matching special requests.</p>';

    chatQueue.innerHTML = filteredChats.length
      ? filteredChats
          .slice()
          .reverse()
          .slice(0, 120)
          .map((item) => `<article class="queue-item"><h3>${escapeHTML(item.name || "Guest")}</h3><p>${escapeHTML(item.text || "")}</p><p class="tiny-note">${formatTime(item.ts || Date.now())}</p></article>`)
          .join("")
      : '<p class="tiny-note">No matching chat messages.</p>';

    updateKPIs();
  }

  function refreshAll() {
    products = getProducts();
    homeContent = getHomeContent();
    fieldConfig = getOrderFormConfig().fields;
    renderHomeEditor();
    renderProductsEditor();
    renderFieldsEditor();
    renderDataQueues();
    setStatus(`Data refreshed at ${new Date().toLocaleTimeString()}.`);
  }

  document.getElementById("adminSaveHomeContent")?.addEventListener("click", () => {
    homeContent = { ...DEFAULT_HOME_CONTENT, ...collectHomeEditor() };
    writeJSON(STORAGE_KEYS.homeContent, homeContent);
    renderHomeEditor();
    setStatus("Home page content saved.");
  });

  document.getElementById("adminResetHomeContent")?.addEventListener("click", () => {
    homeContent = { ...DEFAULT_HOME_CONTENT };
    writeJSON(STORAGE_KEYS.homeContent, homeContent);
    renderHomeEditor();
    setStatus("Home page content reset.");
  });

  document.getElementById("adminAddProduct").addEventListener("click", () => {
    products.push({
      id: `p${Date.now()}`,
      name: "",
      price: 0,
      rating: 0,
      size: "",
      extraInfo: "",
      image: "logo.png"
    });
    renderProductsEditor();
    updateKPIs();
    setStatus("New product row added.");
  });

  document.getElementById("adminSaveProducts").addEventListener("click", () => {
    products = collectProductsEditor();
    writeJSON(STORAGE_KEYS.products, products);
    renderProductsEditor();
    updateKPIs();
    setStatus("Products saved.");
  });

  document.getElementById("adminAddField").addEventListener("click", () => {
    fieldConfig.push({
      id: `field${Date.now()}`,
      label: "New Question",
      type: "text",
      required: false
    });
    renderFieldsEditor();
    updateKPIs();
    setStatus("New order question added.");
  });

  document.getElementById("adminSaveFields").addEventListener("click", () => {
    fieldConfig = collectFieldsEditor();
    writeJSON(STORAGE_KEYS.orderForm, { fields: fieldConfig });
    renderFieldsEditor();
    updateKPIs();
    setStatus("Ordering questions saved.");
  });

  document.getElementById("adminClearOrders").addEventListener("click", () => {
    if (!window.confirm("Clear all order submissions?")) return;
    writeJSON(STORAGE_KEYS.orders, []);
    renderDataQueues();
    setStatus("Order submissions cleared.");
  });

  document.getElementById("adminClearRequests").addEventListener("click", () => {
    if (!window.confirm("Clear all special requests?")) return;
    writeJSON(STORAGE_KEYS.adminRequests, []);
    renderDataQueues();
    setStatus("Special requests cleared.");
  });

  document.getElementById("adminClearChat").addEventListener("click", () => {
    if (!window.confirm("Clear all group chat messages?")) return;
    writeJSON(STORAGE_KEYS.groupChat, []);
    renderDataQueues();
    setStatus("Group chat cleared.");
  });

  document.getElementById("adminRefreshBtn").addEventListener("click", refreshAll);

  document.getElementById("adminExportBtn").addEventListener("click", () => {
    const payload = {
      version: 1,
      exportedAt: Date.now(),
      products: readJSON(STORAGE_KEYS.products, []),
      homeContent: readJSON(STORAGE_KEYS.homeContent, DEFAULT_HOME_CONTENT),
      orderForm: readJSON(STORAGE_KEYS.orderForm, DEFAULT_ORDER_FORM_CONFIG),
      orders: readJSON(STORAGE_KEYS.orders, []),
      groupChat: readJSON(STORAGE_KEYS.groupChat, []),
      adminRequests: readJSON(STORAGE_KEYS.adminRequests, [])
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ison3d-admin-export-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setStatus("Admin data exported.");
  });

  document.getElementById("adminImportBtn").addEventListener("click", () => {
    importFile.click();
  });

  importFile.addEventListener("change", () => {
    const file = importFile.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        if (Array.isArray(parsed.products)) writeJSON(STORAGE_KEYS.products, parsed.products);
        if (parsed.homeContent && typeof parsed.homeContent === "object") writeJSON(STORAGE_KEYS.homeContent, parsed.homeContent);
        if (parsed.orderForm && Array.isArray(parsed.orderForm.fields)) writeJSON(STORAGE_KEYS.orderForm, parsed.orderForm);
        if (Array.isArray(parsed.orders)) writeJSON(STORAGE_KEYS.orders, parsed.orders);
        if (Array.isArray(parsed.groupChat)) writeJSON(STORAGE_KEYS.groupChat, parsed.groupChat);
        if (Array.isArray(parsed.adminRequests)) writeJSON(STORAGE_KEYS.adminRequests, parsed.adminRequests);
        refreshAll();
        setStatus("Import successful.");
      } catch {
        setStatus("Import failed: invalid JSON file.");
      }
      importFile.value = "";
    };
    reader.readAsText(file);
  });

  document.getElementById("adminResetBtn").addEventListener("click", () => {
    if (!window.confirm("Reset all admin-managed data to defaults? This clears submissions.")) return;
    writeJSON(STORAGE_KEYS.products, DEFAULT_PRODUCTS);
    writeJSON(STORAGE_KEYS.homeContent, DEFAULT_HOME_CONTENT);
    writeJSON(STORAGE_KEYS.orderForm, DEFAULT_ORDER_FORM_CONFIG);
    writeJSON(STORAGE_KEYS.orders, []);
    writeJSON(STORAGE_KEYS.groupChat, [
      { name: "ISON3D", text: "Welcome to group chat. Anyone can post here.", ts: Date.now() - 60000 },
      { name: "ISON3D", text: "Use Special Request to send admin-only needs.", ts: Date.now() - 30000 }
    ]);
    writeJSON(STORAGE_KEYS.adminRequests, []);
    refreshAll();
    setStatus("Data reset to defaults.");
  });

  orderSearch?.addEventListener("input", renderDataQueues);
  requestSearch?.addEventListener("input", renderDataQueues);
  chatSearch?.addEventListener("input", renderDataQueues);

  document.getElementById("adminLogoutBtn").addEventListener("click", () => {
    setAdminAuth(false);
    window.location.href = "admin-login.html";
  });

  setupTabs();
  refreshAll();
}

ensureSeedData();
initNav();
initHomePage();
initProductsPage();
initOrderingPage();
initChatPage();
initAdminLoginPage();
initAdminPage();
