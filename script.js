/*
===============================================
    SahiDaam.pk - General Script & Rewards Logic
===============================================
*/

const CORS_PROXY = 'https://api.allorigins.win/get?url=';

let sahiPoints = parseInt(localStorage.getItem('sahiPoints')) || 0;

// Expanded Product Data
const liveProductsData = [
    {
        id: 1, name: "Apple iPhone 15 Pro Max (256GB)", category: "mobiles", subcategory: "apple",
        image: "https://shopusaproducts.com/wp-content/uploads/2023/11/1700684277_iPhone_15_Pro_Max_Natural_Titanium_PDP_Image_Position-1__en-US_302dcdcc-2a3c-44cd-bcd0-a92ef83c3167.jpg",
        images: [
            "https://shopusaproducts.com/wp-content/uploads/2023/11/1700684277_iPhone_15_Pro_Max_Natural_Titanium_PDP_Image_Position-1__en-US_302dcdcc-2a3c-44cd-bcd0-a92ef83c3167.jpg",
            "https://i5.walmartimages.com/seo/Apple-iPhone-15-Pro-Max-256GB-Blue-Titanium-AT-T_d354b321-4d3f-4e1b-b78f-ef81fcd95c4b.9c824c74a9db432ef52bc8565b93d052.jpeg",
            "https://www.apple.com/v/iphone-15-pro/c/images/overview/closer-look/all_colors__eppfcocn9mky_large.jpg"
        ],
        urls: { priceoye: "https://priceoye.pk/mobiles/apple/apple-iphone-15-pro-max", telemart: "https://www.telemart.pk/apple-iphone-15-pro-max-256gb-non-pta-black-titanium.html" },
        directLinks: { daraz: "https://www.daraz.pk/catalog/?q=iphone+15+pro+max", aliexpress: "https://www.aliexpress.com/wholesale?SearchText=iphone+15+pro+max" },
        prices: { daraz: 485000, priceoye: 479000, telemart: 482000, aliexpress: 450000 }, rating: 4.9, reviews: 312, purchases: 1200
    },
    {
        id: 2, name: "Samsung Galaxy S24 Ultra", category: "mobiles", subcategory: "samsung",
        image: "https://images.samsung.com/ae/smartphones/galaxy-s24-ultra/buy/product_color_titanium_gray.png",
        images: [
            "https://images.samsung.com/ae/smartphones/galaxy-s24-ultra/buy/product_color_titanium_gray.png",
            "https://images.samsung.com/is/image/samsung/p6pim/in/sm-s928bztqins/gallery/in-galaxy-s24-s928-sm-s928bztqins-539573350?$650_519_PNG$"
        ],
        urls: { priceoye: "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24-ultra", telemart: "https://www.telemart.pk/samsung-galaxy-s24-ultra-12gb-512gb-pta-approved.html" },
        directLinks: { daraz: "https://www.daraz.pk/catalog/?q=samsung+s24+ultra", aliexpress: "https://www.aliexpress.com/wholesale?SearchText=samsung+s24+ultra" },
        prices: { daraz: 395000, priceoye: 388000, telemart: 391000, aliexpress: null }, rating: 4.8, reviews: 450, purchases: 800
    },
    {
        id: 3, name: "Apple MacBook Pro M3 (14-inch)", category: "mobiles", subcategory: "laptops",
        image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697230830200", urls: {},
        directLinks: { daraz: "https://www.daraz.pk/catalog/?q=macbook+pro+m3" },
        prices: { daraz: 510000, priceoye: null, telemart: 495000 }, rating: 5.0, reviews: 128, purchases: 430
    },
    {
        id: 4, name: "Sony WH-1000XM5 Headphones", category: "electronics", subcategory: "audio",
        image: "https://m.media-amazon.com/images/I/41KTIsqjqfL._AC_SY879_.jpg", urls: {},
        directLinks: { aliexpress: "https://www.aliexpress.com/", daraz: "https://www.daraz.pk/" },
        prices: { daraz: 85000, priceoye: 82000, telemart: 83500 }, rating: 4.7, reviews: 890, purchases: 3200
    },
    {
        id: 5, name: "Samsung 65\" QLED 4K Smart TV", category: "electronics", subcategory: "tv",
        image: "https://images.samsung.com/is/image/samsung/p6pim/pk/qa65q60bakzpk/gallery/pk-qled-q60b-qa65q60bakzpk-532205164?$650_519_PNG$", urls: {},
        directLinks: { daraz: "https://www.daraz.pk/" },
        prices: { daraz: 245000, priceoye: null, telemart: 239000 }, rating: 4.8, reviews: 215, purchases: 560
    },
    {
        id: 6, name: "Nike Air Force 1 '07", category: "fashion", subcategory: "shoes",
        image: "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/b7d9211c-26e7-431a-ac24-b0540fb3c00f/air-force-1-07-shoes-WrLlWX.png", urls: {},
        directLinks: { daraz: "https://www.daraz.pk/", aliexpress: "https://www.aliexpress.com/" },
        prices: { daraz: 35000, priceoye: null, telemart: null, aliexpress: 28000 }, rating: 4.5, reviews: 1540, purchases: 8900
    },
    {
        id: 7, name: "Dawlance 1.5 Ton Inverter AC", category: "electronics", subcategory: "appliances",
        image: "https://www.dawlance.com.pk/wp-content/uploads/2021/03/Elegance-Inverter.png", urls: {},
        directLinks: { daraz: "https://www.daraz.pk/", telemart: "https://www.telemart.pk/" },
        prices: { daraz: 125000, priceoye: null, telemart: 122000 }, rating: 4.4, reviews: 85, purchases: 1200
    },
    {
        id: 8, name: "Spigen Ultra Hybrid Case S24 Ultra", category: "cases", subcategory: "phone_cases",
        image: "https://m.media-amazon.com/images/I/61Nl-qgZ6GL._AC_SX679_.jpg", urls: {},
        directLinks: { daraz: "https://www.daraz.pk/", aliexpress: "https://www.aliexpress.com/" },
        prices: { daraz: 4500, priceoye: null, telemart: null, aliexpress: 3200 }, rating: 4.6, reviews: 2310, purchases: 14500
    },
    {
        id: 9, name: "Sony PlayStation 5 (Slim) Disc Console", category: "electronics", subcategory: "gaming",
        image: "https://gamenation.pk/cdn/shop/files/ps5-slim-disc-edition1.jpg?v=1700683078",
        images: [
            "https://gamenation.pk/cdn/shop/files/ps5-slim-disc-edition1.jpg?v=1700683078",
            "https://direct.playstation.com/content/dam/global_pd/ps5-slim-disc-console/hero/ps5-slim-disc-console-hero.png"
        ],
        urls: {},
        directLinks: { daraz: "https://www.daraz.pk/", telemart: "https://www.telemart.pk/" },
        prices: { daraz: 165000, priceoye: 158000, telemart: 160000, aliexpress: null }, rating: 4.8, reviews: 512, purchases: 2200
    },
    {
        id: 10, name: "Haier 1.5 Ton DC Inverter AC (18HR)", category: "electronics", subcategory: "appliances",
        image: "https://www.haier.com/pk/air-conditioners/hsu-18hnk03t/ar_20220623_104859_22B8B11516F5E3ECFDBE0D1C43BE7554.png",
        images: [
            "https://www.haier.com/pk/air-conditioners/hsu-18hnk03t/ar_20220623_104859_22B8B11516F5E3ECFDBE0D1C43BE7554.png"
        ],
        urls: {},
        directLinks: { daraz: "https://www.daraz.pk/", telemart: "https://www.telemart.pk/" },
        prices: { daraz: 135000, priceoye: null, telemart: 132000, aliexpress: null }, rating: 4.5, reviews: 180, purchases: 950
    }
];

