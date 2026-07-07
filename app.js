const puzzleImages = {
  rental: "assets/hero-puzzle-rental.png",
  forest:
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1300&q=82",
  aurora:
    "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=1300&q=82",
  city:
    "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1300&q=82",
  market:
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1300&q=82",
  ocean:
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1300&q=82",
  studio:
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1300&q=82",
  garden:
    "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?auto=format&fit=crop&w=1300&q=82",
  alpine:
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1300&q=82"
};

const puzzles = [
  {
    id: "forest-cabin",
    title: "Forest Cabin Reset",
    category: "Nature",
    tagline: "A warm cabin, a still lake, and just enough sky to slow the room down.",
    pieces: 1000,
    difficulty: "Calm",
    time: "6-8 hrs",
    points: 180,
    stock: "Ready now",
    images: [puzzleImages.forest, puzzleImages.rental, puzzleImages.garden],
    description:
      "A cozy 1000-piece landscape with readable color zones, a satisfying tree line, and enough texture to keep the final stretch interesting.",
    vibe:
      "Best for a quiet weekend, a shared dinner table, or anyone easing back into puzzling without giving up the premium finish."
  },
  {
    id: "aurora-nights",
    title: "Aurora Nights",
    category: "Challenge",
    tagline: "Deep blues, electric green, and a sky that rewards patient sorting.",
    pieces: 1500,
    difficulty: "Hard",
    time: "10-14 hrs",
    points: 260,
    stock: "2 left",
    images: [puzzleImages.aurora, puzzleImages.rental, puzzleImages.alpine],
    description:
      "A glossy night-sky puzzle built for solvers who enjoy gradients, edge discipline, and that satisfying moment when the horizon clicks.",
    vibe:
      "A standout pick for experienced puzzlers, late evenings, and anyone chasing leaderboard points."
  },
  {
    id: "midnight-grid",
    title: "Midnight Grid",
    category: "Cities",
    tagline: "A cinematic downtown scene with lights, windows, taxis, and rhythm.",
    pieces: 1000,
    difficulty: "Medium",
    time: "7-9 hrs",
    points: 210,
    stock: "Ready now",
    images: [puzzleImages.city, puzzleImages.rental, puzzleImages.studio],
    description:
      "Street geometry, glowing reflections, and repeating windows make this feel like a compact city you can build by hand.",
    vibe:
      "Great for date night, apartment living rooms, and anyone who likes clean lines over soft scenery."
  },
  {
    id: "sunday-market",
    title: "Sunday Market",
    category: "Food",
    tagline: "Colorful produce, tiny labels, and cozy chaos in every corner.",
    pieces: 750,
    difficulty: "Easy",
    time: "4-6 hrs",
    points: 140,
    stock: "Ready now",
    images: [puzzleImages.market, puzzleImages.rental, puzzleImages.garden],
    description:
      "A bright, snackable puzzle with lots of distinct objects and color clusters. Easy to pause, easy to come back to.",
    vibe:
      "Ideal for families, first rentals, or a quick win before swapping into a bigger challenge."
  },
  {
    id: "tide-pool",
    title: "Tide Pool Glass",
    category: "Nature",
    tagline: "A crisp ocean puzzle with blue bands, foam detail, and golden sand.",
    pieces: 1000,
    difficulty: "Medium",
    time: "7-10 hrs",
    points: 200,
    stock: "Ready now",
    images: [puzzleImages.ocean, puzzleImages.rental, puzzleImages.forest],
    description:
      "Ocean gradients, shoreline texture, and clean color blocking make this a satisfying balance of relaxing and precise.",
    vibe:
      "A fresh pick for bright rooms, winter escapes, or anyone who sorts by color before shape."
  },
  {
    id: "desert-studio",
    title: "Desert Studio",
    category: "Art",
    tagline: "Warm rock, soft shadow, and a gallery-wall palette with bite.",
    pieces: 1000,
    difficulty: "Medium",
    time: "7-9 hrs",
    points: 210,
    stock: "3 left",
    images: [puzzleImages.studio, puzzleImages.rental, puzzleImages.alpine],
    description:
      "A design-forward puzzle with warm contrast and big shapes, built for solvers who like modern prints and clean interiors.",
    vibe:
      "Looks great framed temporarily on a table and photographs well when you upload the finished solve."
  },
  {
    id: "secret-garden",
    title: "Secret Garden Map",
    category: "Art",
    tagline: "Layered blooms, paths, and hidden symmetry for a bright table build.",
    pieces: 750,
    difficulty: "Easy",
    time: "4-6 hrs",
    points: 150,
    stock: "Ready now",
    images: [puzzleImages.garden, puzzleImages.rental, puzzleImages.forest],
    description:
      "A floral pattern with rich sections and clear progress beats. It starts fast and finishes with a neat visual flourish.",
    vibe:
      "A friendly rental for brunch tables, family solves, or anyone who likes an optimistic palette."
  },
  {
    id: "alpine-ridge",
    title: "Alpine Ridge",
    category: "Challenge",
    tagline: "Snow, stone, and sky in a crisp 1500-piece climb.",
    pieces: 1500,
    difficulty: "Hard",
    time: "11-15 hrs",
    points: 280,
    stock: "Waitlist open",
    images: [puzzleImages.alpine, puzzleImages.rental, puzzleImages.aurora],
    description:
      "A large-format mountain scene with subtle tonal changes and high reward for patient edge work.",
    vibe:
      "Pick this when you want a bigger table project and a strong points haul after verification."
  }
];

const statusSteps = ["Order received", "Packed", "Out for delivery", "Delivered"];
const baseLeaders = [
  { name: "Maya Chen", city: "Toronto", points: 1480 },
  { name: "Jon Bell", city: "Ottawa", points: 1320 },
  { name: "Priya Shah", city: "Mississauga", points: 1110 },
  { name: "Andre Martin", city: "Montreal", points: 940 },
  { name: "Sofia Lee", city: "Vancouver", points: 870 }
];

const storageKey = "piece-it-together-state";
const state = loadState();
let carouselIndex = 0;
let activeCategory = "All";
let currentRoute = null;
let motionObserver = null;
let authMode = "login";
let pendingAuthAction = null;
let pendingSubscriptionAction = null;

const revealSelectors = [
  ".section",
  ".plan-band",
  ".page-hero",
  ".auth-layout",
  ".auth-copy",
  ".auth-panel",
  ".puzzle-card",
  ".journey-card",
  ".detail-shell",
  ".order-card",
  ".leader-row",
  ".profile-panel",
  ".account-card",
  ".debug-card",
  ".stat-tile",
  ".upload-card",
  ".empty-state"
];

