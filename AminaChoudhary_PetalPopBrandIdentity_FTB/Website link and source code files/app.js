/**
 * PetalPop — Cute Gifts & Accessories
 * Core JavaScript Logic (Frontend Only)
 */

// 1. Static Product Database
const PRODUCTS_DATA = [
    {
        id: "p1",
        title: "Mochi Bunny Plush",
        category: "plushies",
        price: 24.99,
        badge: "Bestseller",
        description: "An ultra-soft, pillowy bunny plush inspired by Japanese mochi rice cakes. Crafted with premium elastic spandex and hypoallergenic down cotton fill, it is perfect for late-night study sessions or cozy bedroom aesthetics.",
        features: [
            "Super-stretchy cloud-like fabric",
            "Detailed hand-stitched pink blush and nose",
            "Size: 35cm (approx. 14 inches)",
            "Surface washable for easy cleaning"
        ],
        svgType: "bunny"
    },
    {
        id: "p2",
        title: "Sakura Kitten Cushion",
        category: "plushies",
        price: 26.50,
        badge: "New",
        description: "A sleepy kitten plush curled up in a sweet nap, featuring delicate cherry blossom (Sakura) petals embroidered on its side. Bring a touch of Japanese spring warmth to your gaming chair or bed setup.",
        features: [
            "Embroidery featuring cherry blossom petal patterns",
            "Ultra-soft velvet fabric with premium batting",
            "Perfect neck-support shape for reading or gaming",
            "Length: 40cm"
        ],
        svgType: "kitten"
    },
    {
        id: "p3",
        title: "Bubble Tea Bear",
        category: "plushies",
        price: 28.00,
        badge: "Popular",
        description: "Double the cuteness! A fluffy pastel bear holding its very own miniature brown-sugar bubble tea cup. Features embroidered boba pearls, a cute straw, and a cheerful face to brighten any corner.",
        features: [
            "Attached micro bubble tea cup accessory",
            "Embroidered details with zero plastic pieces (safe for all ages)",
            "Made with recycled stuffing core",
            "Size: 30cm tall"
        ],
        svgType: "bobabear"
    },
    {
        id: "p4",
        title: "Pastel Dreams Weekly Planner",
        category: "stationery",
        price: 14.50,
        badge: "Weekly Drop",
        description: "Organize your academic tasks, hobbies, and goals with our aesthetic undated planner. Features custom checklist formats, habits-trackers, mood trackers, and a collection of 50+ metallic rose-gold planning stickers.",
        features: [
            "120 pages of 100gsm ink-proof paper",
            "Undated grids: Start compiling your notes anytime",
            "Hardcover wrap with golden foil typography",
            "Includes a matching bookmark ribbon"
        ],
        svgType: "planner"
    },
    {
        id: "p5",
        title: "Blooming Garden Gel Pen Set",
        category: "stationery",
        price: 8.99,
        badge: "",
        description: "A set of six fine-point gel pens topped with silicone spring flower blooms. Writes in a smooth, skip-free black ink. The silicone blossoms double as tactile stress-relievers during long classes or meetings.",
        features: [
            "0.5mm extra-fine tip for clean lines",
            "Tactile bendable silicone flower tops",
            "Soft-touch rubberized body grip",
            "Black smudge-free quick-dry gel ink"
        ],
        svgType: "flowerpens"
    },
    {
        id: "p6",
        title: "Washi Tape Carousel",
        category: "stationery",
        price: 12.00,
        badge: "Sale",
        description: "A carousel case holding ten rolls of premium washi paper tape. Features pastel gradients, gold foil stars, and grids. The custom pink container dispenser lets you tear off tape rolls cleanly with one hand.",
        features: [
            "10 custom washi tape rolls (5mm, 15mm, and 30mm widths)",
            "Dispenser case with serrated cutter edges",
            "Low-residue adhesive: Easy to peel and reposition",
            "Gold foil hot-stamping highlights"
        ],
        svgType: "washitapes"
    },
    {
        id: "p7",
        title: "Lavender Pearl Daisy Charm",
        category: "accessories",
        price: 16.00,
        badge: "Handcrafted",
        description: "A dreamy lavender-infused keyring charm featuring hand-assembled polymer clay daisies, lustrous freshwater pearls, and a gold-plated flower toggle. Elevate your keys, handbag, or backpack straps instantly.",
        features: [
            "Handmade daisy blooms (unique petal cuts)",
            "Authentic freshwater pearls with pastel beads",
            "18K gold plated brass keychain rings",
            "Total charm drop: 8cm"
        ],
        svgType: "daisycharm"
    },
    {
        id: "p8",
        title: "Plum Velvet Ribbon Bows",
        category: "accessories",
        price: 9.50,
        badge: "",
        description: "A pair of rich plum-colored velvet hairbows mounted on secure, zero-slip alligator clips. Perfect for styling half-up hairdos or pinning back fringes. Designed to add a vintage, elegant accent to your outfits.",
        features: [
            "Premium velvet ribbon fabric in brand Deep Plum",
            "Secure 5cm metallic alligator clips",
            "Double-stacked bow loops for full volume",
            "Set of 2 hair clips"
        ],
        svgType: "hairclips"
    },
    {
        id: "p9",
        title: "Sakura Promise Ring",
        category: "accessories",
        price: 19.99,
        badge: "Limited Edition",
        description: "An adjustable, open-ended promise ring plated in 14K rose-gold. At its center rests a delicate crystal cherry blossom flower with a pink sapphire zircon stone. Comes packed in a velvet drawer ring box.",
        features: [
            "14K rose-gold plated sterling silver band",
            "High-grade cubic zirconia pink gemstone",
            "Adjustable open shank: Fits sizes 5 to 9",
            "Packaged in a soft-pink drawer box"
        ],
        svgType: "sakuraring"
    },
    {
        id: "p10",
        title: "Blossom & Shine Gift Box",
        category: "gifts",
        price: 45.00,
        badge: "Curated Set",
        description: "Our signature gift combination packed in a gorgeous soft-blush box. Includes the undated Pastel Dreams Planner, a Lavender Pearl Charm, and a set of Plum Velvet Ribbon Clips, topped with dry lavender sprigs.",
        features: [
            "Full 3-piece curated product gift hamper",
            "Includes handwritten customizable gift card",
            "Eco-friendly filler paper shred and custom ribbon wrapping",
            "Saves 15% compared to purchasing items individually"
        ],
        svgType: "giftbox"
    },
    {
        id: "p11",
        title: "Cozy Tea Time Gift Bundle",
        category: "gifts",
        price: 48.00,
        badge: "Gift Set",
        description: "The ultimate cozy night-in kit. Features our Bubble Tea Bear Plush, a double-walled glass sakura mug, a matching silicone flower coaster, and a sampler pack of organic herbal jasmine tea sachets.",
        features: [
            "Cozy package featuring the bubble tea plush",
            "Double-walled heat-safe glass sakura mug (300ml)",
            "Silicone lavender floral coaster",
            "5x organic loose leaf jasmine tea tea bags"
        ],
        svgType: "teabundle"
    }
];