// Formatting
const formatPrice = (price) => new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(price);
const cleanPriceString = (str) => { if (!str) return null; const num = str.replace(/[^0-9]/g, ''); return num ? parseInt(num, 10) : null; };

// Scrapers
const fetchPriceOyePrice = async (url) => { try { const response = await fetch(`${CORS_PROXY}${encodeURIComponent(url)}`); const data = await response.json(); const doc = new DOMParser().parseFromString(data.contents, 'text/html'); const priceElement = doc.querySelector('.summary-price.text-black.price-size-m'); return priceElement ? cleanPriceString(priceElement.textContent) : null; } catch (e) { return null; } };
const fetchTelemartPrice = async (url) => { try { const response = await fetch(`${CORS_PROXY}${encodeURIComponent(url)}`); const data = await response.json(); const doc = new DOMParser().parseFromString(data.contents, 'text/html'); const priceElement = doc.querySelector('.price-box.price-final_price .price, .product-info-price .price'); return priceElement ? cleanPriceString(priceElement.textContent) : null; } catch (e) { return null; } };

let currentData = [...liveProductsData];
let currentCategory = 'all';
let currentSubcategory = 'all';

const productGrid = document.getElementById('productGrid');
const resultCount = document.getElementById('resultCount');

const renderLoadingGrid = () => {
    productGrid.innerHTML = `<div class="text-center" style="grid-column: 1/-1; padding: 4rem 0;"><i class='bx bx-loader-alt bx-spin' style='font-size: 3rem; color: var(--primary);'></i><h3 style="margin-top: 1rem;">Scanning SahiDaam Network...</h3><p class="text-muted">Fetching live prices securely.</p></div>`;
};