function isInCart(id) {
  return state.cart.includes(id);
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 720px)").matches;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function icon(name) {
  return `<i data-lucide="${name}" aria-hidden="true"></i>`;
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
    return;
  }
  window.addEventListener("load", () => window.lucide?.createIcons(), { once: true });
}

function cartButtonContent(id) {
  return isInCart(id) ? `${icon("check")} In cart` : `${icon("shopping-cart")} Add to cart`;
}

function cartButtonClass(id, base = "add-button") {
  return `${base} ${isInCart(id) ? "in-cart" : ""}`;
}

function isSubscribed() {
  return state.subscription.status === "active";
}

function isSignedIn() {
  return state.auth.status === "signed_in";
}

function nextBillingDate() {
  if (state.subscription.nextBillingAt) {
    return new Date(state.subscription.nextBillingAt).toLocaleDateString("en-CA", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }
  return "Not scheduled";
}

function createInitialState(options = {}) {
  const signedIn = Boolean(options.signedIn);
  return {
    cart: [],
    orders: [],
    user: {
      name: signedIn ? "Cem Aydin" : "",
      email: signedIn ? "cem@example.com" : "",
      address: signedIn ? "120 Queen St W, Toronto" : "",
      city: signedIn ? "Toronto" : "",
      points: signedIn ? 320 : 0,
      uploads: signedIn ? 1 : 0
    },
    auth: {
      status: signedIn ? "signed_in" : "signed_out",
      lastSignedInAt: signedIn ? new Date().toISOString() : null
    },
    accounts: signedIn
      ? [
          {
            name: "Cem Aydin",
            email: "cem@example.com",
            password: "puzzle123",
            address: "120 Queen St W, Toronto",
            city: "Toronto",
            points: 320,
            uploads: 1
          }
        ]
      : [],
    subscription: {
      status: "inactive",
      startedAt: null,
      nextBillingAt: null,
      canceledAt: null,
      paymentLast4: null
    }
  };
}

function loadState() {
  const fallback = createInitialState();

  try {
    const saved =
      JSON.parse(localStorage.getItem(storageKey)) ||
      JSON.parse(localStorage.getItem("looppieces-state"));
    return saved ? normalizeState(saved, fallback) : fallback;
  } catch {
    return fallback;
  }
}

function normalizeState(saved, fallback) {
  const hasLegacySession = !saved.auth && Boolean(saved.user?.email || saved.orders?.length);
  const merged = {
    ...fallback,
    ...saved,
    user: { ...fallback.user, ...(saved.user || {}) },
    auth: {
      status: hasLegacySession ? "signed_in" : "signed_out",
      lastSignedInAt: hasLegacySession ? new Date().toISOString() : null,
      ...(saved.auth || {})
    },
    subscription: { ...fallback.subscription, ...(saved.subscription || {}) }
  };

  merged.accounts = Array.isArray(saved.accounts) ? saved.accounts : [];
  if (merged.user.email && !merged.accounts.some((account) => account.email === merged.user.email)) {
    merged.accounts.push({
      name: merged.user.name || "Puzzle Fan",
      email: merged.user.email,
      password: "puzzle123",
      address: merged.user.address || "",
      city: merged.user.city || "",
      points: Number(merged.user.points) || 0,
      uploads: Number(merged.user.uploads) || 0
    });
  }

  merged.cart = Array.isArray(merged.cart)
    ? merged.cart.filter((id) => Boolean(getPuzzle(id)))
    : [];

  merged.orders = Array.isArray(merged.orders)
    ? merged.orders
        .map((order, index) => {
          const items = Array.isArray(order.items)
            ? order.items.filter((id) => Boolean(getPuzzle(id)))
            : [];
          return {
            ...order,
            id: String(order.id || `PIT-${String(Date.now() + index).slice(-6)}`).replace(/^LP-/, "PIT-"),
            address: order.address || merged.user.address,
            items,
            statusIndex: Math.min(Math.max(Number(order.statusIndex) || 0, 0), statusSteps.length - 1),
            photo: order.photo || null,
            verified: Boolean(order.verified),
            pointsAwarded: Number(order.pointsAwarded) || 0
          };
        })
        .filter((order) => order.items.length)
    : [];

  return merged;
}

function syncAccountFromState() {
  if (!isSignedIn() || !state.user.email) return;
  const account = findAccount(state.user.email);
  if (!account) return;

  account.name = state.user.name;
  account.address = state.user.address;
  account.city = state.user.city;
  account.points = state.user.points;
  account.uploads = state.user.uploads;
}

function saveState() {
  syncAccountFromState();
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function findAccount(email) {
  const normalized = normalizeEmail(email);
  return state.accounts.find((account) => normalizeEmail(account.email) === normalized);
}

function startAuthFlow(mode = "login", intent = null) {
  authMode = mode;
  if (intent) pendingAuthAction = intent;
  closeCart();
  setRoute("auth");
  if (window.location.hash === "#auth") render();
}

function finishAuth(message) {
  saveState();
  const intent = pendingAuthAction;
  pendingAuthAction = null;

  if (intent === "checkout" && state.cart.length && isSubscribed()) {
    showToast(message);
    placeOrder();
    return;
  }

  if ((intent === "checkout" && state.cart.length) || intent === "subscribe") {
    pendingSubscriptionAction = intent === "checkout" ? "place-order" : null;
    setRoute("profile");
    openSubscriptionModal();
    showToast(`${message} Start subscription to continue.`);
    return;
  }

  setRoute("profile");
  showToast(message);
}

function signUpUser(formData) {
  const email = normalizeEmail(formData.get("email"));
  const password = String(formData.get("password") || "");

  if (findAccount(email)) {
    authMode = "login";
    render();
    showToast("Account already exists. Log in to continue.");
    return;
  }

  const account = {
    name: String(formData.get("name") || "").trim(),
    email,
    password,
    address: String(formData.get("address") || "").trim(),
    city: String(formData.get("city") || "").trim(),
    points: 0,
    uploads: 0
  };

  state.accounts.push(account);
  state.user = {
    name: account.name,
    email: account.email,
    address: account.address,
    city: account.city,
    points: 0,
    uploads: 0
  };
  state.orders = [];
  state.subscription = createInitialState().subscription;
  state.auth = {
    status: "signed_in",
    lastSignedInAt: new Date().toISOString()
  };
  authMode = "login";
  finishAuth("Account created.");
}

function loginUser(formData) {
  const account = findAccount(formData.get("email"));
  const password = String(formData.get("password") || "");

  if (!account) {
    authMode = "signup";
    render();
    showToast("No account found. Create one to continue.");
    return;
  }

  if (account.password !== password) {
    showToast("Check your email and password.");
    return;
  }

  state.user = {
    name: account.name,
    email: account.email,
    address: account.address,
    city: account.city,
    points: Number(account.points) || 0,
    uploads: Number(account.uploads) || 0
  };
  state.auth = {
    status: "signed_in",
    lastSignedInAt: new Date().toISOString()
  };
  finishAuth("Signed in.");
}

function signOutUser() {
  saveState();
  state.auth = {
    status: "signed_out",
    lastSignedInAt: state.auth.lastSignedInAt || null
  };
  saveState();
  startAuthFlow("login");
  showToast("Signed out.");
}

function resetPrototypeUser() {
  const fresh = createInitialState();
  Object.keys(state).forEach((key) => delete state[key]);
  Object.assign(state, fresh);
  activeCategory = "All";
  authMode = "signup";
  localStorage.removeItem(storageKey);
  localStorage.removeItem("looppieces-state");
  saveState();
  startAuthFlow("signup");
  showToast("Prototype reset. Start with sign up or login.");
}

function money(value) {
  return `$${value} CAD`;
}

function escapeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char];
  });
}