// 2. Global State Variable
let wishlist = JSON.parse(localStorage.getItem('petalpop_wishlist')) || [];
let activeFilters = {
    category: 'all',
    search: '',
    wishlistOnly: false
};

// 3. Document Ready Main Execution
document.addEventListener('DOMContentLoaded', () => {
    // Initialize components
    initNavigation();
    initTestimonialSlider();
    initCatalogGrid();
    initQuickViewModal();
    initContactFormValidation();
    initFAQAccordion();
    initNewsletterSubscription();
    
    // Sync wishlist count badge at boot
    updateWishlistUI();
});

// Helper: Get SVG markup string based on product type to ensure standalone vector visual loads
function getProductSVG(type, size = 120) {
    let mainColor = "#F47FB2";    // Primary Pink
    let lavender = "#9B7DF2";     // Bloom Lavender
    let plum = "#6B4F71";         // Deep Plum
    let softPink = "#F8C8DC";     // Soft Pink
    let cream = "#FFF8F2";        // Warm Cream
    let blush = "#FFF3F8";        // Soft Blush White

    switch (type) {
        case "bunny":
            return `
            <svg viewBox="0 0 100 100" width="${size}" height="${size}" class="product-placeholder-svg">
                <!-- Ears -->
                <ellipse cx="40" cy="25" rx="8" ry="20" fill="${softPink}" transform="rotate(-10 40 25)" />
                <ellipse cx="40" cy="25" rx="4" ry="14" fill="${blush}" transform="rotate(-10 40 25)" />
                <ellipse cx="60" cy="25" rx="8" ry="20" fill="${softPink}" transform="rotate(10 60 25)" />
                <ellipse cx="60" cy="25" rx="4" ry="14" fill="${blush}" transform="rotate(10 60 25)" />
                <!-- Body/Head -->
                <circle cx="50" cy="62" r="28" fill="${softPink}" />
                <circle cx="50" cy="52" r="22" fill="${softPink}" />
                <!-- Eyes -->
                <circle cx="43" cy="48" r="2.5" fill="${plum}" />
                <circle cx="57" cy="48" r="2.5" fill="${plum}" />
                <!-- Cheeks -->
                <ellipse cx="38" cy="54" rx="4" ry="2.5" fill="${mainColor}" opacity="0.6" />
                <ellipse cx="62" cy="54" rx="4" ry="2.5" fill="${mainColor}" opacity="0.6" />
                <!-- Nose & Mouth -->
                <path d="M 49 52 L 51 52 L 50 53.5 Z" fill="${plum}" />
                <path d="M 48 56 Q 50 58 52 56" stroke="${plum}" stroke-width="1.5" stroke-linecap="round" fill="none" />
                <!-- Paws -->
                <circle cx="40" cy="78" r="6" fill="${blush}" />
                <circle cx="60" cy="78" r="6" fill="${blush}" />
            </svg>`;
            
        case "kitten":
            return `
            <svg viewBox="0 0 100 100" width="${size}" height="${size}" class="product-placeholder-svg">
                <!-- Body -->
                <circle cx="50" cy="60" r="30" fill="${cream}" stroke="${softPink}" stroke-width="1.5" />
                <!-- Sleepy Tail -->
                <path d="M 76 70 C 85 70 85 50 78 50 C 74 50 72 56 74 62" stroke="${softPink}" stroke-width="10" stroke-linecap="round" fill="none" />
                <!-- Head -->
                <circle cx="45" cy="50" r="20" fill="${cream}" stroke="${softPink}" stroke-width="1" />
                <!-- Ears -->
                <polygon points="30,38 24,20 40,32" fill="${lavender}" />
                <polygon points="60,38 66,20 50,32" fill="${lavender}" />
                <!-- Closed Eyes -->
                <path d="M 36 48 Q 40 52 44 48" stroke="${plum}" stroke-width="2" stroke-linecap="round" fill="none" />
                <path d="M 52 48 Q 56 52 60 48" stroke="${plum}" stroke-width="2" stroke-linecap="round" fill="none" />
                <!-- Cheeks -->
                <circle cx="34" cy="54" r="3" fill="${mainColor}" opacity="0.6" />
                <circle cx="56" cy="54" r="3" fill="${mainColor}" opacity="0.6" />
                <!-- Sakura Petals Overlay -->
                <path d="M 45 70 Q 50 64 53 72 Q 47 78 45 70 Z" fill="${mainColor}" opacity="0.8" />
                <path d="M 60 62 Q 66 58 68 64 Q 62 70 60 62 Z" fill="${mainColor}" opacity="0.6" />
            </svg>`;

        case "bobabear":
            return `
            <svg viewBox="0 0 100 100" width="${size}" height="${size}" class="product-placeholder-svg">
                <!-- Ears -->
                <circle cx="32" cy="36" r="10" fill="${lavender}" />
                <circle cx="32" cy="36" r="5" fill="${blush}" />
                <circle cx="68" cy="36" r="10" fill="${lavender}" />
                <circle cx="68" cy="36" r="5" fill="${blush}" />
                <!-- Bear Body -->
                <circle cx="50" cy="62" r="28" fill="${lavender}" />
                <circle cx="50" cy="50" r="22" fill="${lavender}" />
                <!-- Face -->
                <circle cx="42" cy="46" r="2" fill="${plum}" />
                <circle cx="58" cy="46" r="2" fill="${plum}" />
                <ellipse cx="50" cy="52" rx="6" ry="4" fill="${blush}" />
                <circle cx="50" cy="51" r="1.5" fill="${plum}" />
                <!-- Boba Cup -->
                <rect x="42" y="62" width="16" height="22" rx="3" fill="${cream}" stroke="${plum}" stroke-width="1.5" />
                <!-- Boba Straw -->
                <line x1="50" y1="56" x2="50" y2="62" stroke="${mainColor}" stroke-width="3" stroke-linecap="round" />
                <!-- Tiny Pearls -->
                <circle cx="46" cy="76" r="2" fill="${plum}" />
                <circle cx="54" cy="76" r="2" fill="${plum}" />
                <circle cx="50" cy="79" r="2" fill="${plum}" />
                <circle cx="46" cy="70" r="2" fill="${plum}" />
                <circle cx="54" cy="70" r="2" fill="${plum}" />
            </svg>`;

        case "planner":
            return `
            <svg viewBox="0 0 100 100" width="${size}" height="${size}" class="product-placeholder-svg">
                <!-- Book Cover Shadow -->
                <rect x="25" y="22" width="54" height="60" rx="4" fill="${softPink}" opacity="0.5" />
                <!-- Main Cover -->
                <rect x="22" y="20" width="54" height="60" rx="4" fill="${lavender}" />
                <!-- Inner Spine Overlay -->
                <rect x="22" y="20" width="8" height="60" fill="${mainColor}" opacity="0.8" />
                <!-- Binder Rings -->
                <line x1="18" y1="30" x2="26" y2="30" stroke="${cream}" stroke-width="2.5" stroke-linecap="round" />
                <line x1="18" y1="42" x2="26" y2="42" stroke="${cream}" stroke-width="2.5" stroke-linecap="round" />
                <line x1="18" y1="54" x2="26" y2="54" stroke="${cream}" stroke-width="2.5" stroke-linecap="round" />
                <line x1="18" y1="66" x2="26" y2="66" stroke="${cream}" stroke-width="2.5" stroke-linecap="round" />
                <!-- Gold Star Graphics -->
                <polygon points="50,35 52,40 57,40 53,43 55,48 50,45 45,48 47,43 43,40 48,40" fill="${cream}" />
                <!-- Text Mockup -->
                <rect x="36" y="55" width="28" height="3" rx="1.5" fill="${cream}" />
                <rect x="42" y="63" width="16" height="3" rx="1.5" fill="${cream}" />
            </svg>`;

        case "flowerpens":
            return `
            <svg viewBox="0 0 100 100" width="${size}" height="${size}" class="product-placeholder-svg">
                <!-- Mug/Pen Holder -->
                <path d="M 35 55 L 38 90 L 62 90 L 65 55 Z" fill="${cream}" stroke="${softPink}" stroke-width="2" />
                <ellipse cx="50" cy="55" rx="15" ry="4" fill="${blush}" stroke="${softPink}" stroke-width="1.5" />
                <!-- Cute Face on mug -->
                <circle cx="45" cy="72" r="1.5" fill="${plum}" />
                <circle cx="55" cy="72" r="1.5" fill="${plum}" />
                <path d="M 48 76 Q 50 78 52 76" stroke="${plum}" stroke-width="1" fill="none" />
                
                <!-- Pen 1: Pink Tulip -->
                <line x1="42" y1="25" x2="42" y2="60" stroke="${lavender}" stroke-width="3" stroke-linecap="round" />
                <!-- Tulip flower head -->
                <path d="M 36 25 Q 42 12 48 25 Q 42 28 36 25 Z" fill="${mainColor}" />
                
                <!-- Pen 2: Lavender Daisy -->
                <line x1="50" y1="20" x2="50" y2="60" stroke="${mainColor}" stroke-width="3" stroke-linecap="round" />
                <!-- Daisy flower head -->
                <circle cx="50" cy="20" r="8" fill="${lavender}" />
                <circle cx="50" cy="20" r="3.5" fill="${cream}" />

                <!-- Pen 3: Yellow/Pink Bud -->
                <line x1="58" y1="28" x2="58" y2="60" stroke="${lavender}" stroke-width="3" stroke-linecap="round" />
                <circle cx="58" cy="28" r="6" fill="${softPink}" />
            </svg>`;

        case "washitapes":
            return `
            <svg viewBox="0 0 100 100" width="${size}" height="${size}" class="product-placeholder-svg">
                <!-- Dispenser Box Back -->
                <rect x="25" y="25" width="50" height="55" rx="8" fill="${blush}" stroke="${softPink}" stroke-width="2" />
                <!-- Dispenser Cutter -->
                <line x1="25" y1="72" x2="75" y2="72" stroke="${mainColor}" stroke-width="3" stroke-linecap="round" />
                
                <!-- Tape roll 1 (Lavender) -->
                <ellipse cx="50" cy="38" rx="20" ry="10" fill="${lavender}" />
                <ellipse cx="50" cy="38" rx="10" ry="5" fill="${cream}" />
                
                <!-- Tape roll 2 (Pink) -->
                <ellipse cx="50" cy="52" rx="20" ry="10" fill="${mainColor}" />
                <ellipse cx="50" cy="52" rx="10" ry="5" fill="${cream}" />

                <!-- Tape roll 3 (Soft Pink) -->
                <ellipse cx="50" cy="66" rx="20" ry="10" fill="${softPink}" />
                <ellipse cx="50" cy="66" rx="10" ry="5" fill="${cream}" />
            </svg>`;

        case "daisycharm":
            return `
            <svg viewBox="0 0 100 100" width="${size}" height="${size}" class="product-placeholder-svg">
                <!-- Keychain Ring -->
                <circle cx="50" cy="20" r="10" fill="none" stroke="${lavender}" stroke-width="3" />
                <circle cx="50" cy="32" r="3" fill="none" stroke="${lavender}" stroke-width="1.5" />
                
                <!-- Chain link -->
                <line x1="50" y1="35" x2="50" y2="60" stroke="${lavender}" stroke-width="2" />
                
                <!-- Clay Daisy Charm -->
                <g transform="translate(50, 68)">
                    <!-- Daisy Petals -->
                    <circle cx="0" cy="-10" r="6" fill="${blush}" />
                    <circle cx="10" cy="-4" r="6" fill="${blush}" />
                    <circle cx="6" cy="8" r="6" fill="${blush}" />
                    <circle cx="-6" cy="8" r="6" fill="${blush}" />
                    <circle cx="-10" cy="-4" r="6" fill="${blush}" />
                    <!-- Center Core -->
                    <circle cx="0" cy="0" r="5" fill="${mainColor}" />
                </g>
                
                <!-- Pearl Beads -->
                <circle cx="50" cy="40" r="4.5" fill="${cream}" />
                <circle cx="50" cy="50" r="4.5" fill="${softPink}" />
            </svg>`;

        case "hairclips":
            return `
            <svg viewBox="0 0 100 100" width="${size}" height="${size}" class="product-placeholder-svg">
                <!-- Clip 1 (Plum) -->
                <g transform="translate(50, 36)">
                    <rect x="-30" y="-3" width="60" height="6" rx="3" fill="${plum}" />
                    <!-- Left Bow Loop -->
                    <path d="M 0 0 C -25 -25 -25 25 0 0 Z" fill="${plum}" />
                    <path d="M -2 0 C -12 -12 -12 12 -2 0 Z" fill="${lavender}" opacity="0.6" />
                    <!-- Right Bow Loop -->
                    <path d="M 0 0 C 25 -25 25 25 0 0 Z" fill="${plum}" />
                    <path d="M 2 0 C 12 -12 12 12 2 0 Z" fill="${lavender}" opacity="0.6" />
                    <!-- Knot -->
                    <circle cx="0" cy="0" r="5" fill="${mainColor}" />
                </g>

                <!-- Clip 2 (Pink) -->
                <g transform="translate(50, 64) scale(0.95)">
                    <rect x="-30" y="-3" width="60" height="6" rx="3" fill="${softPink}" />
                    <!-- Left Bow Loop -->
                    <path d="M 0 0 C -25 -25 -25 25 0 0 Z" fill="${mainColor}" />
                    <!-- Right Bow Loop -->
                    <path d="M 0 0 C 25 -25 25 25 0 0 Z" fill="${mainColor}" />
                    <!-- Knot -->
                    <circle cx="0" cy="0" r="5" fill="${plum}" />
                </g>
            </svg>`;

        case "sakuraring":
            return `
            <svg viewBox="0 0 100 100" width="${size}" height="${size}" class="product-placeholder-svg">
                <!-- Jewelry Box -->
                <rect x="20" y="55" width="60" height="35" rx="6" fill="${blush}" stroke="${softPink}" stroke-width="2" />
                <line x1="20" y1="62" x2="80" y2="62" stroke="${softPink}" stroke-width="1.5" />
                <!-- Lid open mockup -->
                <path d="M 20 55 L 10 20 L 90 20 L 80 55 Z" fill="${blush}" stroke="${softPink}" stroke-width="2" opacity="0.8" />
                
                <!-- Ring Stand Cushion -->
                <ellipse cx="50" cy="74" rx="20" ry="6" fill="${softPink}" />
                
                <!-- The Ring -->
                <g transform="translate(50, 58)">
                    <!-- Ring Hoop -->
                    <circle cx="0" cy="0" r="14" fill="none" stroke="${mainColor}" stroke-width="2.5" />
                    <!-- Sakura Crystal Setting -->
                    <circle cx="0" cy="-14" r="5.5" fill="${lavender}" />
                    <circle cx="0" cy="-14" r="2.5" fill="${cream}" />
                </g>
            </svg>`;

        case "giftbox":
            return `
            <svg viewBox="0 0 100 100" width="${size}" height="${size}" class="product-placeholder-svg">
                <!-- The Gift Box Base -->
                <rect x="25" y="42" width="50" height="48" rx="6" fill="${cream}" stroke="${softPink}" stroke-width="2.5" />
                <!-- Lid -->
                <rect x="20" y="32" width="60" height="12" rx="3" fill="${mainColor}" />
                <!-- Ribbon Strap vertical -->
                <rect x="46" y="32" width="8" height="58" fill="${lavender}" />
                <!-- Ribbon Bow on top -->
                <path d="M 50 32 C 35 15 48 10 50 32 Z" fill="${lavender}" />
                <path d="M 50 32 C 65 15 52 10 50 32 Z" fill="${lavender}" />
                <!-- Little Tag -->
                <polygon points="28,52 38,48 42,56 32,60" fill="${blush}" stroke="${plum}" stroke-width="1" />
                <circle cx="34" cy="52" r="1" fill="${plum}" />
            </svg>`;

        case "teabundle":
            return `
            <svg viewBox="0 0 100 100" width="${size}" height="${size}" class="product-placeholder-svg">
                <!-- Coaster (Flower Shape) -->
                <ellipse cx="50" cy="78" rx="28" ry="14" fill="${lavender}" opacity="0.7" />
                
                <!-- Mug -->
                <path d="M 32 40 L 36 76 Q 50 82 64 76 L 68 40 Z" fill="${blush}" stroke="${softPink}" stroke-width="2" />
                <ellipse cx="50" cy="40" rx="18" ry="6" fill="${cream}" stroke="${softPink}" stroke-width="1.5" />
                <!-- Mug Handle -->
                <path d="M 68 46 C 78 46 78 68 66 70" fill="none" stroke="${softPink}" stroke-width="3" stroke-linecap="round" />
                
                <!-- Sakura blossom print on Mug -->
                <circle cx="50" cy="58" r="4.5" fill="${mainColor}" />
                <circle cx="50" cy="58" r="2.5" fill="${cream}" />
                
                <!-- Steam lines -->
                <path d="M 45 28 Q 42 22 46 16" fill="none" stroke="${softPink}" stroke-width="2" stroke-linecap="round" />
                <path d="M 54 28 Q 51 22 55 16" fill="none" stroke="${softPink}" stroke-width="2" stroke-linecap="round" />
            </svg>`;

        default:
            return `
            <svg viewBox="0 0 100 100" width="${size}" height="${size}" class="product-placeholder-svg">
                <circle cx="50" cy="50" r="40" fill="${blush}" stroke="${border}" stroke-width="2" />
                <path d="M 50 25 L 50 75 M 25 50 L 75 50" stroke="${lavender}" stroke-width="4" stroke-linecap="round" />
            </svg>`;
    }
}