const updatePointsUI = () => {
    const ptsDisplay = document.getElementById('userPointsDisplay');
    const badge = document.getElementById('navPointsBadge');
    if (sahiPoints > 0) badge.style.display = 'inline-flex';
    ptsDisplay.textContent = sahiPoints;
    localStorage.setItem('sahiPoints', sahiPoints);
};

const showRewardsToast = (points) => {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerHTML = `<i class='bx bxs-gift' style="font-size: 1.8rem; color: #fbbf24;"></i> <div><strong style="display:block;">Awesome!</strong> You just earned <span style="color:#fbbf24">+${points}</span> SahiPoints by shopping!</div>`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.animation = 'fadeOut 0.4s forwards'; setTimeout(() => toast.remove(), 400); }, 4000);
};

// Startup Fetch
const bootstrapLivePrices = async () => {
    updatePointsUI();
    renderLoadingGrid();
    for (let product of liveProductsData) {
        if (product.urls.priceoye) { const poPrice = await fetchPriceOyePrice(product.urls.priceoye); if (poPrice) product.prices.priceoye = poPrice; }
        if (product.urls.telemart) { const tmPrice = await fetchTelemartPrice(product.urls.telemart); if (tmPrice) product.prices.telemart = tmPrice; }

        // Mock fallback
        if (!product.prices.priceoye && product.category === 'mobiles') product.prices.priceoye = Math.floor(Math.random() * 20000) + product.prices.daraz - 10000;
        if (!product.prices.telemart && product.category === 'mobiles') product.prices.telemart = Math.floor(Math.random() * 20000) + product.prices.daraz - 10000;
    }
    renderProducts(currentData);
};

const getLowestPriceInfo = (pricesObj) => {
    let lowestVal = Infinity; let lowestStore = '';
    for (const [store, price] of Object.entries(pricesObj)) { if (price !== null && price < lowestVal) { lowestVal = price; lowestStore = store; } }
    return { price: lowestVal === Infinity ? null : lowestVal, store: lowestStore };
};

// Global Carousel Logic
window.moveCarousel = (btn, dir, total) => {
    const container = btn.parentElement;
    const track = container.querySelector('.carousel-track');
    let currentIndex = parseInt(container.getAttribute('data-index') || '0');
    currentIndex += dir;
    if (currentIndex < 0) currentIndex = total - 1;
    if (currentIndex >= total) currentIndex = 0;

    container.setAttribute('data-index', currentIndex);
    const offset = -(currentIndex * 100 / total);
    track.style.transform = `translateX(${offset}%)`;
};