function getPuzzle(id) {
  return puzzles.find((puzzle) => puzzle.id === id);
}

function setRoute(hash) {
  if (window.location.hash === `#${hash}`) {
    render();
  } else {
    window.location.hash = hash;
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function addMonth(date = new Date()) {
  const next = new Date(date);
  next.setMonth(next.getMonth() + 1);
  return next.toISOString();
}

function addToCart(id) {
  if (!state.cart.includes(id)) {
    state.cart.push(id);
    saveState();
    renderCart();
    syncCartButtons();
    showToast(`${getPuzzle(id).title} added to cart`);
    return true;
  } else {
    showToast(`${getPuzzle(id).title} is already in your cart`);
    return false;
  }
}

function removeFromCart(id) {
  state.cart = state.cart.filter((itemId) => itemId !== id);
  saveState();
  renderCart();
  syncCartButtons();
}

function openCart() {
  const drawer = document.getElementById("cartDrawer");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  document.getElementById("mobileCart")?.classList.add("active");
}

function openSubscriptionModal() {
  if (!isSignedIn()) {
    startAuthFlow("signup", "subscribe");
    showToast("Create an account or log in to subscribe.");
    return;
  }

  const modal = document.getElementById("subscriptionModal");
  const form = document.getElementById("subscriptionForm");
  form.elements.name.value = state.user.name;
  form.elements.email.value = state.user.email;
  form.elements.address.value = state.user.address;
  form.elements.card.value = state.subscription.paymentLast4
    ? `•••• •••• •••• ${state.subscription.paymentLast4}`
    : "4242 4242 4242 4242";
  modal.showModal();
  refreshIcons();
}

function startSubscription(formData) {
  if (!isSignedIn()) {
    startAuthFlow("signup", "subscribe");
    showToast("Create an account or log in to subscribe.");
    return;
  }

  const previousEmail = state.user.email;
  const card = String(formData.get("card") || "").replace(/\D/g, "");
  state.user.name = formData.get("name");
  state.user.email = normalizeEmail(formData.get("email"));
  state.user.address = formData.get("address");
  const account = findAccount(previousEmail);
  if (account) account.email = state.user.email;
  state.subscription = {
    status: "active",
    startedAt: new Date().toISOString(),
    nextBillingAt: addMonth(),
    canceledAt: null,
    paymentLast4: card.slice(-4) || state.subscription.paymentLast4 || "4242"
  };
  saveState();
  document.getElementById("subscriptionModal").close();

  if (pendingSubscriptionAction === "place-order" && state.cart.length) {
    pendingSubscriptionAction = null;
    placeOrder();
    showToast("Subscription active. Order received.");
    return;
  }

  pendingSubscriptionAction = null;
  render();
  showToast("Subscription active. Rental orders are now unlocked.");
}

function updateProfile(formData) {
  const previousEmail = state.user.email;
  state.user.name = formData.get("name");
  state.user.email = normalizeEmail(formData.get("email"));
  state.user.address = formData.get("address");
  state.user.city = formData.get("city");
  const account = findAccount(previousEmail);
  if (account) account.email = state.user.email;
  saveState();
  render();
  showToast("Profile updated");
}

function cancelSubscription() {
  state.subscription.status = "canceled";
  state.subscription.canceledAt = new Date().toISOString();
  saveState();
  render();
  showToast("Subscription canceled. You can reactivate anytime.");
}

function reactivateSubscription() {
  state.subscription.status = "active";
  state.subscription.canceledAt = null;
  state.subscription.startedAt = state.subscription.startedAt || new Date().toISOString();
  state.subscription.nextBillingAt = addMonth();
  saveState();
  render();
  showToast("Subscription reactivated");
}

function closeCart() {
  const drawer = document.getElementById("cartDrawer");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  document.getElementById("mobileCart")?.classList.remove("active");
}

function render() {
  const app = document.getElementById("app");
  const hash = window.location.hash.replace("#", "") || "home";
  const routeChanged = hash !== currentRoute;
  currentRoute = hash;
  carouselIndex = 0;

  if (hash.startsWith("puzzle/")) {
    const puzzle = getPuzzle(hash.split("/")[1]);
    app.innerHTML = puzzle ? renderPuzzleDetail(puzzle) : renderNotFound();
  } else if (hash === "auth") {
    app.innerHTML = isSignedIn() ? renderProfilePage() : renderAuthPage();
  } else if (hash === "orders") {
    app.innerHTML = renderOrdersPage();
  } else if (hash === "leaderboard") {
    app.innerHTML = renderLeaderboardPage();
  } else if (hash === "profile") {
    app.innerHTML = renderProfilePage();
  } else {
    app.innerHTML = renderHomePage();
  }

  wirePageEvents();
  renderCart();
  updateSubscriptionChrome();
  refreshIcons();
  updateMobileActive(hash);
  applyRouteMotion(app);
  setupScrollReveals();
  if (routeChanged) {
    window.scrollTo(0, 0);
    requestAnimationFrame(() => window.scrollTo(0, 0));
  }
}

function renderHomePage() {
  const categories = ["All", ...new Set(puzzles.map((puzzle) => puzzle.category))];
  const visible =
    activeCategory === "All"
      ? puzzles
      : puzzles.filter((puzzle) => puzzle.category === activeCategory);

  return `
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-content">
          <div class="kicker-row">
            <span class="kicker">Doorstep puzzle rentals</span>
            <span class="kicker">Cancel anytime</span>
          </div>
          <h1>Fresh puzzles, every month.</h1>
          <p>Subscribe for ${money(14)}/month, choose premium jigsaws, solve at home, and swap when you are ready for the next box.</p>
          <div class="address-panel" aria-label="Delivery address">
            <div class="address-field">
              <i class="pin-icon" data-lucide="map-pin" aria-hidden="true"></i>
              <input aria-label="Delivery address" value="${escapeText(state.user.address)}" placeholder="Enter delivery address" />
            </div>
            <button class="primary-button" type="button" data-scroll="catalog">${icon("search")} Browse puzzles</button>
          </div>
          <div class="hero-metrics" aria-label="Membership highlights">
            <div class="metric"><strong>2 at a time</strong><span>swap anytime</span></div>
            <div class="metric"><strong>850+</strong><span>member solves</span></div>
            <div class="metric"><strong>24 hr</strong><span>local delivery window</span></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="catalog">
      <div class="section-header">
        <div>
          <p class="eyebrow">Now renting</p>
          <h2>Pick your next table obsession.</h2>
          <p class="section-intro">Premium puzzles, fresh inventory, clean pieces, and completion points when your photo is verified.</p>
        </div>
        <div class="filters" aria-label="Puzzle categories">
          ${categories
            .map(
              (category) => `
                <button class="filter-chip ${category === activeCategory ? "active" : ""}" type="button" data-category="${category}">
                  ${category}
                </button>
              `
            )
            .join("")}
        </div>
      </div>
      <div class="puzzle-grid">
        ${visible.map(renderPuzzleCard).join("")}
      </div>
    </section>

    <section class="plan-band" id="plan">
      <div class="section">
        <div>
          <p class="eyebrow">Membership</p>
          <h2>Browse premium puzzles. Get doorstep delivery.</h2>
          <p class="section-intro">One monthly price, no per-order charge, no late fees, and a rotating queue built for people who finish the box.</p>
        </div>
        <div class="plan-card">
          <div class="plan-price"><strong>$14</strong><span>CAD / month</span></div>
          <ul class="plan-list">
            <li><span class="check-dot">✓</span><span>Keep two puzzles at home at a time.</span></li>
            <li><span class="check-dot">✓</span><span>Delivery and returns included in Toronto pilot zones.</span></li>
            <li><span class="check-dot">✓</span><span>Earn points for verified completed-puzzle photos.</span></li>
          </ul>
          ${
            !isSignedIn()
              ? `<button class="primary-button full" type="button" data-auth-start="signup">${icon("user-plus")} Sign up to subscribe</button>`
              : isSubscribed()
              ? `<a class="primary-button full" href="#profile">${icon("badge-check")} Manage subscription</a>`
              : `<button class="primary-button full" type="button" data-subscribe>${icon("sparkles")} Start subscription</button>`
          }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="row-header">
        <div>
          <p class="eyebrow">How it works</p>
          <h2>Rent, solve, swap.</h2>
        </div>
      </div>
      <div class="journey-grid">
        <article class="journey-card">
          <span>1</span>
          <h3>Choose the box</h3>
          <p>Browse by mood, difficulty, time, and points before adding puzzles to your first delivery.</p>
        </article>
        <article class="journey-card">
          <span>2</span>
          <h3>Track the drop</h3>
          <p>Follow each order from received to delivered with a live-feeling status timeline.</p>
        </article>
        <article class="journey-card">
          <span>3</span>
          <h3>Post the finish</h3>
          <p>Upload your completed puzzle photo, pass simulated verification, and climb the leaderboard.</p>
        </article>
      </div>
    </section>
  `;
}

function renderPuzzleCard(puzzle) {
  return `
    <article class="puzzle-card">
      <a class="puzzle-link" href="#puzzle/${puzzle.id}" aria-label="View ${puzzle.title}">
        <div class="puzzle-cover"><img src="${puzzle.images[0]}" alt="${puzzle.title} puzzle artwork" loading="lazy" /></div>
        <div class="puzzle-card-body">
          <h3>${puzzle.title}</h3>
          <p>${puzzle.tagline}</p>
          <div class="card-meta">
            <span class="chip">${puzzle.pieces} pcs</span>
            <span class="chip">${puzzle.difficulty}</span>
            <span class="chip">${puzzle.points} pts</span>
          </div>
        </div>
      </a>
      <div class="card-actions">
        <button class="${cartButtonClass(puzzle.id)}" type="button" data-add="${puzzle.id}">${cartButtonContent(puzzle.id)}</button>
        <button class="details-mini" type="button" data-view="${puzzle.id}">${icon("info")} Details</button>
      </div>
    </article>
  `;
}

function renderPuzzleDetail(puzzle) {
  const related = puzzles
    .filter((item) => item.id !== puzzle.id && item.category === puzzle.category)
    .slice(0, 4);

  return `
    <section class="detail-page">
      <a class="back-link" href="#home">${icon("arrow-left")} Back to browse</a>
      <div class="detail-shell">
        <div class="carousel" data-carousel="${puzzle.id}">
          <div class="carousel-main">
            <img id="carouselImage" src="${puzzle.images[0]}" alt="${puzzle.title} image ${carouselIndex + 1}" />
            <button class="carousel-button prev" type="button" data-carousel-prev aria-label="Previous image">${icon("chevron-left")}</button>
            <button class="carousel-button next" type="button" data-carousel-next aria-label="Next image">${icon("chevron-right")}</button>
          </div>
          <div class="thumbs">
            ${puzzle.images
              .map(
                (image, index) => `
                  <button class="${index === 0 ? "active" : ""}" type="button" data-thumb="${index}" aria-label="Show image ${index + 1}">
                    <img src="${image}" alt="" />
                  </button>
                `
              )
              .join("")}
          </div>
        </div>

        <div class="detail-copy">
          <p class="eyebrow">${puzzle.category} rental</p>
          <h1>${puzzle.title}</h1>
          <p class="subtitle">${puzzle.tagline}</p>
          <div class="detail-meta">
            <span class="chip">${puzzle.stock}</span>
            <span class="chip">${puzzle.pieces} pieces</span>
            <span class="chip">${puzzle.difficulty}</span>
            <span class="chip">${puzzle.time}</span>
          </div>
          <div class="detail-actions">
            <button class="${cartButtonClass(puzzle.id, "primary-button")}" type="button" data-add="${puzzle.id}">${cartButtonContent(puzzle.id)}</button>
            <button class="secondary-button" type="button" data-open-cart>${icon("shopping-bag")} Review cart</button>
          </div>
          <div class="detail-stats">
            <div class="stat-tile"><strong>${puzzle.points}</strong><span>completion points</span></div>
            <div class="stat-tile"><strong>${puzzle.time}</strong><span>estimated solve</span></div>
            <div class="stat-tile"><strong>$14</strong><span>membership price</span></div>
          </div>
          <div class="description-block">
            <p>${puzzle.description}</p>
            <p>${puzzle.vibe}</p>
          </div>
        </div>
      </div>
    </section>
    ${
      related.length
        ? `<section class="section">
            <div class="row-header"><h2>More like this</h2></div>
            <div class="puzzle-grid">${related.map(renderPuzzleCard).join("")}</div>
          </section>`
        : ""
    }
  `;
}

function renderAuthPage() {
  const loginActive = authMode === "login";
  const knownEmail = state.user.email || state.accounts[0]?.email || "";

  return `
    <section class="page-hero">
      <p class="eyebrow">Account access</p>
      <h1>${loginActive ? "Welcome back." : "Create your account."}</h1>
      <p>${loginActive ? "Sign in to manage rentals, subscription, orders, and rewards." : "Start a profile so your cart, subscription, deliveries, and points stay connected."}</p>
    </section>

    <section class="auth-layout">
      <aside class="auth-copy">
        <p class="eyebrow">Membership</p>
        <h2>$14 CAD/month, then rent without per-order checkout charges.</h2>
        <ul class="plan-list compact">
          <li><span class="check-dot">✓</span><span>Save your delivery profile and cart.</span></li>
          <li><span class="check-dot">✓</span><span>Subscribe once, then place rental orders.</span></li>
          <li><span class="check-dot">✓</span><span>Track deliveries and earn verification points.</span></li>
        </ul>
      </aside>

      <div class="account-card auth-panel">
        <div class="auth-tabs" role="tablist" aria-label="Account mode">
          <button class="${loginActive ? "active" : ""}" type="button" data-auth-mode="login">Log in</button>
          <button class="${!loginActive ? "active" : ""}" type="button" data-auth-mode="signup">Sign up</button>
        </div>
        ${
          loginActive
            ? `<form class="auth-form" data-login-form>
                <label>
                  Email
                  <input name="email" type="email" value="${escapeText(knownEmail)}" autocomplete="email" required />
                </label>
                <label>
                  Password
                  <input name="password" type="password" autocomplete="current-password" required />
                </label>
                <p class="auth-hint">Prototype note: use the password created at sign-up. The existing demo profile uses puzzle123.</p>
                <button class="primary-button full" type="submit">${icon("log-in")} Log in</button>
                <button class="ghost-button full" type="button" data-auth-mode="signup">Create a new account</button>
              </form>`
            : `<form class="auth-form" data-signup-form>
                <label>
                  Full name
                  <input name="name" type="text" autocomplete="name" required />
                </label>
                <label>
                  Email
                  <input name="email" type="email" autocomplete="email" required />
                </label>
                <label>
                  Password
                  <input name="password" type="password" minlength="6" autocomplete="new-password" required />
                </label>
                <label>
                  Delivery address
                  <input name="address" type="text" autocomplete="street-address" required />
                </label>
                <label>
                  City
                  <input name="city" type="text" autocomplete="address-level2" required />
                </label>
                <button class="primary-button full" type="submit">${icon("user-plus")} Create account</button>
                <button class="ghost-button full" type="button" data-auth-mode="login">I already have an account</button>
              </form>`
        }
      </div>
    </section>
  `;
}

function renderOrdersPage() {
  if (!isSignedIn()) {
    authMode = "login";
    return renderAuthPage();
  }

  return `
    <section class="page-hero">
      <p class="eyebrow">My orders</p>
      <h1>Track every box.</h1>
      <p>Your deliveries, completion uploads, and verification rewards live here.</p>
    </section>
    ${
      state.orders.length
        ? `<section class="order-list">${state.orders.map(renderOrderCard).join("")}</section>`
        : `<section class="order-list">
            <div class="empty-state">
              <div>
                <h2>No orders yet.</h2>
                <p>Add puzzles to your cart, start a subscription, and place your first rental order.</p>
                <a class="primary-button" href="#home">${icon("search")} Browse puzzles</a>
              </div>
            </div>
          </section>`
    }
  `;
}

function renderOrderCard(order) {
  const progress = order.statusIndex / (statusSteps.length - 1);
  const style = `--van-left: ${18 + progress * 68}%`;
  return `
    <article class="order-card">
      <div>
        <div class="order-topline">
          <div>
            <h2>${order.id}</h2>
            <p>${escapeText(order.address)}</p>
          </div>
          <span class="verify-pill">${statusSteps[order.statusIndex]}</span>
        </div>

        <div class="order-puzzles">
          ${order.items
            .map((id) => {
              const puzzle = getPuzzle(id);
              return `
                <div class="order-puzzle">
                  <img src="${puzzle.images[0]}" alt="" />
                  <div><strong>${puzzle.title}</strong><span>${puzzle.pieces} pcs - ${puzzle.points} pts</span></div>
                </div>
              `;
            })
            .join("")}
        </div>

        <div class="timeline">
          ${statusSteps
            .map(
              (step, index) => `
                <div class="timeline-step ${index < order.statusIndex ? "done" : ""} ${index === order.statusIndex ? "active" : ""}">
                  <span class="timeline-dot"></span>
                  <div><strong>${step}</strong><span>${index === order.statusIndex ? "Current status" : index < order.statusIndex ? "Done" : "Pending"}</span></div>
                </div>
              `
            )
            .join("")}
        </div>
      </div>

      <aside class="order-side">
        <div class="map-card" style="${style}" aria-label="Delivery progress map">
          <span class="map-route" aria-hidden="true"></span>
          <span class="map-route alt" aria-hidden="true"></span>
          <span class="delivery-box" aria-hidden="true">${icon("package")}</span>
          <span class="delivery-home" aria-hidden="true">${icon("home")}</span>
          <span class="van" aria-hidden="true">${icon("truck")}</span>
        </div>
        <button class="secondary-button" type="button" data-advance-order="${order.id}">
          ${icon("truck")} Simulate delivery update
        </button>
        ${renderUploadCard(order)}
      </aside>
    </article>
  `;
}

function renderUploadCard(order) {
  if (order.verified) {
    return `
      <div class="upload-card">
        <span class="verify-pill">Verified +${order.pointsAwarded} pts</span>
        <p class="muted">Your completed-puzzle photo passed simulated verification.</p>
      </div>
    `;
  }

  const disabled = order.statusIndex < statusSteps.length - 1 ? "disabled" : "";
  const prompt =
    order.statusIndex < statusSteps.length - 1
      ? "Available after delivery"
      : "Upload finished puzzles to earn points!";

  return `
    <div class="upload-card">
      <label>
        ${prompt}
        <input type="file" accept="image/*" data-upload="${order.id}" ${disabled} />
      </label>
      <div class="upload-preview" id="preview-${order.id}"></div>
      <button class="primary-button full" type="button" data-verify="${order.id}" ${order.photo ? "" : "disabled"}>
        ${icon("badge-check")} Verify photo
      </button>
    </div>
  `;
}

function renderLeaderboardPage() {
  const board = [...baseLeaders, ...(isSignedIn() ? [{ ...state.user, me: true }] : [])]
    .sort((a, b) => b.points - a.points)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));
  const me = board.find((entry) => entry.me);

  return `
    <section class="page-hero">
      <p class="eyebrow">Leaderboard</p>
      <h1>Finish, verify, climb.</h1>
      <p>Photo verification turns finished rentals into points and bragging rights.</p>
    </section>
    <section class="leaderboard-layout">
      <div class="leaderboard-panel">
        ${board
          .map(
            (entry) => `
              <div class="leader-row ${entry.me ? "me" : ""}">
                <div class="rank">${entry.rank}</div>
                <div>
                  <strong>${escapeText(entry.name)}</strong>
                  <span>${escapeText(entry.city)} - ${entry.uploads || Math.max(2, 9 - entry.rank)} verified solves</span>
                </div>
                <div class="points">${entry.points}</div>
              </div>
            `
          )
          .join("")}
      </div>

      <aside class="profile-panel">
        ${
          isSignedIn()
            ? `<p class="eyebrow">Your rank</p>
              <div class="profile-score">#${me.rank}</div>
              <p>${state.user.points} points from ${state.user.uploads} verified solve${state.user.uploads === 1 ? "" : "s"}.</p>
              <a class="primary-button full" href="#orders">${icon("upload")} Upload finished puzzles to earn points!</a>`
            : `<p class="eyebrow">Join the board</p>
              <h2>Save your solves.</h2>
              <p>Create an account to upload finished puzzles and start earning points.</p>
              <button class="primary-button full" type="button" data-auth-start="signup">${icon("user-plus")} Sign up</button>`
        }
      </aside>
    </section>
  `;
}