// 4. Navigation Headers & Scroll Behaviors
function initNavigation() {
    const header = document.getElementById('header');
    const searchToggle = document.getElementById('search-toggle-btn');
    const searchOverlay = document.getElementById('search-overlay');
    const headerSearchInput = document.getElementById('header-search-input');
    const headerSearchSubmit = document.getElementById('header-search-submit-btn');
    
    const hamburger = document.getElementById('hamburger-btn');
    const drawer = document.getElementById('mobile-menu-drawer');
    const overlay = document.getElementById('drawer-overlay');
    const drawerCloseBtn = document.getElementById('drawer-close-btn');

    // Sticky Header Scroll Event
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        highlightActiveSection();
    });

    // Toggle Search Bar in Header
    searchToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        searchOverlay.classList.toggle('active');
        if (searchOverlay.classList.contains('active')) {
            headerSearchInput.focus();
        }
    });

    // Execute Header Search
    const executeHeaderSearch = () => {
        const query = headerSearchInput.value.trim();
        activeFilters.search = query;
        
        // Update catalog UI inputs if they exist
        const catalogSearchInput = document.getElementById('catalog-search-input');
        if (catalogSearchInput) {
            catalogSearchInput.value = query;
            const clearBtn = document.getElementById('search-clear-btn');
            if (query !== '') {
                clearBtn.classList.add('active');
            } else {
                clearBtn.classList.remove('active');
            }
        }

        // Close search bar overlay
        searchOverlay.classList.remove('active');
        
        // Render and scroll to products
        renderCatalog();
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    };

    headerSearchSubmit.addEventListener('click', executeHeaderSearch);
    headerSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            executeHeaderSearch();
        }
    });

    // Close header search when clicking outside
    document.addEventListener('click', (e) => {
        if (!searchOverlay.contains(e.target) && e.target !== searchToggle && !searchToggle.contains(e.target)) {
            searchOverlay.classList.remove('active');
        }
    });

    // Hamburger Mobile Drawer toggles
    const openDrawer = () => {
        drawer.classList.add('active');
        overlay.classList.add('active');
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
    };

    const closeDrawer = () => {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    };

    hamburger.addEventListener('click', () => {
        if (drawer.classList.contains('active')) {
            closeDrawer();
        } else {
            openDrawer();
        }
    });

    drawerCloseBtn.addEventListener('click', closeDrawer);
    overlay.addEventListener('click', closeDrawer);

    // Dynamic Navigation links smooth scrolling & active styling
    const navAnchors = document.querySelectorAll('.nav-link, .drawer-link, .brand-logo');
    navAnchors.forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    closeDrawer();
                    
                    // Smooth Scroll
                    const headerOffset = 80;
                    const elementPosition = targetSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Scroll spy: Highlight menu links corresponding to current view
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.pageYOffset + 150; // offset for nav header heights

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPosition >= top && scrollPosition < top + height) {
            // Desktop links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
            // Mobile Drawer links
            document.querySelectorAll('.drawer-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// 5. Testimonial Slideshow logic
function initTestimonialSlider() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-indicators .dot');
    const prevBtn = document.getElementById('slider-prev-btn');
    const nextBtn = document.getElementById('slider-next-btn');
    let currentIndex = 0;
    let autoPlayTimer;

    const showSlide = (index) => {
        // Handle wrapping
        if (index >= slides.length) currentIndex = 0;
        else if (index < 0) currentIndex = slides.length - 1;
        else currentIndex = index;

        // Reset states
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Set active slide/dot
        slides[currentIndex].classList.add('active');
        dots[currentIndex].classList.add('active');
    };

    const startAutoPlay = () => {
        clearInterval(autoPlayTimer);
        autoPlayTimer = setInterval(() => {
            showSlide(currentIndex + 1);
        }, 5000); // 5 seconds autoplay
    };

    prevBtn.addEventListener('click', () => {
        showSlide(currentIndex - 1);
        startAutoPlay(); // reset timer
    });

    nextBtn.addEventListener('click', () => {
        showSlide(currentIndex + 1);
        startAutoPlay(); // reset timer
    });

    // Dot indicators click
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const idx = parseInt(dot.getAttribute('data-index'));
            showSlide(idx);
            startAutoPlay();
        });
    });

    // Initialize AutoPlay slider
    startAutoPlay();
}