// Main render
const renderProducts = (data) => {
    productGrid.innerHTML = '';
    resultCount.textContent = `Showing ${data.length} results`;

    if (data.length === 0) {
        productGrid.innerHTML = '<div class="text-center" style="grid-column: 1/-1"><p>No items found for this specific category yet.</p></div>';
        return;
    }

    data.forEach((product, index) => {
        const lowestInfo = getLowestPriceInfo(product.prices);
        let storesHTML = '';
        const storeNames = { daraz: 'Daraz', priceoye: 'PriceOye', telemart: 'Telemart' };

        for (const [storeId, storeDisplayName] of Object.entries(storeNames)) {
            const price = product.prices[storeId];
            const isLowest = (storeId === lowestInfo.store);

            if (price) {
                const isSale = product.saleStore === storeId;
                storesHTML += `
                    <div class="store-row ${isLowest ? 'lowest-row' : ''}" ${isSale ? 'style="border: 1px solid #f97316; background: rgba(249, 115, 22, 0.1);"' : ''}>
                        <span class="store-name">${storeDisplayName}</span>
                        <span class="store-price">
                            ${formatPrice(price)} 
                            ${isSale ? `<span style="font-size:0.7rem; color:#f97316; margin-left:5px; font-weight:800;">${product.saleText}</span>` : ''}
                            ${isLowest && !isSale ? '<span style="font-size:0.7rem; color:var(--accent); margin-left:5px;">🔥 Sahi Daam</span>' : ''}
                        </span>
                    </div>
                `;
            } else if (['priceoye', 'telemart'].includes(storeId) && product.urls[storeId]) {
                storesHTML += `<div class="store-row"><span class="store-name">${storeDisplayName}</span><span class="out-of-stock">Checking / N/A</span></div>`;
            }
        }

        let extLinksHTML = '';
        if (product.directLinks) {
            for (const [store, link] of Object.entries(product.directLinks)) {
                let icon = store === 'daraz' ? "<i class='bx bx-cart-alt'></i>" : store === 'aliexpress' ? "<i class='bx bx-globe'></i>" : "<i class='bx bxs-store'></i>";
                let name = store.charAt(0).toUpperCase() + store.slice(1);
                extLinksHTML += `<a href="${link}" target="_blank" class="external-link affiliate-link">${icon} ${name}</a>`;
            }
        }

        const purchases = product.purchases || (Math.floor(Math.random() * 90) * 10 + 100); // mock purchases

        const itemImages = product.images || [product.image];
        let imageHTML = '';
        if (itemImages.length > 1) {
            imageHTML = `
                <div class="carousel-container" data-index="0" style="position: relative; width: 100%; height: 100%; overflow: hidden;">
                    <div class="carousel-track" style="display: flex; transition: transform 0.4s ease; width: ${itemImages.length * 100}%; height: 100%;">
                        ${itemImages.map(img => `<img src="${img}" alt="${product.name}" class="product-image" style="width: ${100 / itemImages.length}%; object-fit: contain;">`).join('')}
                    </div>
                    <button class="carousel-btn prev-btn" onclick="moveCarousel(this, -1, ${itemImages.length})" style="position: absolute; left: 0; top: 50%; transform: translateY(-50%); background: rgba(0,0,0,0.5); color: white; border: none; padding: 5px; cursor: pointer; z-index: 10;"><i class='bx bx-chevron-left'></i></button>
                    <button class="carousel-btn next-btn" onclick="moveCarousel(this, 1, ${itemImages.length})" style="position: absolute; right: 0; top: 50%; transform: translateY(-50%); background: rgba(0,0,0,0.5); color: white; border: none; padding: 5px; cursor: pointer; z-index: 10;"><i class='bx bx-chevron-right'></i></button>
                </div>
            `;
        } else {
            imageHTML = `<img src="${itemImages[0]}" alt="${product.name}" class="product-image" style="object-fit: contain;">`;
        }

        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animation = `fadeInUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards ${(index % 12) * 0.08}s`;
        card.style.opacity = '0';
        card.innerHTML = `
            <div style="position: absolute; top: 10px; left: 10px; display: flex; flex-direction: column; gap: 5px; z-index: 20;">
                <button class="btn-icon fav-btn" data-id="${product.id}" title="Save Item" style="background: rgba(0,0,0,0.6); color: white; border: 1px solid rgba(255,255,255,0.2); cursor: pointer; border-radius: 50%; width: 32px; height: 32px; display: flex; justify-content: center; align-items: center;"><i class='bx bx-heart'></i></button>
                <button class="btn-icon share-btn" data-id="${product.id}" title="Share" style="background: rgba(0,0,0,0.6); color: white; border: 1px solid rgba(255,255,255,0.2); cursor: pointer; border-radius: 50%; width: 32px; height: 32px; display: flex; justify-content: center; align-items: center;"><i class='bx bx-share-alt'></i></button>
            </div>
            ${lowestInfo.price ? `<div class="lowest-price-tag" style="z-index: 20;"><i class='bx bx-check-shield'></i> Verified</div>` : ''}
            
            <div class="product-image-wrapper">${imageHTML}</div>

            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                <h3 class="card-title" style="flex:1;">${product.name}</h3>
                <div style="font-size:0.85rem; color:#fbbf24; font-weight:600; white-space:nowrap; margin-left:10px; display:flex; flex-direction:column; align-items:flex-end;">
                    <div>${product.rating} <i class='bx bxs-star'></i> <span style="font-size:0.7rem; color:var(--text-muted);">(${product.reviews})</span></div>
                    <span style="font-size:0.65rem; color: #10b981; margin-top:0.2rem; font-weight:500;">🛒 ${purchases}+ bought</span>
                </div>
            </div>
            <div class="store-prices">${storesHTML}</div>
            ${extLinksHTML ? `<div class="direct-links"><strong>Earn Pts via Vendor: </strong>${extLinksHTML}</div>` : ''}
            <div class="card-actions" style="margin-top: 1rem; display: flex; gap: 0.5rem; position: relative; z-index: 20;">
                <button class="btn btn-outline btn-sm view-history-btn" style="flex:1; padding: 0.4rem;" data-id="${product.id}"><i class='bx bx-line-chart'></i> Track</button>
                <button class="btn btn-primary btn-sm order-now-btn" style="flex:1; padding: 0.4rem;" data-id="${product.id}"><i class='bx bx-cart-add'></i> Order Now</button>
            </div>
        `;
        productGrid.appendChild(card);
    });

    // Affiliate Link Click Rewards binding
    document.querySelectorAll('.affiliate-link').forEach(link => {
        link.addEventListener('click', () => {
            sahiPoints += 100;
            updatePointsUI();
            showRewardsToast(100);
        });
    });

    document.querySelectorAll('.view-history-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            const product = liveProductsData.find(p => p.id === id);
            openHistoryModal(product);
        });
    });

    document.querySelectorAll('.order-now-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            const product = liveProductsData.find(p => p.id === id);
            openCheckoutModal(product);
        });
    });

    // Fav & Share interactions
    document.querySelectorAll('.fav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const icon = btn.querySelector('i');
            if (icon.classList.contains('bx-heart')) {
                icon.classList.replace('bx-heart', 'bxs-heart');
                icon.style.color = '#f43f5e';
                showRewardsToast("10 Points! Item Saved to Favorites.");
                sahiPoints += 10; updatePointsUI();
            } else {
                icon.classList.replace('bxs-heart', 'bx-heart');
                icon.style.color = 'white';
            }
        });
    });

    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.getAttribute('data-id'));
            const product = liveProductsData.find(p => p.id === id);

            const shareText = `Check out ${product.name} on SahiDaam! Lowest Price Found!`;
            const shareUrl = encodeURIComponent(window.location.href);

            const waShare = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + window.location.href)}`;
            const fbShare = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${encodeURIComponent(shareText)}`;

            if (confirm("Share this product on WhatsApp? (Click cancel for Facebook)")) {
                window.open(waShare, '_blank');
            } else {
                window.open(fbShare, '_blank');
            }
        });
    });
};