function renderProfilePage() {
  if (!isSignedIn()) {
    authMode = "login";
    return renderAuthPage();
  }

  const active = isSubscribed();
  const statusText = active ? "Active" : state.subscription.status === "canceled" ? "Canceled" : "Not subscribed";
  const startedAt = state.subscription.startedAt
    ? new Date(state.subscription.startedAt).toLocaleDateString("en-CA", {
        month: "short",
        day: "numeric",
        year: "numeric"
      })
    : "Not started";

  return `
    <section class="page-hero">
      <p class="eyebrow">Profile</p>
      <h1>Your account.</h1>
      <p>Manage your delivery details, membership, points, and rental access.</p>
    </section>

    <section class="profile-page">
      <form class="account-card profile-form" data-profile-form>
        <div>
          <p class="eyebrow">Personal info</p>
          <h2>Delivery profile</h2>
        </div>
        <label>
          Full name
          <input name="name" type="text" value="${escapeText(state.user.name)}" required />
        </label>
        <label>
          Email
          <input name="email" type="email" value="${escapeText(state.user.email)}" required />
        </label>
        <label>
          Delivery address
          <input name="address" type="text" value="${escapeText(state.user.address)}" required />
        </label>
        <label>
          City
          <input name="city" type="text" value="${escapeText(state.user.city)}" required />
        </label>
        <button class="primary-button full" type="submit">${icon("save")} Save profile</button>
      </form>

      <aside class="account-card subscription-card">
        <div>
          <p class="eyebrow">Subscription</p>
          <h2>${statusText}</h2>
          <p class="section-intro">Membership is $14 CAD/month. Once active, rental orders do not charge again at checkout.</p>
        </div>
        <div class="subscription-price">
          <strong>$14</strong>
          <span>CAD / month</span>
        </div>
        <div class="subscription-facts">
          <div><span>Status</span><strong>${statusText}</strong></div>
          <div><span>Started</span><strong>${startedAt}</strong></div>
          <div><span>Next billing</span><strong>${active ? nextBillingDate() : "Paused"}</strong></div>
          <div><span>Card</span><strong>${state.subscription.paymentLast4 ? `•••• ${state.subscription.paymentLast4}` : "Not set"}</strong></div>
        </div>
        ${renderSubscriptionAction(active)}
      </aside>

      <aside class="account-card rewards-card">
        <p class="eyebrow">Rewards</p>
        <h2>${state.user.points} points</h2>
        <p>${state.user.uploads} verified finished puzzle${state.user.uploads === 1 ? "" : "s"}.</p>
        <a class="primary-button full" href="#orders">${icon("upload")} Upload finished puzzles to earn points!</a>
      </aside>

      <aside class="account-card debug-card">
        <div>
          <p class="eyebrow">Debug</p>
          <h2>Testing controls</h2>
          <p class="section-intro">Reset the prototype to test sign-up, login, subscription, checkout, and rewards from scratch.</p>
        </div>
        <div class="subscription-facts">
          <div><span>Signed in as</span><strong>${escapeText(state.user.email)}</strong></div>
          <div><span>Saved accounts</span><strong>${state.accounts.length}</strong></div>
        </div>
        <button class="secondary-button full" type="button" data-sign-out>${icon("log-out")} Sign out</button>
        <button class="danger-button full" type="button" data-reset-user>${icon("rotate-ccw")} Reset user for testing</button>
      </aside>
    </section>
  `;
}