// 6. Real-time Product Catalog Grid (Rendering, Searching, & Filtering)
function initCatalogGrid() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const catalogSearchInput = document.getElementById('catalog-search-input');
    const searchClearBtn = document.getElementById('search-clear-btn');
    const wishlistFilterToggle = document.getElementById('wishlist-filter-toggle');
    const wishlistFilterCount = document.getElementById('wishlist-filter-count');

    // Register Category Buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            activeFilters.category = btn.getAttribute('data-category');
            renderCatalog();
        });
    });

    // Live catalog search handler
    catalogSearchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        activeFilters.search = query;

        // Toggle clear search cross button
        if (query !== '') {
            searchClearBtn.classList.add('active');
        } else {
            searchClearBtn.classList.remove('active');
        }

        renderCatalog();
    });

    // Clear search query
    searchClearBtn.addEventListener('click', () => {
        catalogSearchInput.value = '';
        activeFilters.search = '';
        searchClearBtn.classList.remove('active');
        renderCatalog();
    });

    // Toggle Wishlist Display Only mode
    wishlistFilterToggle.addEventListener('click', () => {
        activeFilters.wishlistOnly = !activeFilters.wishlistOnly;
        
        if (activeFilters.wishlistOnly) {
            wishlistFilterToggle.innerHTML = "Show All Products Instead";
            wishlistFilterToggle.classList.add('active');
            document.getElementById('filter-mode-text').innerText = "My Wishlist Items";
        } else {
            const currentCat = document.querySelector('.filter-btn.active').innerText;
            wishlistFilterToggle.innerHTML = `Show Only My Wishlist (<span id="wishlist-filter-count">${wishlist.length}</span>)`;
            wishlistFilterToggle.classList.remove('active');
            document.getElementById('filter-mode-text').innerText = `${currentCat}`;
            // resync count text container
            document.getElementById('wishlist-filter-count').innerText = wishlist.length;
        }

        renderCatalog();
    });

    // Initial render
    renderCatalog();
}

