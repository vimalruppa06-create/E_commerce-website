const RAW_INVENTORY_SCHEMAS = [
    // Footwear Group
    { id: 1, category: "Footwear", name: "Nike Air Max Ultimate", price: 4999, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=80" },
    { id: 2, category: "Footwear", name: "Adidas Pulse Sneakers", price: 3999, img: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=500&auto=format&fit=crop&q=80" },
    { id: 3, category: "Footwear", name: "Puma Nitro Charged", price: 2499, img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&auto=format&fit=crop&q=80" },
    { id: 4, category: "Footwear", name: "Asics Gel-Kayano", price: 3299, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&auto=format&fit=crop&q=80" },
    { id: 5, category: "Footwear", name: "Timberland Premium Boots", price: 5999, img: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500&auto=format&fit=crop&q=80" },
    { id: 6, category: "Footwear", name: "Classic Leather Loafers", price: 2199, img: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500&auto=format&fit=crop&q=80" },
    
    // Electronics Group
    { id: 7, category: "Electronics", name: "Apple iPhone 16 Pro", price: 89999, img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=80" },
    { id: 8, category: "Electronics", name: "Samsung Galaxy S26 Ultra", price: 74999, img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=80" },
    { id: 9, category: "Electronics", name: "OnePlus Nord 15 Fluid", price: 54999, img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=80" },
    { id: 10, category: "Electronics", name: "Sony WH-1000XM5 Studio", price: 5499, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80" },
    { id: 11, category: "Electronics", name: "boAt Rockerz 450 Pro", price: 1999, img: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&auto=format&fit=crop&q=80" },
    { id: 12, category: "Electronics", name: "Apex Smart Watch Matrix", price: 2999, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80" },
    { id: 13, category: "Electronics", name: "Razer DeathAdder Mouse", price: 999, img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&auto=format&fit=crop&q=80" },
    { id: 14, category: "Electronics", name: "Corsair Mechanical Keyboard", price: 1799, img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=80" },
    { id: 15, category: "Electronics", name: "Apple MacBook Air M3", price: 104999, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=80" },
    { id: 16, category: "Electronics", name: "Dell Inspiron MultiTask", price: 59999, img: "https://images.unsplash.com/photo-1496181130204-755241524eab?w=500&auto=format&fit=crop&q=80" },
    { id: 17, category: "Electronics", name: "JBL Flip Audio Bass Speaker", price: 2499, img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&auto=format&fit=crop&q=80" },
    { id: 18, category: "Electronics", name: "Canon EOS Rebel DSLR", price: 45999, img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&auto=format&fit=crop&q=80" },
    
    // Accessories & Components Group
    { id: 19, category: "Electronics", name: "Anker PowerCore Backup Cell", price: 1299, img: "https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?w=500&auto=format&fit=crop&q=80" },
    { id: 20, category: "Electronics", name: "LG UltraWide Monitor", price: 11999, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=80" },
    { id: 21, category: "Electronics", name: "HP LaserJet Compact Printer", price: 8999, img: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500&auto=format&fit=crop&q=80" },
    { id: 22, category: "Electronics", name: "Apple iPad Air Tablet", price: 25999, img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop&q=80" },
    { id: 23, category: "Electronics", name: "Apple AirPods Pro Spatial", price: 14999, img: "https://images.unsplash.com/photo-1588449668365-d15e397f6787?w=500&auto=format&fit=crop&q=80" },
    { id: 24, category: "Electronics", name: "Barista Espresso Maker", price: 3499, img: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&auto=format&fit=crop&q=80" },
    
    // Apparel Accents Group
    { id: 25, category: "Apparel", name: "Urban Ridge Backpack", price: 1299, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=80" },
    { id: 26, category: "Apparel", name: "RayBan Aviator Glasses", price: 899, img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format&fit=crop&q=80" },
    { id: 27, category: "Apparel", name: "Biker Leather Jacket", price: 2999, img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&auto=format&fit=crop&q=80" },
    { id: 28, category: "Apparel", name: "Classic Soft Cotton Comfort Tee", price: 699, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop&q=80" },
    { id: 29, category: "Apparel", name: "Designer Traditional Kurti", price: 999, img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format&fit=crop&q=80" },
    { id: 30, category: "Apparel", name: "Ergonomic Office Chair", price: 6999, img: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=500&auto=format&fit=crop&q=80" }
];

const HERO_SLIDESHOW_DECK = [
    { title: "Premium Acoustic Soundscapes", desc: "Isolate immersive engineering via advanced Sony Studio vectors built for sound perfection.", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80" },
    { title: "Engineered Speed Execution", desc: "Secure supreme response speed matching dynamically through original Nike Air track engineering units.", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80" },
    { title: "Bespoke Outerwear Accents", desc: "Upgrade structural lifestyle visibility parameters utilizing curated real leather apparel segments.", img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80" },
    { title: "Ecosystem Smart Matrix", desc: "Synchronize processing schedules and timeline updates directly from your wrist terminal.", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80" },
    { title: "Mobile Computational Power", desc: "Experience peak technical frame rendering with the new secure high-speed mobile architecture.", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80" },
    { title: "Minimalist Essential Comfort", desc: "Breathable structural weave threads meticulously crafted for everyday relaxed coordination.", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop&q=80" }
];

let activeShoppingPayload = JSON.parse(localStorage.getItem('cached_cart_sphere')) || [];
let activeWishlistPayload = JSON.parse(localStorage.getItem('cached_wish_sphere')) || [];
let currentlySelectedCategoryToken = "All";
let explicitSearchQueryLexicon = "";
let currentHeroSlideIndex = 0;

const inventoryGrid = document.getElementById("inventoryGrid");
const cartCount = document.getElementById("cartCount");
const wishlistCount = document.getElementById("wishlistCount");
const globalSearch = document.getElementById("globalSearch");

document.addEventListener("DOMContentLoaded", () => {
    evaluateStateAndRebuildDOM();
    startFlashSaleCountdown();
    initiateHeroSlideshowLoop();
});

function initiateHeroSlideshowLoop() {
    const heroImgElement = document.getElementById("dynamic-hero-img");
    const heroTitleElement = document.getElementById("hero-title");
    const heroDescElement = document.getElementById("hero-desc");

    setInterval(() => {
        currentHeroSlideIndex = (currentHeroSlideIndex + 1) % HERO_SLIDESHOW_DECK.length;
        const nextSlideData = HERO_SLIDESHOW_DECK[currentHeroSlideIndex];
        
        if (heroImgElement) heroImgElement.style.opacity = 0;
        
        setTimeout(() => {
            if (heroImgElement) {
                heroImgElement.src = nextSlideData.img;
                heroImgElement.style.opacity = 1;
            }
            if (heroTitleElement) heroTitleElement.innerText = nextSlideData.title;
            if (heroDescElement) heroDescElement.innerText = nextSlideData.desc;
        }, 500);
    }, 3000);
}

function evaluateStateAndRebuildDOM() {
    let processedCollection = RAW_INVENTORY_SCHEMAS;

    if (currentlySelectedCategoryToken !== "All") {
        processedCollection = processedCollection.filter(item => item.category === currentlySelectedCategoryToken);
    }

    if (explicitSearchQueryLexicon.trim() !== "") {
        processedCollection = processedCollection.filter(item => 
            item.name.toLowerCase().includes(explicitSearchQueryLexicon) ||
            item.category.toLowerCase().includes(explicitSearchQueryLexicon)
        );
    }

    const countElement = document.getElementById("productResultsCount");
    if (countElement) {
        countElement.innerText = `Showing ${processedCollection.length} items found inside inventory repository`;
    }

    if (!inventoryGrid) return;
    
    inventoryGrid.innerHTML = "";
    if(processedCollection.length === 0) {
        inventoryGrid.innerHTML = `<div class="col-12 text-center w-100 py-5"><i class="fa-solid fa-box-open fs-1 text-muted mb-3"></i><h4>No matching products located inside index.</h4></div>`;
        return;
    }

    processedCollection.forEach((product) => {
        const isInWishlist = activeWishlistPayload.includes(product.id);
        const wishHeartIcon = isInWishlist ? "fa-solid fa-heart" : "fa-regular fa-heart";

        inventoryGrid.innerHTML += `
            <div class="col animate-fade">
                <div class="card product-card">
                    <span class="badge bg-danger badge-sale">SALE -20%</span>
                    <button class="wishlist-btn-absolute" onclick="toggleWishlistState(${product.id})" aria-label="Save to Wishlist">
                        <i class="${wishHeartIcon}"></i>
                    </button>
                    <div class="product-img-wrapper" onclick="triggerQuickViewModal(${product.id})">
                        <img src="${product.img}" alt="${product.name}" loading="lazy">
                    </div>
                    <div class="card-body">
                        <small class="text-uppercase tracking-wider font-monospace text-muted small">${product.category}</small>
                        <h5 class="product-title" onclick="triggerQuickViewModal(${product.id})">${product.name}</h5>
                        <div class="d-flex justify-content-between align-items-center mt-auto">
                            <div>
                                <div class="rating-stars mb-1">
                                    <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                                </div>
                                <span class="price-tag">₹${product.price}</span>
                            </div>
                            <button class="btn btn-outline-primary btn-sm rounded-pill px-3" onclick="injectItemToCart(${product.id})">
                                <i class="fa-solid fa-plus me-1"></i> Add
                            </button>
                        </div>
                    </div>
                </div>
            </div>`;
    });
    
    synchronizeInterfaceCounters();
}

// Global filter hooks called from HTML layout buttons
window.filterCategory = function(categoryToken) {
    currentlySelectedCategoryToken = categoryToken;
    const tabCards = document.querySelectorAll("#categoryTabs .category-card");
    tabCards.forEach(card => card.classList.remove("active"));
    
    const clickedCard = event.currentTarget;
    if (clickedCard && clickedCard.classList) {
        clickedCard.classList.add("active");
    }
    evaluateStateAndRebuildDOM();
};

if (globalSearch) {
    globalSearch.addEventListener("input", (e) => {
        explicitSearchQueryLexicon = e.target.value.toLowerCase();
        evaluateStateAndRebuildDOM();
    });
}

function startFlashSaleCountdown() {
    let targetHours = 4, targetMinutes = 34, targetSeconds = 19;
    const hDisplay = document.getElementById("timer-h");
    const mDisplay = document.getElementById("timer-m");
    const sDisplay = document.getElementById("timer-s");

    setInterval(() => {
        if(targetSeconds > 0) targetSeconds--;
        else {
            targetSeconds = 59;
            if(targetMinutes > 0) targetMinutes--;
            else {
                targetMinutes = 59;
                if(targetHours > 0) targetHours--;
            }
        }
        if(hDisplay) hDisplay.innerText = String(targetHours).padStart(2, '0');
        if(mDisplay) mDisplay.innerText = String(targetMinutes).padStart(2, '0');
        if(sDisplay) sDisplay.innerText = String(targetSeconds).padStart(2, '0');
    }, 1000);
}

window.injectItemToCart = function(id) {
    const matchedItem = RAW_INVENTORY_SCHEMAS.find(p => p.id === id);
    const existingGroup = activeShoppingPayload.find(p => p.id === id);
    if(existingGroup) {
        existingGroup.quantity += 1;
    } else {
        activeShoppingPayload.push({ ...matchedItem, quantity: 1 });
    }
    localStorage.setItem('cached_cart_sphere', JSON.stringify(activeShoppingPayload));
    synchronizeInterfaceCounters();
    renderCartInterfaceStructure();
};

window.modifyCartQuantity = function(id, delta) {
    const targetPayloadIndex = activeShoppingPayload.findIndex(p => p.id === id);
    if(targetPayloadIndex !== -1) {
        activeShoppingPayload[targetPayloadIndex].quantity += delta;
        if(activeShoppingPayload[targetPayloadIndex].quantity <= 0) {
            activeShoppingPayload.splice(targetPayloadIndex, 1);
        }
        localStorage.setItem('cached_cart_sphere', JSON.stringify(activeShoppingPayload));
        synchronizeInterfaceCounters();
        renderCartInterfaceStructure();
    }
};

window.toggleWishlistState = function(id) {
    const searchTokenIndex = activeWishlistPayload.indexOf(id);
    if(searchTokenIndex === -1) {
        activeWishlistPayload.push(id);
    } else {
        activeWishlistPayload.splice(searchTokenIndex, 1);
    }
    localStorage.setItem('cached_wish_sphere', JSON.stringify(activeWishlistPayload));
    evaluateStateAndRebuildDOM();
    renderWishlistInterfaceStructure();
};

function synchronizeInterfaceCounters() {
    if(cartCount) cartCount.innerText = activeShoppingPayload.reduce((sum, item) => sum + item.quantity, 0);
    if(wishlistCount) wishlistCount.innerText = activeWishlistPayload.length;
}

function renderCartInterfaceStructure() {
    const container = document.getElementById("cartContainer");
    if(!container) return;
    
    if(activeShoppingPayload.length === 0) {
        container.innerHTML = `<div class="text-center my-auto"><i class="fa-solid fa-basket-shopping display-1 text-muted mb-3"></i><h5>Your active cart is empty</h5></div>`;
        return;
    }
    let coreAccumulatorHTML = `<div class="flex-grow-1 overflow-auto pe-2">`;
    let absolutePriceSummation = 0;
    
    activeShoppingPayload.forEach(item => {
        absolutePriceSummation += (item.price * item.quantity);
        coreAccumulatorHTML += `
            <div class="d-flex align-items-center justify-content-between mb-3 p-2 bg-light rounded border">
                <img src="${item.img}" class="cart-item-img border shadow-sm me-2" alt="">
                <div class="flex-grow-1 min-w-0">
                    <h6 class="text-truncate m-0 fw-bold small">${item.name}</h6>
                    <span class="text-success small fw-bold">₹${item.price}</span>
                </div>
                <div class="d-flex align-items-center gap-1 ms-2">
                    <button class="btn btn-sm btn-light border py-0 px-2" onclick="modifyCartQuantity(${item.id}, -1)">-</button>
                    <span class="small fw-bold px-1">${item.quantity}</span>
                    <button class="btn btn-sm btn-light border py-0 px-2" onclick="modifyCartQuantity(${item.id}, 1)">+</button>
                </div>
            </div>`;
    });
    coreAccumulatorHTML += `</div>`;
    coreAccumulatorHTML += `
        <div class="border-top pt-3 mt-auto">
            <div class="d-flex justify-content-between mb-3"><h5 class="m-0 fw-bold">Total Bill:</h5><h4 class="m-0 text-success fw-bold">₹${absolutePriceSummation}</h4></div>
            <button class="btn btn-primary w-100 py-2 fw-bold" onclick="alert('Proceeding to automated payment gateway routing pipeline emulation mock system!')"><i class="fa-solid fa-credit-card me-2"></i>Secure Checkout</button>
        </div>`;
    container.innerHTML = coreAccumulatorHTML;
}

function renderWishlistInterfaceStructure() {
    const container = document.getElementById("wishlistContainer");
    if(!container) return;
    
    if(activeWishlistPayload.length === 0) {
        container.innerHTML = `<div class="text-center py-4"><i class="fa-solid fa-heart-broken fs-1 text-muted mb-2"></i><p class="m-0 text-muted">No products saved to wishlist yet</p></div>`;
        return;
    }
    container.innerHTML = "";
    activeWishlistPayload.forEach(id => {
        const item = RAW_INVENTORY_SCHEMAS.find(p => p.id === id);
        if(item) {
            container.innerHTML += `
                <div class="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                    <div class="d-flex align-items-center gap-3">
                        <img src="${item.img}" style="width:50px;height:50px;object-fit:contain;" alt="">
                        <div><h6 class="m-0 fw-bold">${item.name}</h6><small class="text-success fw-bold">₹${item.price}</small></div>
                    </div>
                    <div class="d-flex gap-2">
                        <button class="btn btn-primary btn-sm" onclick="injectItemToCart(${item.id})"><i class="fa-solid fa-cart-plus"></i></button>
                        <button class="btn btn-danger btn-sm" onclick="toggleWishlistState(${item.id})"><i class="fa-solid fa-trash-can"></i></button>
                    </div>
                </div>`;
        }
    });
}

window.triggerQuickViewModal = function(id) {
    const targetProductObj = RAW_INVENTORY_SCHEMAS.find(p => p.id === id);
    const destinationTargetNode = document.getElementById("quickViewContent");
    if(!targetProductObj || !destinationTargetNode) return;

    destinationTargetNode.innerHTML = `
        <div class="modal-header border-0"><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
        <div class="modal-body p-4 pt-0">
            <div class="row g-4">
                <div class="col-md-6 text-center bg-white p-3 rounded border d-flex align-items-center justify-content-center" style="height:340px;">
                    <img src="${targetProductObj.img}" class="img-fluid max-h-100" style="max-height:100%; object-fit:contain;" alt="">
                </div>
                <div class="col-md-6 d-flex flex-column">
                    <span class="badge bg-primary align-self-start mb-2">${targetProductObj.category}</span>
                    <h3 class="fw-bold mb-2">${targetProductObj.name}</h3>
                    <div class="rating-stars mb-3"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><span class="text-muted small ms-2">(4.9 out of 5 ratings)</span></div>
                    <h2 class="text-success fw-bold mb-3">₹${targetProductObj.price}</h2>
                    <p class="text-muted small mb-4">This verified premium selection incorporates real-time distribution architecture nodes. Fully built to elevate experiential framework standards across the design matrix ecosystem pipeline.</p>
                    <div class="d-flex gap-2 mt-auto">
                        <button class="btn btn-primary flex-grow-1 py-2 fw-bold" onclick="injectItemToCart(${targetProductObj.id})"><i class="fa-solid fa-cart-shopping me-2"></i>Add To Active Cart</button>
                        <button class="btn btn-outline-danger px-3" onclick="toggleWishlistState(${targetProductObj.id})"><i class="fa-solid fa-heart"></i></button>
                    </div>
                </div>
            </div>
        </div>`;
    
    const bootstrapQuickModalRef = new bootstrap.Modal(document.getElementById('productQuickViewModal'));
    bootstrapQuickModalRef.show();
};

window.toggleDarkMode = function() {
    document.body.classList.toggle("dark-mode");
    const btn = document.getElementById("darkModeBtn");
    if(btn) {
        const isDark = document.body.classList.contains("dark-mode");
        btn.innerHTML = isDark ? `<i class="fa-solid fa-sun text-warning"></i>` : `<i class="fa-solid fa-moon"></i>`;
    }
};

// Bind side effects to operational drawer clicks
const offcanvasElement = document.getElementById('cartOffcanvas');
if (offcanvasElement) {
    offcanvasElement.addEventListener('show.bs.offcanvas', renderCartInterfaceStructure);
}
const wishlistElement = document.getElementById('wishlistModal');
if (wishlistElement) {
    wishlistElement.addEventListener('show.bs.modal', renderWishlistInterfaceStructure);
}