function renderSubscriptionAction(active) {
  if (active) {
    return `<button class="secondary-button full" type="button" data-cancel-subscription>${icon("circle-slash")} Cancel subscription</button>`;
  }

  if (state.subscription.status === "canceled") {
    return `<button class="primary-button full" type="button" data-reactivate-subscription>${icon("refresh-cw")} Reactivate subscription</button>`;
  }

  return `<button class="primary-button full" type="button" data-subscribe>${icon("badge-plus")} Start subscription</button>`;
}

function renderNotFound() {
  return `
    <section class="page-hero">
      <p class="eyebrow">Missing puzzle</p>
      <h1>This box slipped away.</h1>
      <p>Head back to the catalog and pick a puzzle that is currently renting.</p>
      <p><a class="primary-button" href="#home">${icon("search")} Browse puzzles</a></p>
    </section>
  `;
}

function renderCart() {
  const cartCount = document.getElementById("cartCount");
  const mobileCartCount = document.getElementById("mobileCartCount");
  const cartItems = document.getElementById("cartItems");
  const checkoutButton = document.getElementById("checkoutButton");
  const cartItemSummary = document.getElementById("cartItemSummary");
  const cartPointsSummary = document.getElementById("cartPointsSummary");
  const cartSubscriptionSummary = document.getElementById("cartSubscriptionSummary");
  const cartAccessNote = document.getElementById("cartAccessNote");
  const totalPoints = state.cart.reduce((total, id) => total + getPuzzle(id).points, 0);

  cartCount.textContent = state.cart.length;
  mobileCartCount.textContent = state.cart.length;
  cartItemSummary.textContent = `${state.cart.length} puzzle${state.cart.length === 1 ? "" : "s"} selected`;
  cartPointsSummary.textContent = `${totalPoints} pts`;
  cartSubscriptionSummary.textContent = !isSignedIn() ? "Sign in" : isSubscribed() ? "Active" : "$14 CAD/mo";
  cartAccessNote.textContent = !isSignedIn()
    ? "Sign in or create an account to subscribe and place rental orders."
    : isSubscribed()
    ? "Subscription active. Placing this rental order will not add another charge."
    : "Subscribe once to unlock rental orders. You will not pay again per order.";

  if (!state.cart.length) {
    cartItems.innerHTML = `<div class="cart-empty"><p>Your next puzzle night starts in the catalog.</p></div>`;
    checkoutButton.disabled = true;
    checkoutButton.innerHTML = `${icon("shopping-cart")} Add puzzles first`;
    refreshIcons();
    return;
  }

  checkoutButton.disabled = false;
  checkoutButton.innerHTML = !isSignedIn()
    ? `${icon("log-in")} Sign in to checkout`
    : isSubscribed()
    ? `${icon("package-check")} Place rental order`
    : `${icon("badge-plus")} Subscribe to checkout`;
  cartItems.innerHTML = state.cart
    .map((id) => {
      const puzzle = getPuzzle(id);
      return `
        <div class="cart-item">
          <img src="${puzzle.images[0]}" alt="" />
          <div>
            <h3>${puzzle.title}</h3>
            <p>${puzzle.pieces} pieces - ${puzzle.points} pts</p>
            <span class="cart-stock">Ready for next box</span>
          </div>
          <button class="remove-button" type="button" data-remove="${id}" aria-label="Remove ${puzzle.title}">${icon("x")}</button>
        </div>
      `;
    })
    .join("");

  cartItems.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => removeFromCart(button.dataset.remove));
  });
  refreshIcons();
}