function renderCatalog() {
    const grid = document.getElementById('products-catalog-grid');
    grid.innerHTML = ''; // Clear items

    // Filter array
    const filtered = PRODUCTS_DATA.filter(item => {
        // Category check
        const matchCategory = activeFilters.category === 'all' || item.category === activeFilters.category;
        
        // Search check
        const matchSearch = activeFilters.search === '' || 
            item.title.toLowerCase().includes(activeFilters.search.toLowerCase()) ||
            item.description.toLowerCase().includes(activeFilters.search.toLowerCase());

        // Wishlist check
        const matchWishlist = !activeFilters.wishlistOnly || wishlist.includes(item.id);

        return matchCategory && matchSearch && matchWishlist;
    });

    // Wishlist filters indicator count update
    const filterCountElem = document.getElementById('wishlist-filter-count');
    if (filterCountElem) {
        filterCountElem.innerText = wishlist.length;
    }

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-catalog-state">
                <i class="fa-regular fa-folder-open" style="font-size: 2.5rem; display: block; margin-bottom: 15px; color: var(--border-color);"></i>
                <p>No cute items found matching your selection.</p>
                ${activeFilters.wishlistOnly ? '<button class="btn btn-primary" style="margin-top: 15px;" onclick="resetWishlistFilter()">Go back to Catalog</button>' : ''}
            </div>
        `;
        return;
    }

    // Render items
    filtered.forEach(item => {
        const isWishlisted = wishlist.includes(item.id);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('data-id', item.id);

        card.innerHTML = `
            <div class="product-card-visual">
                ${item.badge ? `<span class="product-card-badge">${item.badge}</span>` : ''}
                <button class="product-card-wishlist ${isWishlisted ? 'active' : ''}" aria-label="Toggle Wishlist" data-wishlist-id="${item.id}">
                    <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
                ${getProductSVG(item.svgType, 130)}
            </div>
            <div class="product-card-details">
                <span class="product-card-cat">${item.category}</span>
                <h3 class="product-card-title">${item.title}</h3>
                <div class="product-card-meta">
                    <span class="product-card-price">$${item.price.toFixed(2)}</span>
                    <button class="product-card-btn" data-modal-trigger-id="${item.id}">Quick View</button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });

    // Rebind newly created buttons
    bindProductEvents();
}