/* --- Navigation & Subcategory Logic --- */
const navSearchInput = document.getElementById('navSearchInput');
const heroSearchInput = document.getElementById('heroSearchInput');
const heroSearchBtn = document.getElementById('heroSearchBtn');
const sortSelect = document.getElementById('sortSelect');

// Subpage Simulation DOM Elements
const heroSection = document.getElementById('heroSection');
const categoryBannerSection = document.getElementById('categoryBannerSection');
const catBannerTitle = document.getElementById('catBannerTitle');
const catBannerIcon = document.getElementById('catBannerIcon');

const resetToHome = () => {
    heroSection.style.display = 'flex';
    categoryBannerSection.style.display = 'none';
    currentCategory = 'all';
    currentSubcategory = 'all';
    document.querySelectorAll('.cat-item, .sub-item').forEach(c => c.classList.remove('active'));
    document.querySelector('.cat-item[data-cat="all"]').classList.add('active');
    filterAndSort();
};

document.getElementById('navHomeBtn').addEventListener('click', resetToHome);
document.getElementById('homeLogoBtn').addEventListener('click', resetToHome);

// Map categories to icons
const catIcons = { "mobiles": "<i class='bx bx-mobile-alt'></i>", "electronics": "<i class='bx bx-laptop'></i>", "fashion": "<i class='bx bx-closet'></i>", "cases": "<i class='bx bx-shield-quarter'></i>", "all": "<i class='bx bx-category'></i>" };