function syncCartButtons() {
  document.querySelectorAll("[data-add]").forEach((button) => {
    const id = button.dataset.add;
    button.classList.toggle("in-cart", isInCart(id));
    button.innerHTML = cartButtonContent(id);
  });
  refreshIcons();
}

function updateSubscriptionChrome() {
  const pill = document.getElementById("subscriptionPill");
  const accountLink = document.getElementById("accountNavLink");
  const mobileProfileLink = document.querySelector('.mobile-tabbar a[data-tab="profile"]');

  if (accountLink) {
    accountLink.href = isSignedIn() ? "#profile" : "#auth";
    accountLink.textContent = isSignedIn() ? "Profile" : "Sign in";
  }

  if (mobileProfileLink) {
    mobileProfileLink.href = isSignedIn() ? "#profile" : "#auth";
    mobileProfileLink.textContent = isSignedIn() ? "Profile" : "Sign in";
  }

  if (!pill) return;
  pill.href = isSignedIn() ? "#profile" : "#auth";
  pill.textContent = !isSignedIn() ? "Sign in" : isSubscribed() ? "Subscribed" : "$14 CAD/mo";
  pill.classList.toggle("subscribed", isSignedIn() && isSubscribed());
}

function placeOrder() {
  if (!state.cart.length) {
    showToast("Add a puzzle before checking out");
    return;
  }
  if (!isSignedIn()) {
    startAuthFlow("signup", "checkout");
    showToast("Create an account or log in to place rental orders.");
    return;
  }
  if (!isSubscribed()) {
    pendingSubscriptionAction = "place-order";
    openSubscriptionModal();
    showToast("Start a subscription to place rental orders");
    return;
  }

  const order = {
    id: `PIT-${String(Date.now()).slice(-6)}`,
    createdAt: new Date().toISOString(),
    address: state.user.address,
    items: [...state.cart],
    statusIndex: 0,
    photo: null,
    verified: false,
    pointsAwarded: 0
  };

  state.orders.unshift(order);
  state.cart = [];
  saveState();
  renderCart();
  syncCartButtons();
  closeCart();
  showToast("Order received");
  setRoute("orders");
}

