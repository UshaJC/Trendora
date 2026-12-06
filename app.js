/* ==========================================================================
   TRENDORA — LUXURY ATELIER NOIR MULTI-PAGE APPLICATION ENGINE
   Features:
   - Full Multi-Page Navigation with 6 Dedicated Category Pages:
     * Accessories, Glasses, Suits, Casuals, Footwares, Cosmatics
   - 1:1 Matching Landing Page Orbit Wheel (irish grover, great vibes, 140px circles, R=215px)
   - Synchronized Cross-Page Shopping Bag (localStorage persistence)
   - Real-time Slide-out Cart Drawer with Promo Code (TRENDORA20)
   - Interactive Checkout Confirmation & Live Toasts
   - Dual-mode support for index.html, category pages, and login.html
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. PRODUCT CATALOG DATA (6 CURATED DROPS PER CATEGORY = 36 PIECES)
  // ==========================================================================
  const PRODUCTS = [
    // ------------------------------------------------------------------------
    // 1. ACCESSORIES (accessories.html)
    // ------------------------------------------------------------------------
    {
      id: 'trnd-acc-01',
      title: 'Sculptural Sterling Silver Choker',
      category: 'accessories',
      price: 85,
      originalPrice: 110,
      badge: 'Exclusive',
      badgeClass: 'badge-exclusive',
      rating: 4.9,
      reviews: 28,
      sizes: ['One Size'],
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-acc-02',
      title: 'Japanese Calfskin Crossbody Pouch',
      category: 'accessories',
      price: 195,
      originalPrice: null,
      badge: 'New Season',
      badgeClass: 'badge-new',
      rating: 5.0,
      reviews: 46,
      sizes: ['One Size'],
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-acc-03',
      title: 'Heavy Iron Link Pendant Chain',
      category: 'accessories',
      price: 75,
      originalPrice: 95,
      badge: 'Popular',
      badgeClass: 'badge-bestseller',
      rating: 4.8,
      reviews: 19,
      sizes: ['One Size'],
      image: 'https://images.unsplash.com/photo-1535295972055-1c762f4483e5?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-acc-04',
      title: 'Barbed Wire Sterling Silver Cuff',
      category: 'accessories',
      price: 120,
      originalPrice: 145,
      badge: 'Handcrafted',
      badgeClass: 'badge-exclusive',
      rating: 4.9,
      reviews: 32,
      sizes: ['S/M', 'M/L'],
      image: 'https://images.unsplash.com/photo-1611591475152-4783113828af?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-acc-05',
      title: 'Architectural Leather Body Harness',
      category: 'accessories',
      price: 160,
      originalPrice: 210,
      badge: 'Runway',
      badgeClass: 'badge-exclusive',
      rating: 5.0,
      reviews: 41,
      sizes: ['Adjustable'],
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-acc-06',
      title: 'Obsidian Monolith Signet Ring',
      category: 'accessories',
      price: 90,
      originalPrice: null,
      badge: 'Core Noir',
      badgeClass: 'badge-new',
      rating: 4.7,
      reviews: 15,
      sizes: ['7', '8', '9', '10', '11'],
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
    },

    // ------------------------------------------------------------------------
    // 2. GLASSES (glasses.html)
    // ------------------------------------------------------------------------
    {
      id: 'trnd-gls-01',
      title: 'Titanium Wire Geometric Spectacles',
      category: 'glasses',
      price: 165,
      originalPrice: 195,
      badge: 'Atelier',
      badgeClass: 'badge-exclusive',
      rating: 4.9,
      reviews: 34,
      sizes: ['Universal'],
      image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-gls-02',
      title: 'Noir Architectural Half-Rim Frames',
      category: 'glasses',
      price: 185,
      originalPrice: null,
      badge: 'New Season',
      badgeClass: 'badge-new',
      rating: 4.7,
      reviews: 22,
      sizes: ['Universal'],
      image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-gls-03',
      title: 'Cyber-Noir Smoke Oval Sunglasses',
      category: 'glasses',
      price: 210,
      originalPrice: 250,
      badge: 'Runway',
      badgeClass: 'badge-exclusive',
      rating: 4.9,
      reviews: 58,
      sizes: ['Universal'],
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-gls-04',
      title: 'Matte Black Hexagonal Frame Glasses',
      category: 'glasses',
      price: 175,
      originalPrice: 210,
      badge: 'Bestseller',
      badgeClass: 'badge-bestseller',
      rating: 4.8,
      reviews: 43,
      sizes: ['Universal'],
      image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-gls-05',
      title: 'Minimalist Rimless Silver Shades',
      category: 'glasses',
      price: 190,
      originalPrice: null,
      badge: 'Limited Edition',
      badgeClass: 'badge-exclusive',
      rating: 5.0,
      reviews: 37,
      sizes: ['Universal'],
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-gls-06',
      title: 'Deep Smoke Acetate Shield Frames',
      category: 'glasses',
      price: 225,
      originalPrice: 270,
      badge: 'Exclusive',
      badgeClass: 'badge-new',
      rating: 4.8,
      reviews: 29,
      sizes: ['Universal'],
      image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=800&q=80'
    },

    // ------------------------------------------------------------------------
    // 3. SUITS (suits.html)
    // ------------------------------------------------------------------------
    {
      id: 'trnd-sut-01',
      title: 'Tokyo Tailored Pleated Wide Trousers',
      category: 'suits',
      price: 145,
      originalPrice: null,
      badge: 'Bestseller',
      badgeClass: 'badge-bestseller',
      rating: 5.0,
      reviews: 95,
      sizes: ['28', '30', '32', '34'],
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-sut-02',
      title: 'Asymmetric Raw Wool Double-Breasted Blazer',
      category: 'suits',
      price: 320,
      originalPrice: 380,
      badge: 'Runway',
      badgeClass: 'badge-exclusive',
      rating: 4.9,
      reviews: 51,
      sizes: ['S', 'M', 'L', 'XL'],
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-sut-03',
      title: 'Monochrome Oversized Drape Suit Set',
      category: 'suits',
      price: 410,
      originalPrice: 480,
      badge: 'Limited Run',
      badgeClass: 'badge-exclusive',
      rating: 5.0,
      reviews: 33,
      sizes: ['M', 'L', 'XL'],
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-sut-04',
      title: 'Deconstructed Charcoal Wool Waistcoat',
      category: 'suits',
      price: 180,
      originalPrice: 220,
      badge: 'Tailored',
      badgeClass: 'badge-new',
      rating: 4.8,
      reviews: 26,
      sizes: ['S', 'M', 'L'],
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-sut-05',
      title: 'Midnight Satin Lapel Tuxedo Blazer',
      category: 'suits',
      price: 350,
      originalPrice: null,
      badge: 'Atelier',
      badgeClass: 'badge-exclusive',
      rating: 4.9,
      reviews: 62,
      sizes: ['38R', '40R', '42R'],
      image: 'https://images.unsplash.com/photo-1550614000-4895a10e1bfd?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-sut-06',
      title: 'Architectural High-Waist Tux Trousers',
      category: 'suits',
      price: 165,
      originalPrice: 195,
      badge: 'Essential',
      badgeClass: 'badge-bestseller',
      rating: 4.8,
      reviews: 44,
      sizes: ['29', '31', '33'],
      image: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=800&q=80'
    },

    // ------------------------------------------------------------------------
    // 4. CASUALS (casuals.html)
    // ------------------------------------------------------------------------
    {
      id: 'trnd-cas-01',
      title: 'Heavyweight Washed Oversized Hoodie',
      category: 'casuals',
      price: 125,
      originalPrice: 150,
      badge: 'New Season',
      badgeClass: 'badge-new',
      rating: 4.8,
      reviews: 68,
      sizes: ['M', 'L', 'XL'],
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-cas-02',
      title: 'Architectural Ribbed Knit Turtleneck',
      category: 'casuals',
      price: 110,
      originalPrice: 135,
      badge: 'Core',
      badgeClass: 'badge-exclusive',
      rating: 4.8,
      reviews: 42,
      sizes: ['S', 'M', 'L'],
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-cas-03',
      title: 'Monochrome Double-Breasted Trench',
      category: 'casuals',
      price: 285,
      originalPrice: 340,
      badge: 'Iconic',
      badgeClass: 'badge-exclusive',
      rating: 4.9,
      reviews: 42,
      sizes: ['S', 'M', 'L', 'XL'],
      image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-cas-04',
      title: 'Raw Japanese Selvedge Relaxed Cargo Pants',
      category: 'casuals',
      price: 175,
      originalPrice: null,
      badge: 'Denim',
      badgeClass: 'badge-bestseller',
      rating: 4.9,
      reviews: 57,
      sizes: ['30', '32', '34', '36'],
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-cas-05',
      title: 'Distressed Acid-Wash Noir Graphic Tee',
      category: 'casuals',
      price: 65,
      originalPrice: 80,
      badge: 'Streetwear',
      badgeClass: 'badge-new',
      rating: 4.7,
      reviews: 73,
      sizes: ['S', 'M', 'L', 'XL'],
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-cas-06',
      title: 'Oversized Bonded Wool Cardigan Coat',
      category: 'casuals',
      price: 240,
      originalPrice: 290,
      badge: 'Winter Drop',
      badgeClass: 'badge-exclusive',
      rating: 5.0,
      reviews: 38,
      sizes: ['M', 'L'],
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80'
    },

    // ------------------------------------------------------------------------
    // 5. FOOTWARES (footwares.html)
    // ------------------------------------------------------------------------
    {
      id: 'trnd-fot-01',
      title: 'Noir Ribbon Stiletto Pumps',
      category: 'footwares',
      price: 245,
      originalPrice: 290,
      badge: 'Editorial',
      badgeClass: 'badge-exclusive',
      rating: 4.9,
      reviews: 37,
      sizes: ['36', '37', '38', '39', '40'],
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-fot-02',
      title: 'Glossy Chunky Platform Pumps',
      category: 'footwares',
      price: 220,
      originalPrice: null,
      badge: 'Popular',
      badgeClass: 'badge-bestseller',
      rating: 4.7,
      reviews: 29,
      sizes: ['36', '37', '38', '39', '40'],
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-fot-03',
      title: 'Pointed Sculptural Ankle Boots',
      category: 'footwares',
      price: 295,
      originalPrice: 350,
      badge: 'Runway',
      badgeClass: 'badge-exclusive',
      rating: 5.0,
      reviews: 48,
      sizes: ['37', '38', '39', '40', '41'],
      image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-fot-04',
      title: 'Matte Leather Knee-High Combat Boots',
      category: 'footwares',
      price: 310,
      originalPrice: 370,
      badge: 'Exclusive',
      badgeClass: 'badge-exclusive',
      rating: 4.9,
      reviews: 56,
      sizes: ['38', '39', '40', '41', '42'],
      image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-fot-05',
      title: 'Minimalist Strappy Heel Sandals',
      category: 'footwares',
      price: 195,
      originalPrice: null,
      badge: 'Atelier',
      badgeClass: 'badge-new',
      rating: 4.8,
      reviews: 31,
      sizes: ['36', '37', '38', '39'],
      image: 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-fot-06',
      title: 'Architectural Steel-Tip Derby Shoes',
      category: 'footwares',
      price: 265,
      originalPrice: 315,
      badge: 'Handmade',
      badgeClass: 'badge-bestseller',
      rating: 4.9,
      reviews: 39,
      sizes: ['40', '41', '42', '43', '44'],
      image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80'
    },

    // ------------------------------------------------------------------------
    // 6. COSMATICS (cosmatics.html) — REPLACED TATTOOS
    // ------------------------------------------------------------------------
    {
      id: 'trnd-cos-01',
      title: 'Noir Obsidian Velvet Matte Lipstick',
      category: 'cosmatics',
      price: 42,
      originalPrice: 55,
      badge: 'Bestseller',
      badgeClass: 'badge-bestseller',
      rating: 4.9,
      reviews: 64,
      sizes: ['Standard'],
      image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-cos-02',
      title: 'Architectural Silver Shimmer Pigment Pot',
      category: 'cosmatics',
      price: 36,
      originalPrice: null,
      badge: 'New Season',
      badgeClass: 'badge-new',
      rating: 4.8,
      reviews: 39,
      sizes: ['Standard'],
      image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-cos-03',
      title: 'Midnight Precision Waterproof Kohl Eyeliner',
      category: 'cosmatics',
      price: 28,
      originalPrice: 35,
      badge: 'Essential',
      badgeClass: 'badge-exclusive',
      rating: 5.0,
      reviews: 82,
      sizes: ['Standard'],
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-cos-04',
      title: 'Luminescent Moonlit Liquid Highlighter',
      category: 'cosmatics',
      price: 45,
      originalPrice: null,
      badge: 'Editorial',
      badgeClass: 'badge-new',
      rating: 4.9,
      reviews: 47,
      sizes: ['30ml'],
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-cos-05',
      title: 'Matte Obsidian Multi-Chrome Nail Lacquer',
      category: 'cosmatics',
      price: 22,
      originalPrice: 28,
      badge: 'Limited',
      badgeClass: 'badge-exclusive',
      rating: 4.7,
      reviews: 51,
      sizes: ['15ml'],
      image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'trnd-cos-06',
      title: 'Atelier Noir Eau De Parfum (Cedar & Incense)',
      category: 'cosmatics',
      price: 125,
      originalPrice: 150,
      badge: 'Signature',
      badgeClass: 'badge-exclusive',
      rating: 5.0,
      reviews: 94,
      sizes: ['50ml', '100ml'],
      image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80'
    }
  ];

  // ==========================================================================
  // 2. STATE MANAGEMENT & LOCAL STORAGE PERSISTENCE
  // ==========================================================================
  let currentUser = {
    name: 'Atelier Guest',
    email: 'guest@trendora.com',
    verified: false
  };

  // Load cart from localStorage
  let cart = [];
  try {
    const savedCart = localStorage.getItem('trendora_cart');
    if (savedCart) {
      cart = JSON.parse(savedCart);
    }
  } catch (e) {
    cart = [];
  }

  // Load wishlist from localStorage
  let wishlist = new Set();
  try {
    const savedWish = localStorage.getItem('trendora_wishlist');
    if (savedWish) {
      wishlist = new Set(JSON.parse(savedWish));
    }
  } catch (e) {
    wishlist = new Set();
  }

  let promoDiscountPercent = 0;
  let activeSort = 'featured';
  let searchQuery = '';

  // Determine active category based on current page
  const pageCategory = document.body.dataset.category || null;

  // Check saved session
  try {
    const saved = localStorage.getItem('trendora_user_session');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.verified && parsed.name) {
        currentUser = parsed;
        const userLabel = document.getElementById('header-username-label');
        if (userLabel) userLabel.textContent = currentUser.name.split(' ')[0];
      }
    }
  } catch (e) {
    console.error('Session load error', e);
  }

  // ==========================================================================
  // 3. TOAST NOTIFICATION UTILITY
  // ==========================================================================
  function showToast(message, type = 'info', icon = 'fa-circle-check') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(40px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3800);
  }

  // Save cart to localStorage
  function saveCart() {
    try {
      localStorage.setItem('trendora_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Cart save error', e);
    }
  }

  // Save wishlist to localStorage
  function saveWishlist() {
    try {
      localStorage.setItem('trendora_wishlist', JSON.stringify([...wishlist]));
    } catch (e) {
      console.error('Wishlist save error', e);
    }
  }

  // ==========================================================================
  // 4. "WHAT ARE YOU LOOKING FOR ?" INTERACTIVE SEARCH ENGINE (index.html)
  // ==========================================================================
  const queryHeading = document.getElementById('hero-query-heading');
  const searchExpandable = document.getElementById('hero-search-expandable');
  const heroSearchInput = document.getElementById('hero-interactive-search');
  const btnHeroSearchClear = document.getElementById('btn-hero-search-clear');

  if (queryHeading && searchExpandable && heroSearchInput) {
    queryHeading.addEventListener('click', () => {
      searchExpandable.classList.toggle('active');
      if (searchExpandable.classList.contains('active')) {
        heroSearchInput.focus();
      }
    });

    heroSearchInput.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (btnHeroSearchClear) {
        btnHeroSearchClear.classList.toggle('hidden', !q);
      }
    });

    heroSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const q = heroSearchInput.value.trim().toLowerCase();
        if (!q) return;
        
        // Find matching category or redirect
        const matchedCategory = ['accessories', 'glasses', 'suits', 'casuals', 'footwares', 'cosmatics'].find(c => c.includes(q) || q.includes(c));
        if (matchedCategory) {
          window.location.href = `${matchedCategory}.html`;
        } else {
          // Default to accessories or first matching product
          const found = PRODUCTS.find(p => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
          if (found) {
            window.location.href = `${found.category}.html`;
          } else {
            showToast(`Searching for "${q}" across the atelier...`, 'info', 'fa-magnifying-glass');
          }
        }
      }
    });

    if (btnHeroSearchClear) {
      btnHeroSearchClear.addEventListener('click', () => {
        heroSearchInput.value = '';
        btnHeroSearchClear.classList.add('hidden');
      });
    }
  }

  // Quick keyboard '/' shortcut to open search
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      if (searchExpandable) {
        searchExpandable.classList.add('active');
      }
      if (heroSearchInput) {
        heroSearchInput.focus();
      }
    }
  });

  // ==========================================================================
  // 5. CATEGORY PAGE PRODUCT RENDERING & FILTERING
  // ==========================================================================
  const categoryGrid = document.getElementById('category-products-grid') || document.getElementById('noir-product-grid');
  const catSortSelect = document.getElementById('cat-sort-select') || document.getElementById('catalog-sort-select');
  const catSearchInput = document.getElementById('cat-search-input') || document.getElementById('top-search-input');

  if (catSortSelect) {
    catSortSelect.addEventListener('change', (e) => {
      activeSort = e.target.value;
      renderProducts();
    });
  }

  if (catSearchInput) {
    catSearchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      renderProducts();
    });
  }

  function renderProducts() {
    if (!categoryGrid) return;

    let items = [...PRODUCTS];

    // If on a specific category page, filter strictly to that category
    if (pageCategory) {
      items = items.filter(p => p.category === pageCategory);
    }

    // Filter by search query if typed
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q)
      );
    }

    // Sort products
    if (activeSort === 'price-low') {
      items.sort((a, b) => a.price - b.price);
    } else if (activeSort === 'price-high') {
      items.sort((a, b) => b.price - a.price);
    } else if (activeSort === 'rating') {
      items.sort((a, b) => b.rating - a.rating);
    }

    // Update count label
    const countLabel = document.getElementById('category-count-label') || document.getElementById('catalog-count-pill');
    if (countLabel) {
      countLabel.textContent = `Curated Selection • ${items.length} Drop${items.length === 1 ? '' : 's'}`;
    }

    if (items.length === 0) {
      categoryGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align:center; padding: 5rem 1rem; color: var(--noir-text-muted);">
          <i class="fa-solid fa-gem" style="font-size:3rem; margin-bottom:1.2rem; opacity:0.3;"></i>
          <h3 style="font-family:var(--font-brand); letter-spacing:0.1em; color:#fff;">NO ARCHIVE PIECES FOUND</h3>
          <p style="font-size:0.9rem; margin-top:0.4rem;">Try searching for another piece or explore the other categories.</p>
        </div>
      `;
      return;
    }

    categoryGrid.innerHTML = items.map(product => {
      const isWishlisted = wishlist.has(product.id);
      return `
        <article class="noir-card" data-id="${product.id}">
          <div class="card-image-box">
            <img src="${product.image}" alt="${product.title}" class="card-img" loading="lazy">
            <span class="card-category-badge ${product.badgeClass}">${product.badge}</span>
            <button type="button" class="card-wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}" title="Save to Wishlist">
              <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
            <div class="card-quick-add-strip">
              <button type="button" class="btn-card-add" data-id="${product.id}">
                <i class="fa-solid fa-bag-shopping"></i> Add to Bag
              </button>
            </div>
          </div>
          <div class="card-info">
            <span class="card-category-lbl">${product.category.toUpperCase()}</span>
            <h3 class="card-title">${product.title}</h3>
            <div class="card-pricing-row">
              <span class="price-now">$${product.price}</span>
              ${product.originalPrice ? `<span class="price-was">$${product.originalPrice}</span>` : ''}
            </div>
            <div class="card-sizes-row">
              ${product.sizes.map((s, idx) => `<span class="size-chip ${idx === 0 ? 'active' : ''}" data-size="${s}">${s}</span>`).join('')}
            </div>
          </div>
        </article>
      `;
    }).join('');

    attachProductEvents();
  }

  function attachProductEvents() {
    // Add to Bag Buttons
    document.querySelectorAll('.btn-card-add').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pid = btn.dataset.id;
        const card = btn.closest('.noir-card');
        const activeSizeChip = card ? card.querySelector('.size-chip.active') : null;
        const selectedSize = activeSizeChip ? activeSizeChip.dataset.size : null;
        addToCart(pid, selectedSize);
      });
    });

    // Size chip selection
    document.querySelectorAll('.size-chip').forEach(chip => {
      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        const parent = chip.closest('.card-sizes-row');
        if (parent) {
          parent.querySelectorAll('.size-chip').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
        }
      });
    });

    // Wishlist Buttons
    document.querySelectorAll('.card-wishlist-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pid = btn.dataset.id;
        toggleWishlist(pid, btn);
      });
    });
  }

  // ==========================================================================
  // 6. WISHLIST MANAGEMENT
  // ==========================================================================
  function toggleWishlist(productId, btnElement) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const badge = document.getElementById('wishlist-badge');

    if (wishlist.has(productId)) {
      wishlist.delete(productId);
      btnElement.classList.remove('active');
      btnElement.innerHTML = '<i class="fa-regular fa-heart"></i>';
      showToast(`Removed "${product.title}" from Wishlist`, 'info', 'fa-heart-crack');
    } else {
      wishlist.add(productId);
      btnElement.classList.add('active');
      btnElement.innerHTML = '<i class="fa-solid fa-heart"></i>';
      showToast(`Added "${product.title}" to Wishlist`, 'success', 'fa-heart');
    }

    saveWishlist();
    if (badge) badge.textContent = wishlist.size;
  }

  const btnWishlistToggle = document.getElementById('btn-wishlist-toggle');
  if (btnWishlistToggle) {
    btnWishlistToggle.addEventListener('click', () => {
      if (wishlist.size === 0) {
        showToast('Your wishlist is empty. Tap the heart on any archive piece.', 'info', 'fa-heart');
      } else {
        showToast(`You have ${wishlist.size} saved archive design(s).`, 'info', 'fa-heart');
      }
    });
  }

  // Update initial wishlist badge
  const wishBadgeEl = document.getElementById('wishlist-badge');
  if (wishBadgeEl) wishBadgeEl.textContent = wishlist.size;

  // ==========================================================================
  // 7. SHOPPING BAG & CART DRAWER (SYNCS ACROSS ALL PAGES)
  // ==========================================================================
  function addToCart(productId, sizeOverride = null) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const chosenSize = sizeOverride || product.sizes[0] || 'Standard';
    const existing = cart.find(item => item.id === productId && item.size === chosenSize);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        size: chosenSize,
        qty: 1
      });
    }

    saveCart();
    updateCartUI();
    openCartDrawer();
    showToast(`Added "${product.title}" (${chosenSize}) to Bag!`, 'success', 'fa-bag-shopping');
  }

  function updateCartUI() {
    const cartBadge = document.getElementById('cart-badge');
    const cartItemsPill = document.getElementById('cart-items-pill');
    const container = document.getElementById('cart-items-container');
    const subtotalEl = document.getElementById('cart-subtotal');
    const grandTotalEl = document.getElementById('cart-grand-total');
    const discountEl = document.getElementById('cart-discount');
    const promoRow = document.getElementById('promo-discount-row');

    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    if (cartBadge) cartBadge.textContent = totalQty;
    if (cartItemsPill) cartItemsPill.textContent = totalQty;

    if (!container) return;

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty-state">
          <i class="fa-solid fa-bag-shopping"></i>
          <h4>Your shopping bag is empty</h4>
          <p>Discover our curated archive and select your favorite pieces.</p>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = '$0.00';
      if (grandTotalEl) grandTotalEl.textContent = '$0.00';
      if (promoRow) promoRow.style.display = 'none';
      return;
    }

    container.innerHTML = cart.map((item, index) => `
      <div class="cart-drawer-item">
        <img src="${item.image}" alt="${item.title}" class="drawer-item-thumb">
        <div class="drawer-item-details">
          <h4 class="drawer-item-title">${item.title}</h4>
          <span class="drawer-item-size">Size: ${item.size}</span>
          <div class="drawer-item-price-row">
            <span class="drawer-item-price">$${(item.price * item.qty).toFixed(2)}</span>
            <div class="qty-pill">
              <button type="button" class="qty-btn" data-action="dec" data-index="${index}">-</button>
              <span class="qty-val">${item.qty}</span>
              <button type="button" class="qty-btn" data-action="inc" data-index="${index}">+</button>
            </div>
            <button type="button" class="btn-remove-item" data-index="${index}" title="Remove">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    // Attach Stepper Handlers
    container.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.index);
        const action = btn.dataset.action;
        if (action === 'inc') {
          cart[idx].qty += 1;
        } else if (action === 'dec') {
          cart[idx].qty -= 1;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
        }
        saveCart();
        updateCartUI();
      });
    });

    // Attach Remove Handlers
    container.querySelectorAll('.btn-remove-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.index);
        const removed = cart.splice(idx, 1);
        if (removed.length) {
          showToast(`Removed "${removed[0].title}" from Bag`, 'info', 'fa-trash-can');
        }
        saveCart();
        updateCartUI();
      });
    });

    // Calculate Totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const discount = subtotal * (promoDiscountPercent / 100);
    const total = subtotal - discount;

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (grandTotalEl) grandTotalEl.textContent = `$${total.toFixed(2)}`;

    if (discountEl && promoRow) {
      if (promoDiscountPercent > 0) {
        promoRow.style.display = 'flex';
        discountEl.textContent = `-$${discount.toFixed(2)}`;
      } else {
        promoRow.style.display = 'none';
      }
    }
  }

  // Cart Drawer open/close
  const cartDrawer = document.getElementById('cart-drawer');
  const cartOverlay = document.getElementById('cart-drawer-overlay');
  const btnCartToggle = document.getElementById('btn-cart-toggle');
  const cartCloseBtn = document.getElementById('cart-close-btn');

  function openCartDrawer() {
    if (cartDrawer && cartOverlay) {
      cartDrawer.classList.add('open');
      cartOverlay.classList.add('open');
    }
  }

  function closeCartDrawer() {
    if (cartDrawer && cartOverlay) {
      cartDrawer.classList.remove('open');
      cartOverlay.classList.remove('open');
    }
  }

  if (btnCartToggle) btnCartToggle.addEventListener('click', openCartDrawer);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCartDrawer);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCartDrawer);

  // Promo code
  const promoInput = document.getElementById('promo-code-input');
  const applyPromoBtn = document.getElementById('apply-promo-btn');

  if (applyPromoBtn && promoInput) {
    applyPromoBtn.addEventListener('click', () => {
      const code = promoInput.value.trim().toUpperCase();
      if (code === 'TRENDORA20') {
        promoDiscountPercent = 20;
        updateCartUI();
        showToast('VIP Promo TRENDORA20 applied: 20% Discount unlocked!', 'success', 'fa-tag');
      } else if (code === '') {
        showToast('Please enter a valid promotion code.', 'info', 'fa-circle-exclamation');
      } else {
        showToast('Invalid or expired promo code.', 'error', 'fa-circle-xmark');
      }
    });
  }

  // Checkout modal
  const btnCheckout = document.getElementById('btn-checkout');
  const checkoutModal = document.getElementById('checkout-modal-backdrop');
  const modalContinueBtn = document.getElementById('modal-continue-shopping');
  const modalSummary = document.getElementById('modal-order-summary');
  const modalCustomerName = document.getElementById('modal-customer-name');
  const modalOrderId = document.getElementById('modal-order-id');

  if (btnCheckout) {
    btnCheckout.addEventListener('click', () => {
      if (cart.length === 0) {
        showToast('Your shopping bag is empty! Add items before checkout.', 'info', 'fa-bag-shopping');
        return;
      }

      closeCartDrawer();

      if (modalOrderId) {
        const randId = Math.floor(1000 + Math.random() * 9000);
        modalOrderId.textContent = `#TRND-${randId}`;
      }

      if (modalCustomerName) {
        modalCustomerName.textContent = currentUser.name || 'Valued Collector';
      }

      if (modalSummary) {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        const discount = subtotal * (promoDiscountPercent / 100);
        const total = subtotal - discount;

        modalSummary.innerHTML = `
          <div style="font-size:0.85rem; color:var(--noir-text-muted); margin-bottom:0.8rem; text-align:left;">
            ${cart.map(item => `
              <div style="display:flex; justify-content:space-between; margin-bottom:0.35rem;">
                <span>${item.qty}x ${item.title} (${item.size})</span>
                <span style="color:#fff; font-weight:600;">$${(item.price * item.qty).toFixed(2)}</span>
              </div>
            `).join('')}
          </div>
          <div style="border-top:1px solid rgba(255,255,255,0.1); padding-top:0.6rem; display:flex; justify-content:space-between; font-weight:700; color:#fff;">
            <span>Grand Total:</span>
            <span>$${total.toFixed(2)}</span>
          </div>
        `;
      }

      if (checkoutModal) checkoutModal.classList.add('open');
    });
  }

  if (modalContinueBtn && checkoutModal) {
    modalContinueBtn.addEventListener('click', () => {
      checkoutModal.classList.remove('open');
      cart = [];
      promoDiscountPercent = 0;
      saveCart();
      updateCartUI();
      showToast('Order confirmed! We hope to see you at the Atelier soon.', 'success', 'fa-circle-check');
    });
  }

  // Initial cart UI update & product render
  updateCartUI();
  if (categoryGrid) {
    renderProducts();
  }

  // ==========================================================================
  // 8. 1-SECOND CIRCLE & ORBIT RING ROLL ENGINE ON PAGE ENTER
  // ==========================================================================
  // A. The entire circle made of 6 circles rolling for 1 second
  const ringTrack = document.getElementById('orbit-ring-track');
  const centerCore = document.getElementById('orbit-center-core');

  function triggerOrbitRingRoll() {
    if (!ringTrack) return;
    ringTrack.classList.remove('roll-active');
    void ringTrack.offsetWidth; // Force DOM reflow to re-trigger CSS keyframe
    ringTrack.classList.add('roll-active');

    setTimeout(() => {
      ringTrack.classList.remove('roll-active');
    }, 1000);
  }

  // Trigger roll immediately on enter
  if (ringTrack) {
    triggerOrbitRingRoll();
  }

  // Clicking the central "Trendora" logo re-rolls the entire orbit of 6 circles
  if (centerCore) {
    centerCore.addEventListener('click', () => {
      triggerOrbitRingRoll();
      showToast('Trendora Atelier Orbit Re-aligned', 'info', 'fa-rotate');
    });
  }

  // B. Circular image badges 1-second spin
  const rotatingCircles = document.querySelectorAll('.category-avatar-badge, .orb-avatar-frame');
  rotatingCircles.forEach(circle => {
    // Add 1-second rotation class on enter
    circle.classList.add('circle-rotate-1s');

    // Clean up class after 1000ms so hover states remain completely fluid
    setTimeout(() => {
      circle.classList.remove('circle-rotate-1s');
    }, 1000);

    // Re-trigger 1-second rotation if clicked or tapped
    circle.addEventListener('click', () => {
      circle.classList.remove('circle-rotate-1s');
      void circle.offsetWidth; // Force DOM reflow to re-trigger CSS keyframe
      circle.classList.add('circle-rotate-1s');
      setTimeout(() => {
        circle.classList.remove('circle-rotate-1s');
      }, 1000);
    });
  });

});