// Global handle to reset wishlist filter from empty view click helper
window.resetWishlistFilter = function() {
    activeFilters.wishlistOnly = false;
    const wishlistFilterToggle = document.getElementById('wishlist-filter-toggle');
    if (wishlistFilterToggle) {
        wishlistFilterToggle.innerHTML = `Show Only My Wishlist (<span id="wishlist-filter-count">${wishlist.length}</span>)`;
        wishlistFilterToggle.classList.remove('active');
        document.getElementById('filter-mode-text').innerText = "All Products";
    }
    renderCatalog();
};

// Bind clicks inside the dynamic cards
function bindProductEvents() {
    // Wishlist clicks
    const heartBtns = document.querySelectorAll('.product-card-wishlist');
    heartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.getAttribute('data-wishlist-id');
            toggleWishlist(id);
        });
    });

    // Quick View clicks
    const modalBtns = document.querySelectorAll('[data-modal-trigger-id]');
    modalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-modal-trigger-id');
            openQuickView(id);
        });
    });
}

// 7. Wishlist State Management
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    const item = PRODUCTS_DATA.find(p => p.id === productId);

    if (index === -1) {
        // Add to wishlist
        wishlist.push(productId);
        showToast(`Added "${item.title}" to your wishlist! 🌸`, "wishlist-added", "fa-solid fa-heart");
    } else {
        // Remove from wishlist
        wishlist.splice(index, 1);
        showToast(`Removed "${item.title}" from your wishlist.`, "default", "fa-regular fa-heart");
    }

    // Save state
    localStorage.setItem('petalpop_wishlist', JSON.stringify(wishlist));

    // Refresh UI
    updateWishlistUI();
    
    // Partially re-render only active filter states to optimize DOM manipulation
    if (activeFilters.wishlistOnly) {
        renderCatalog();
    } else {
        // Just toggle heart states in place on existing DOM
        const targetHearts = document.querySelectorAll(`[data-wishlist-id="${productId}"]`);
        targetHearts.forEach(heart => {
            const isWishlisted = wishlist.includes(productId);
            if (isWishlisted) {
                heart.classList.add('active');
                heart.innerHTML = '<i class="fa-solid fa-heart"></i>';
            } else {
                heart.classList.remove('active');
                heart.innerHTML = '<i class="fa-regular fa-heart"></i>';
            }
        });
    }
}