function advanceOrder(id) {
  const order = state.orders.find((item) => item.id === id);
  if (!order) return;
  order.statusIndex = Math.min(order.statusIndex + 1, statusSteps.length - 1);
  saveState();
  render();
  showToast(`Delivery update: ${statusSteps[order.statusIndex]}`);
}

function uploadPhoto(orderId, file) {
  const order = state.orders.find((item) => item.id === orderId);
  if (!order || !file) return;

  order.photo = file.name;
  saveState();

  const preview = document.getElementById(`preview-${orderId}`);
  if (preview) {
    preview.classList.add("show");
    preview.innerHTML = `<img src="${URL.createObjectURL(file)}" alt="Uploaded completed puzzle preview" />`;
  }

  const verifyButton = document.querySelector(`[data-verify="${orderId}"]`);
  if (verifyButton) verifyButton.disabled = false;
  showToast("Photo ready for verification");
}

function verifyPhoto(orderId) {
  const order = state.orders.find((item) => item.id === orderId);
  if (!order || order.verified || !order.photo) return;

  const points = order.items.reduce((total, id) => total + getPuzzle(id).points, 0);
  const button = document.querySelector(`[data-verify="${orderId}"]`);
  if (button) {
    button.disabled = true;
    button.textContent = "Verifying...";
  }

  window.setTimeout(() => {
    order.verified = true;
    order.pointsAwarded = points;
    state.user.points += points;
    state.user.uploads += 1;
    saveState();
    render();
    showToast(`Verified. +${points} points added.`);
  }, 1100);
}