document.querySelectorAll('.cat-item').forEach(mainCat => {
    mainCat.addEventListener('click', (e) => {
        if (e.target.classList.contains('sub-item')) return;
        document.querySelectorAll('.cat-item, .sub-item').forEach(c => c.classList.remove('active'));
        mainCat.classList.add('active');

        currentCategory = mainCat.getAttribute('data-cat');
        currentSubcategory = 'all';

        if (currentCategory === 'all') {
            resetToHome();
        } else {
            heroSection.style.display = 'none';
            categoryBannerSection.style.display = 'block';
            catBannerTitle.textContent = mainCat.childNodes[0].textContent.trim();
            catBannerIcon.innerHTML = catIcons[currentCategory] || catIcons['all'];
            filterAndSort();
        }
    });
});

document.querySelectorAll('.sub-item').forEach(subCat => {
    subCat.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('.cat-item, .sub-item').forEach(c => c.classList.remove('active'));
        const parentCat = subCat.closest('.cat-item');
        parentCat.classList.add('active');
        subCat.classList.add('active');

        currentCategory = parentCat.getAttribute('data-cat');
        currentSubcategory = subCat.getAttribute('data-sub');

        // Emulate subpage swap
        heroSection.style.display = 'none';
        categoryBannerSection.style.display = 'block';
        catBannerTitle.textContent = subCat.textContent;
        catBannerIcon.innerHTML = catIcons[currentCategory];

        filterAndSort();
        // Hide immediately to feel like a "click navigation" closing dropdown
        const drop = parentCat.querySelector('.dropdown-menu');
        drop.style.visibility = 'hidden';
        setTimeout(() => drop.style.visibility = '', 100);
    });
});

const filterAndSort = () => {
    // Nav bar search uses normal product filtering
    const term = navSearchInput.value.toLowerCase();
    let filtered = liveProductsData.filter(p => {
        const matchCat = currentCategory === 'all' || p.category === currentCategory;
        const matchSub = currentSubcategory === 'all' || p.subcategory === currentSubcategory;
        const matchSearch = p.name.toLowerCase().includes(term);
        return matchCat && matchSub && matchSearch;
    });

    // Sort logic
    const sortVal = sortSelect.value;
    if (sortVal === 'price-low') {
        filtered.sort((a, b) => getLowestPriceInfo(a.prices).price - getLowestPriceInfo(b.prices).price);
    } else if (sortVal === 'price-high') {
        filtered.sort((a, b) => getLowestPriceInfo(b.prices).price - getLowestPriceInfo(a.prices).price);
    }
    renderProducts(filtered);
};

// Hero Search explicitly handles finding the mock specific product and scrolling down
const compareHeroSearch = () => {
    const compareTerm = heroSearchInput.value.toLowerCase();
    if (compareTerm.trim() !== "") {
        // Find best match in our database (e.g. laptop hp)
        let exactMatches = liveProductsData.filter(p => p.name.toLowerCase().includes(compareTerm) || compareTerm.includes(p.subcategory));

        // Emulate scrolling to results and showing found items
        renderProducts(exactMatches.length > 0 ? exactMatches : liveProductsData);
        document.getElementById('categories').scrollIntoView({ behavior: 'smooth' });
    }
}

navSearchInput.addEventListener('input', () => { filterAndSort(); });
sortSelect.addEventListener('change', filterAndSort);

heroSearchBtn.addEventListener('click', () => { compareHeroSearch(); });
heroSearchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') compareHeroSearch();
});


/* REWARDS MODAL LOGIC */
const rewardsModal = document.getElementById('rewardsModal');
const closeRewardsModalBtn = document.getElementById('closeRewardsModal');
const rewardsNavBtn = document.getElementById('rewardsNavBtn');
const teaserRewardsBtn = document.getElementById('teaserRewardsBtn');
const navPointsBadge = document.getElementById('navPointsBadge');
const modalPointsValue = document.getElementById('modalPointsValue');

const openRewardsModal = () => {
    modalPointsValue.textContent = sahiPoints;
    rewardsModal.classList.add('active');
    document.body.style.overflow = 'hidden';
};
const closeRewardsModal = () => {
    rewardsModal.classList.remove('active');
    document.body.style.overflow = 'auto';
};