// Refresh counts in header
function updateWishlistUI() {
    const badge = document.getElementById('wishlist-count');
    const headerHeart = document.querySelector('.wishlist-trigger i');
    const totalCount = wishlist.length;

    badge.innerText = totalCount;
    
    // Micro animation bounce on count update
    badge.classList.remove('bounce-badge');
    void badge.offsetWidth; // trigger reflow
    badge.classList.add('bounce-badge');

    if (totalCount > 0) {
        headerHeart.className = 'fa-solid fa-heart';
        headerHeart.style.color = 'var(--primary-pink)';
    } else {
        headerHeart.className = 'fa-regular fa-heart';
        headerHeart.style.color = 'inherit';
    }

    // Update wishlist section indicator counts
    const indicatorCount = document.getElementById('wishlist-filter-count');
    if (indicatorCount) {
        indicatorCount.innerText = totalCount;
    }
}

// 8. Quick View Detail Modal
function initQuickViewModal() {
    const modal = document.getElementById('product-detail-modal');
    const closeBtn = document.getElementById('modal-close-btn');

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // unlock scroll
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

function openQuickView(productId) {
    const item = PRODUCTS_DATA.find(p => p.id === productId);
    if (!item) return;

    const modal = document.getElementById('product-detail-modal');
    const wrapper = document.getElementById('modal-content-wrapper');

    const isWishlisted = wishlist.includes(item.id);

    // Build modal markup
    wrapper.innerHTML = `
        <!-- Left Visual Column -->
        <div class="modal-visual-column">
            <div class="modal-main-image-wrapper">
                <div id="modal-primary-view">${getProductSVG(item.svgType, 180)}</div>
            </div>
            <!-- Gallery Thumbnails simulating visual variations -->
            <div class="modal-gallery-thumbs">
                <div class="gallery-thumb active" data-view="primary" title="Default view">
                    ${getProductSVG(item.svgType, 40)}
                </div>
                <div class="gallery-thumb" data-view="zoom" title="Details view">
                    <svg viewBox="0 0 100 100" width="40" height="40">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="var(--primary-pink)" stroke-dasharray="4" />
                        <path d="M 40 40 Q 50 60 60 40" stroke="var(--deep-plum)" stroke-width="3" stroke-linecap="round" fill="none" />
                        <circle cx="48" cy="52" r="3" fill="var(--primary-pink)" />
                        <circle cx="52" cy="52" r="3" fill="var(--primary-pink)" />
                    </svg>
                </div>
                <div class="gallery-thumb" data-view="color" title="Color swatch view">
                    <svg viewBox="0 0 100 100" width="40" height="40">
                        <circle cx="30" cy="50" r="16" fill="var(--primary-pink)" />
                        <circle cx="50" cy="50" r="16" fill="var(--bloom-lavender)" />
                        <circle cx="70" cy="50" r="16" fill="var(--soft-pink)" />
                    </svg>
                </div>
            </div>
        </div>

        <!-- Right Details Column -->
        <div class="modal-details-column">
            <span class="modal-cat">${item.category}</span>
            <h2 class="modal-title">${item.title}</h2>
            <div class="modal-price">$${item.price.toFixed(2)}</div>
            
            <p class="modal-desc">${item.description}</p>
            
            <div class="modal-specs">
                <h4 style="margin-bottom: 8px; font-size: 0.95rem;">Highlights:</h4>
                <ul style="list-style-type: disc; padding-left: 20px; font-size: 0.85rem; color: var(--text-muted); display: flex; flex-direction: column; gap: 4px;">
                    ${item.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
            </div>

            <div class="modal-qty-container">
                <span class="qty-label">Quantity:</span>
                <div class="qty-selectors">
                    <button class="qty-btn" id="modal-qty-minus"><i class="fa-solid fa-minus"></i></button>
                    <span class="qty-number" id="modal-qty-val">1</span>
                    <button class="qty-btn" id="modal-qty-plus"><i class="fa-solid fa-plus"></i></button>
                </div>
            </div>

            <div class="modal-actions">
                <button class="btn btn-primary" id="modal-add-cart-btn"><i class="fa-solid fa-bag-shopping"></i> Add to Cart (Simulated)</button>
                <button class="btn btn-secondary" id="modal-wishlist-toggle" style="flex: 0 0 54px; padding: 0;">
                    <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart" style="font-size: 1.25rem;"></i>
                </button>
            </div>
        </div>
    `;

    // Bind Quantity controls inside modal
    let qty = 1;
    const qtyMinus = document.getElementById('modal-qty-minus');
    const qtyPlus = document.getElementById('modal-qty-plus');
    const qtyVal = document.getElementById('modal-qty-val');

    qtyMinus.addEventListener('click', () => {
        if (qty > 1) {
            qty--;
            qtyVal.innerText = qty;
        }
    });

    qtyPlus.addEventListener('click', () => {
        qty++;
        qtyVal.innerText = qty;
    });

    // Bind Gallery switching
    const thumbs = document.querySelectorAll('.gallery-thumb');
    const primaryView = document.getElementById('modal-primary-view');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');

            const view = thumb.getAttribute('data-view');
            if (view === 'primary') {
                primaryView.innerHTML = getProductSVG(item.svgType, 180);
            } else if (view === 'zoom') {
                primaryView.innerHTML = `
                    <svg viewBox="0 0 100 100" width="180" height="180">
                        <rect x="15" y="15" width="70" height="70" rx="10" fill="var(--white)" stroke="var(--soft-pink)" stroke-width="2" />
                        <text x="50" y="45" font-family="var(--font-display)" font-size="14" fill="var(--deep-plum)" text-anchor="middle" font-weight="700">100% Quality</text>
                        <text x="50" y="65" font-family="var(--font-body)" font-size="11" fill="var(--primary-pink)" text-anchor="middle" font-weight="700">Handcrafted Love</text>
                    </svg>
                `;
            } else if (view === 'color') {
                primaryView.innerHTML = `
                    <svg viewBox="0 0 100 100" width="180" height="180">
                        <circle cx="50" cy="50" r="40" fill="none" stroke="var(--border-color)" stroke-width="2" />
                        <text x="50" y="45" font-family="var(--font-display)" font-size="12" fill="var(--text-muted)" text-anchor="middle">Color Swatches</text>
                        <!-- Interactive Swatches graphic -->
                        <circle cx="35" cy="62" r="10" fill="var(--primary-pink)" stroke="var(--white)" stroke-width="2"/>
                        <circle cx="50" cy="62" r="10" fill="var(--bloom-lavender)" stroke="var(--white)" stroke-width="2"/>
                        <circle cx="65" cy="62" r="10" fill="var(--soft-pink)" stroke="var(--white)" stroke-width="2"/>
                    </svg>
                `;
            }
        });
    });

    // Bind Wishlist toggle inside modal
    const modalWishlist = document.getElementById('modal-wishlist-toggle');
    modalWishlist.addEventListener('click', () => {
        toggleWishlist(item.id);
        const updatedWishlisted = wishlist.includes(item.id);
        modalWishlist.innerHTML = `<i class="${updatedWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart" style="font-size: 1.25rem;"></i>`;
    });

    // Bind Add to Cart action (Simulated feedback)
    const addCartBtn = document.getElementById('modal-add-cart-btn');
    addCartBtn.addEventListener('click', () => {
        showToast(`Simulated Order: Added ${qty}x "${item.title}" to your cart! 🎁`, "success", "fa-solid fa-gift");
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Launch Modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // lock scroll
}

// 9. Contact Form Inputs Client-Side Validation Engine
function initContactFormValidation() {
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const subjectSelect = document.getElementById('form-subject');
    const messageInput = document.getElementById('form-message');

    // Validation Regex pattern matching standard emails
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validateField = (input, condition, errorId) => {
        const group = input.parentElement;
        if (condition) {
            group.classList.remove('invalid');
            return true;
        } else {
            group.classList.add('invalid');
            return false;
        }
    };

    // Real-time blur validation triggers
    nameInput.addEventListener('blur', () => {
        validateField(nameInput, nameInput.value.trim().length >= 3, 'error-name');
    });

    emailInput.addEventListener('blur', () => {
        validateField(emailInput, emailRegex.test(emailInput.value.trim()), 'error-email');
    });

    subjectSelect.addEventListener('blur', () => {
        validateField(subjectSelect, subjectSelect.value !== '', 'error-subject');
    });

    messageInput.addEventListener('blur', () => {
        validateField(messageInput, messageInput.value.trim() !== '', 'error-message');
    });

    // Form submission interceptor
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Perform all validation checks
        const isNameValid = validateField(nameInput, nameInput.value.trim().length >= 3, 'error-name');
        const isEmailValid = validateField(emailInput, emailRegex.test(emailInput.value.trim()), 'error-email');
        const isSubjectValid = validateField(subjectSelect, subjectSelect.value !== '', 'error-subject');
        const isMessageValid = validateField(messageInput, messageInput.value.trim() !== '', 'error-message');

        if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
            // Form is valid! Execute simulation output
            const submitBtn = document.getElementById('form-submit-btn');
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

            setTimeout(() => {
                // Success feedback
                showToast(`Message Sent! Thank you, ${nameInput.value.trim()}! We'll reply within 24 hours. 🌸`, "success", "fa-solid fa-circle-check");
                
                // Reset form fields
                form.reset();
                
                // Clear validation classes
                document.querySelectorAll('.form-group').forEach(g => g.classList.remove('invalid'));

                // Restore button
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
            }, 1200);
        } else {
            // Fire failure warning toast
            showToast("Please review and fix the empty or invalid fields in the form.", "error", "fa-solid fa-triangle-exclamation");
        }
    });
}