function updateCarousel(puzzle, index) {
  carouselIndex = (index + puzzle.images.length) % puzzle.images.length;
  const image = document.getElementById("carouselImage");
  if (image) {
    const setImage = () => {
      image.src = puzzle.images[carouselIndex];
      image.alt = `${puzzle.title} image ${carouselIndex + 1}`;
    };

    window.clearTimeout(updateCarousel.timer);
    if (prefersReducedMotion()) {
      setImage();
    } else {
      image.classList.add("is-swapping");
      updateCarousel.timer = window.setTimeout(() => {
        setImage();
        requestAnimationFrame(() => image.classList.remove("is-swapping"));
      }, 90);
    }
  }
  document.querySelectorAll("[data-thumb]").forEach((thumb) => {
    thumb.classList.toggle("active", Number(thumb.dataset.thumb) === carouselIndex);
  });
}

function applyRouteMotion(app) {
  if (prefersReducedMotion()) return;
  app.classList.remove("route-enter");
  void app.offsetWidth;
  app.classList.add("route-enter");
}

function setupScrollReveals() {
  const targets = [...document.querySelectorAll(revealSelectors.join(","))];

  if (motionObserver) {
    motionObserver.disconnect();
    motionObserver = null;
  }

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  motionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        motionObserver?.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.12
    }
  );

  targets.forEach((target, index) => {
    target.classList.add("reveal-on-scroll");
    target.style.setProperty("--reveal-delay", `${(index % 6) * 55}ms`);
    motionObserver.observe(target);
  });
}

function wirePageEvents() {
  document.querySelectorAll("[data-add]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const added = addToCart(button.dataset.add);
      if (!isMobileViewport() || !added) {
        openCart();
      }
    });
  });

  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => setRoute(`puzzle/${button.dataset.view}`));
  });

  document.querySelectorAll("[data-open-cart]").forEach((button) => {
    button.addEventListener("click", openCart);
  });

  document.querySelectorAll("[data-subscribe]").forEach((button) => {
    button.addEventListener("click", openSubscriptionModal);
  });

  document.querySelectorAll("[data-auth-start]").forEach((button) => {
    button.addEventListener("click", () => startAuthFlow(button.dataset.authStart));
  });

  document.querySelectorAll("[data-auth-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      authMode = button.dataset.authMode;
      render();
    });
  });

  document.querySelectorAll("[data-login-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      loginUser(new FormData(form));
    });
  });

  document.querySelectorAll("[data-signup-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      signUpUser(new FormData(form));
    });
  });

  document.querySelectorAll("[data-cancel-subscription]").forEach((button) => {
    button.addEventListener("click", cancelSubscription);
  });

  document.querySelectorAll("[data-reactivate-subscription]").forEach((button) => {
    button.addEventListener("click", reactivateSubscription);
  });

  document.querySelectorAll("[data-sign-out]").forEach((button) => {
    button.addEventListener("click", signOutUser);
  });

  document.querySelectorAll("[data-reset-user]").forEach((button) => {
    button.addEventListener("click", resetPrototypeUser);
  });

  document.querySelectorAll("[data-profile-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      updateProfile(new FormData(form));
    });
  });

  document.querySelectorAll("[data-scroll]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      render();
      document.getElementById("catalog")?.scrollIntoView({ block: "start" });
    });
  });

  const carousel = document.querySelector("[data-carousel]");
  if (carousel) {
    const puzzle = getPuzzle(carousel.dataset.carousel);
    document.querySelector("[data-carousel-prev]")?.addEventListener("click", () => {
      updateCarousel(puzzle, carouselIndex - 1);
    });
    document.querySelector("[data-carousel-next]")?.addEventListener("click", () => {
      updateCarousel(puzzle, carouselIndex + 1);
    });
    document.querySelectorAll("[data-thumb]").forEach((thumb) => {
      thumb.addEventListener("click", () => updateCarousel(puzzle, Number(thumb.dataset.thumb)));
    });
  }

  document.querySelectorAll("[data-advance-order]").forEach((button) => {
    button.addEventListener("click", () => advanceOrder(button.dataset.advanceOrder));
  });

  document.querySelectorAll("[data-upload]").forEach((input) => {
    input.addEventListener("change", () => uploadPhoto(input.dataset.upload, input.files[0]));
  });

  document.querySelectorAll("[data-verify]").forEach((button) => {
    button.addEventListener("click", () => verifyPhoto(button.dataset.verify));
  });
}

function updateMobileActive(hash) {
  const top = hash.startsWith("puzzle/")
    ? "home"
    : hash === "auth" || (!isSignedIn() && hash === "profile")
      ? "auth"
      : hash || "home";
  document.querySelectorAll(".desktop-nav a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${top}`);
  });
  document.querySelectorAll(".mobile-tabbar a").forEach((link) => {
    link.classList.toggle("active", link.dataset.tab === (top === "auth" ? "profile" : top));
  });
  document.getElementById("mobileCart")?.classList.toggle("active", false);
}

function boot() {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  document.getElementById("openCart").addEventListener("click", openCart);
  document.getElementById("mobileCart").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCart);
  document.getElementById("cartDrawer").addEventListener("click", (event) => {
    if (event.target.id === "cartDrawer") closeCart();
  });
  document.getElementById("checkoutButton").addEventListener("click", () => {
    if (!isSignedIn()) {
      startAuthFlow("signup", "checkout");
      showToast("Create an account or log in to place rental orders.");
    } else if (isSubscribed()) {
      placeOrder();
    } else {
      pendingSubscriptionAction = "place-order";
      openSubscriptionModal();
    }
  });
  document.getElementById("subscriptionForm").addEventListener("submit", (event) => {
    event.preventDefault();
    startSubscription(new FormData(event.currentTarget));
  });

  window.addEventListener("hashchange", render);
  render();
  refreshIcons();
}

boot();