rewardsNavBtn.addEventListener('click', (e) => { e.preventDefault(); openRewardsModal(); });
teaserRewardsBtn.addEventListener('click', openRewardsModal);
navPointsBadge.addEventListener('click', openRewardsModal);
closeRewardsModalBtn.addEventListener('click', closeRewardsModal);
rewardsModal.addEventListener('click', (e) => { if (e.target === rewardsModal) closeRewardsModal(); });

// Voucher Redeem
const redeemDarazBtn = document.getElementById('redeemDarazBtn');
redeemDarazBtn.addEventListener('click', () => {
    if (sahiPoints >= 1000) {
        sahiPoints -= 1000;
        updatePointsUI();
        modalPointsValue.textContent = sahiPoints;
        alert("Success! Your Daraz Rs. 500 voucher code: SAHI-500-XDQ. We've copied it for you!");
    } else {
        alert("Not enough points! You need 1000 Pts to redeem this voucher.");
    }
});


/* CHECKOUT MODAL LOGIC */
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckoutModalBtn = document.getElementById('closeCheckoutModal');
const checkoutProductTitle = document.getElementById('checkoutProductTitle');
const checkoutPriceLabel = document.getElementById('checkoutPrice');
const checkoutForm = document.getElementById('checkoutForm');

let currentCheckoutProduct = null;

const openCheckoutModal = (product) => {
    currentCheckoutProduct = product;
    checkoutProductTitle.textContent = product.name;
    const productSummaryEl = document.getElementById('checkoutProductSummary');
    if (productSummaryEl) productSummaryEl.textContent = product.name.length > 38 ? product.name.substring(0, 36) + '...' : product.name;
    const lowest = getLowestPriceInfo(product.prices).price;
    checkoutPriceLabel.textContent = lowest ? formatPrice(lowest) : 'N/A';
    checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

const closeCheckoutModalFunc = () => {
    checkoutModal.classList.remove('active');
    document.body.style.overflow = 'auto';
};

closeCheckoutModalBtn.addEventListener('click', closeCheckoutModalFunc);
checkoutModal.addEventListener('click', (e) => { if (e.target === checkoutModal) closeCheckoutModalFunc(); });

checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = checkoutForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> Order bheja ja raha hai...';
    btn.disabled = true;

    const name = document.getElementById('orderName').value;
    const phone = document.getElementById('orderPhone').value;
    const email = document.getElementById('orderEmail').value;
    const city = document.getElementById('orderCity').value;
    const qty = document.getElementById('orderQty').value;
    const address = document.getElementById('orderAddress').value;
    const payMethod = document.querySelector('input[name="payMethod"]:checked')?.value || 'cod';
    const notes = document.getElementById('orderNotes').value;

    const payLabels = { cod: 'Cash on Delivery', easypaisa: 'Easypaisa', jazzcash: 'JazzCash' };

    setTimeout(() => {
        alert(
            `✅ Order Successfully Placed!\n\n` +
            `Product: ${currentCheckoutProduct.name}\n` +
            `Quantity: ${qty}\n` +
            `Customer: ${name}\n` +
            `Phone: +92${phone}\n` +
            `City: ${city}\n` +
            `Address: ${address}\n` +
            `Payment: ${payLabels[payMethod]}\n` +
            (email ? `Email: ${email}\n` : '') +
            (notes ? `Notes: ${notes}\n` : '') +
            `\nHumara vendor aap se 24 ghante mein WhatsApp ya call pe rabta karega. Shukriya! 🙏`
        );
        closeCheckoutModalFunc();
        checkoutForm.reset();
        btn.innerHTML = originalText;
        btn.disabled = false;
    }, 1500);
});


/* CHART HISTORY MODAL */
const historyModal = document.getElementById('historyModal');
const closeHistoryModalBtn = document.getElementById('closeModal');
const modalProductName = document.getElementById('modalProductName');
let currentChart = null;