// 10. FAQ Expandable Accordions
function initFAQAccordion() {
    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');

            // Close all items
            document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));

            // Toggle selected item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// 11. Newsletter Form Handler
function initNewsletterSubscription() {
    const form = document.getElementById('newsletter-form');
    const input = document.getElementById('newsletter-email');
    const feedback = document.getElementById('newsletter-feedback-msg');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailVal = input.value.trim();

        if (emailRegex.test(emailVal)) {
            // Success
            feedback.innerText = "Subscribed successfully! Welcome to the bloom ✨";
            feedback.className = "newsletter-feedback success";
            input.value = '';
            showToast("Thank you for joining the PetalPop newsletter loop! 🌸", "success", "fa-solid fa-envelope-open-text");
            
            // Clear message after 4s
            setTimeout(() => {
                feedback.innerText = '';
            }, 4000);
        } else {
            // Error
            feedback.innerText = "Please enter a valid email address.";
            feedback.className = "newsletter-feedback error";
            showToast("Invalid email entered for the newsletter.", "error", "fa-solid fa-triangle-exclamation");
        }
    });
}

// 12. Dynamic Toast Notifications Generator Helper
function showToast(message, type = "default", iconClass = "fa-solid fa-info") {
    const container = document.getElementById('toast-container');
    
    // Create element
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    
    let borderStyle = 'var(--primary-pink)';
    let iconColor = 'var(--primary-pink)';
    
    if (type === 'success') {
        borderStyle = '#4ade80';
        iconColor = '#4ade80';
    } else if (type === 'error') {
        borderStyle = 'var(--primary-pink)';
        iconColor = 'var(--primary-pink)';
    } else if (type === 'wishlist-added') {
        borderStyle = 'var(--primary-pink)';
        iconColor = 'var(--primary-pink)';
    }

    toast.style.borderLeftColor = borderStyle;

    toast.innerHTML = `
        <div class="toast-icon" style="color: ${iconColor};">
            <i class="${iconClass}"></i>
        </div>
        <div class="toast-content">${message}</div>
        <button class="toast-close">&times;</button>
    `;

    container.appendChild(toast);

    // Fade/Slide In trigger reflow
    void toast.offsetWidth;
    toast.classList.add('active');

    // Close button trigger
    const closeBtn = toast.querySelector('.toast-close');
    const dismissToast = () => {
        toast.classList.remove('active');
        toast.style.transform = 'translateX(120%)';
        setTimeout(() => {
            toast.remove();
        }, 4000);
    };

    closeBtn.addEventListener('click', dismissToast);

    // Autoclose after 4.5 seconds
    setTimeout(dismissToast, 4500);
}