const openHistoryModal = (product) => {
    modalProductName.textContent = product.name;
    historyModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    const lowest = getLowestPriceInfo(product.prices).price;
    const basePrice = lowest || 10000;
    const labels = Array.from({ length: 15 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (14 - i)); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); });
    const dataPoints = labels.map(() => Math.round(basePrice + ((Math.random() - 0.2) * (basePrice * 0.05))));

    const ctx = document.getElementById('priceChart').getContext('2d');
    if (currentChart) currentChart.destroy();
    currentChart = new Chart(ctx, { type: 'line', data: { labels: labels, datasets: [{ label: 'SahiDaam Tracker (PKR)', data: dataPoints, borderColor: '#f43f5e', backgroundColor: 'rgba(244, 63, 94, 0.15)', borderWidth: 3, tension: 0.4, fill: true, pointBackgroundColor: '#f43f5e', pointRadius: 4, pointHoverRadius: 6 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#f8fafc', font: { family: "'Outfit', sans-serif" } } }, tooltip: { callbacks: { label: function (context) { return formatPrice(context.raw); } } } }, scales: { y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } }, x: { ticks: { color: '#94a3b8' }, grid: { display: false } } } } });
};
const closeHistoryModalFunc = () => { historyModal.classList.remove('active'); document.body.style.overflow = 'auto'; };
closeHistoryModalBtn.addEventListener('click', closeHistoryModalFunc);
historyModal.addEventListener('click', (e) => { if (e.target === historyModal) closeHistoryModalFunc(); });

/* LOGIN MODAL LOGIC */
const openLoginModalFunc = () => {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    } else {
        console.error("loginModal not found in DOM");
        alert("Error: Login Modal missing from DOM");
    }
};

const closeLoginModalFunc = () => {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
};

const openLoginBtn = document.getElementById('openLoginBtn');
if (openLoginBtn) openLoginBtn.addEventListener('click', openLoginModalFunc);

const closeLoginModalBtn = document.getElementById('closeLoginModal');
if (closeLoginModalBtn) closeLoginModalBtn.addEventListener('click', closeLoginModalFunc);

document.addEventListener('click', (e) => {
    const modal = document.getElementById('loginModal');
    if (modal && e.target === modal) closeLoginModalFunc();
});

const googleLoginBtn = document.getElementById('googleLoginBtn');
if (googleLoginBtn) {
    googleLoginBtn.addEventListener('click', () => {
        googleLoginBtn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> Connecting...';
        setTimeout(() => {
            closeLoginModalFunc();
            if (openLoginBtn) openLoginBtn.innerHTML = "<i class='bx bx-user-circle'></i> Profile";
            alert("Success! Logged in via Google.");
        }, 1200);
    });
}

const phoneLoginForm = document.getElementById('phoneLoginForm');
if (phoneLoginForm) {
    phoneLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const phoneInput = document.getElementById('phoneNumber').value;
        const btn = phoneLoginForm.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> Sending OTP...';
        setTimeout(() => {
            const otpPrompt = prompt(`We sent a code to +92 ${phoneInput}. Enter OTP:`);
            if (otpPrompt) { closeLoginModalFunc(); if (openLoginBtn) openLoginBtn.innerHTML = "<i class='bx bx-user-circle'></i> Profile"; alert("Success! Logged in."); }
            btn.innerHTML = originalText;
        }, 1500);
    });
} // Added missing brace

bootstrapLivePrices();

/* WHATSAPP WIDGET LOGIC */
const waFloatBtn = document.getElementById('waFloatBtn');
const waChatBox = document.getElementById('waChatBox');
const waCloseBtn = document.getElementById('waCloseBtn');

// WhatsApp Chat widget — uses visibility/opacity for smooth open/close animation
const waOpen = () => {
    waChatBox.style.visibility = 'visible';
    waChatBox.style.opacity = '1';
    waChatBox.style.pointerEvents = 'auto';
    waChatBox.style.transform = 'scale(1) translateY(0)';
    waFloatBtn.style.transform = 'scale(0.9)';
};
const waClose = () => {
    waChatBox.style.visibility = 'hidden';
    waChatBox.style.opacity = '0';
    waChatBox.style.pointerEvents = 'none';
    waChatBox.style.transform = 'scale(0.85) translateY(10px)';
    waFloatBtn.style.transform = 'scale(1)';
};

if (waFloatBtn && waChatBox && waCloseBtn) {
    waFloatBtn.addEventListener('click', () => {
        const isOpen = waChatBox.style.opacity === '1';
        isOpen ? waClose() : waOpen();
    });
    waCloseBtn.addEventListener('click', waClose);
}
