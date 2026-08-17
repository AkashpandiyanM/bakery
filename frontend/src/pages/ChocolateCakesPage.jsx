import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaSearch,
  FaStar,
  FaHeart,
  FaEye,
  FaShoppingBag,
  FaBolt,
  FaTimes,
  FaFilter,
  FaCheck,
  FaPlus,
  FaMinus,
  FaGift,
  FaCrown,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
  FaInstagram,
  FaFacebook,
  FaPinterest,
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { executeBuyNow } from '../utils/buyNowHelper';

export const chocolateCakesData = [
  {
    id: 'choc-1',
    name: '🍫 Chocolate Truffle Cake',
    shortName: 'Chocolate Truffle Cake',
    price: 799,
    originalPrice: 949,
    rating: 4.9,
    reviewsCount: 340,
    popular: true,
    latest: false,
    badge: 'Popular',
    freshlyBaked: true,
    defaultFlavor: 'Silky Cocoa Truffle',
    description: 'Decadent multi-layered Dutch cocoa sponge smothered in rich chocolate truffle ganache and dark chocolate curls.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'choc-2',
    name: '🍫 Dark Chocolate Cake',
    shortName: 'Dark Chocolate Cake',
    price: 899,
    originalPrice: 1049,
    rating: 5.0,
    reviewsCount: 290,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    defaultFlavor: '70% Belgian Dark Chocolate',
    description: 'Intense 70% dark Belgian cocoa bittersweet sponge layered with dark chocolate mirror glaze and cocoa nibs.',
    image: 'https://images.unsplash.com/photo-1542827637-0d4d61b6c8d4?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'choc-3',
    name: '🍫 Chocolate Fudge Cake',
    shortName: 'Chocolate Fudge Cake',
    price: 949,
    originalPrice: 1099,
    rating: 4.9,
    reviewsCount: 240,
    popular: false,
    latest: false,
    badge: null,
    freshlyBaked: true,
    defaultFlavor: 'Salted Caramel Chocolate Fudge',
    description: 'Gooey, dense chocolate fudge layers dripping with warm chocolate sauce and sprinkled with sea salt flakes.',
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'choc-4',
    name: '🍫 Chocolate Mousse Cake',
    shortName: 'Chocolate Mousse Cake',
    price: 999,
    originalPrice: 1149,
    rating: 4.8,
    reviewsCount: 210,
    popular: false,
    latest: true,
    badge: null,
    freshlyBaked: true,
    defaultFlavor: 'Choco Mousse Glaze',
    description: 'Light, airy double chocolate mousse set atop a soft cocoa biscuit crust and finished with shiny cocoa glaze.',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'choc-5',
    name: '🍫 KitKat Chocolate Cake',
    shortName: 'KitKat Chocolate Cake',
    price: 1199,
    originalPrice: 1399,
    rating: 5.0,
    reviewsCount: 410,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    defaultFlavor: 'Crispy KitKat & Cream',
    description: 'Celebratory cake ringed with crispy KitKat chocolate bars and topped with colourful chocolate M&M candies.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'choc-6',
    name: '🍫 Ferrero Rocher Cake',
    shortName: 'Ferrero Rocher Cake',
    price: 1499,
    originalPrice: 1699,
    rating: 5.0,
    reviewsCount: 480,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    defaultFlavor: 'Nutty Ferrero Rocher',
    description: 'Nutella hazelnut chocolate cream layers coated in crushed roasted hazelnut wafers and whole Ferrero Rocher pralines.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'choc-7',
    name: '🍫 Oreo Chocolate Cake',
    shortName: 'Oreo Chocolate Cake',
    price: 1099,
    originalPrice: 1249,
    rating: 4.9,
    reviewsCount: 260,
    popular: false,
    latest: false,
    badge: null,
    freshlyBaked: true,
    defaultFlavor: 'Crispy KitKat & Cream',
    description: 'Rich dark cocoa sponge layered with cookies and cream Oreo filling and topped with crunchy whole Oreo cookies.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'choc-8',
    name: '🍫 Premium Belgian Chocolate Cake',
    shortName: 'Premium Belgian Chocolate Cake',
    price: 1799,
    originalPrice: 1999,
    rating: 5.0,
    reviewsCount: 520,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    defaultFlavor: '70% Belgian Dark Chocolate',
    description: 'Ultra-luxurious gourmet Belgian chocolate cake decorated with 24k edible gold dust, chocolate macaroons, and handmade choc truffles.',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80',
  },
];

const flavorOptionsList = [
  'All Flavors',
  'Silky Cocoa Truffle',
  '70% Belgian Dark Chocolate',
  'Salted Caramel Chocolate Fudge',
  'Choco Mousse Glaze',
  'Crispy KitKat & Cream',
  'Nutty Ferrero Rocher',
];

const customerReviews = [
  {
    id: 1,
    name: 'Kabir & Riya Saxena',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/33.jpg',
    text: 'The Ferrero Rocher Chocolate Cake was divine! Rich, hazelnutty chocolate ganache with crunch in every single bite.',
  },
  {
    id: 2,
    name: 'Aisha Khan',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/48.jpg',
    text: 'Premium Belgian Chocolate Cake exceeded expectations! Dark, sophisticated cocoa taste with stunning gold dust presentation.',
  },
  {
    id: 3,
    name: 'Vikrant Roy',
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/men/62.jpg',
    text: 'Chocolate Truffle Cake was so fresh and soft. Arrived in insulated packaging right on time for our party!',
  },
];

const relatedProducts = [
  {
    title: 'Birthday Cakes',
    subtitle: 'Vibrant celebratory cakes crafted for special days.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
    link: '/birthday-cakes',
    badge: 'Popular',
  },
  {
    title: 'Eggless Cakes',
    subtitle: '100% pure vegetarian cakes baked to perfection.',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80',
    link: '/eggless-cakes',
    badge: '100% Veg',
  },
  {
    title: 'Cupcakes',
    subtitle: 'Miniature chocolate & frosting cupcake delights.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6afa?auto=format&fit=crop&w=800&q=80',
    link: '/categories/cupcakes',
    badge: 'Party Favs',
  },
  {
    title: 'French Pastries',
    subtitle: 'Authentic flaky croissants, éclairs & macarons.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    link: '/categories/french-pastries',
    badge: 'Authentic',
  },
];

const ChocolateCakesPage = () => {
  const navigate = useNavigate();
  const { addToCart, isAuthenticated } = useAuth();
  const [selectedFlavorFilter, setSelectedFlavorFilter] = useState('All Flavors');
  const [selectedWeightFilter, setSelectedWeightFilter] = useState('All Weights');
  const [selectedMinRating, setSelectedMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [sortBy, setSortBy] = useState('popularity');

  const [cardWeights, setCardWeights] = useState({});
  const [cardFlavors, setCardFlavors] = useState({});
  const [quantities, setQuantities] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const toggleWishlist = (id, name) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((item) => item !== id));
      showToast(`Removed "${name}" from Wishlist`);
    } else {
      setWishlist([...wishlist, id]);
      showToast(`Added "${name}" to Wishlist ❤️`);
    }
  };

  const handleCardWeightChange = (productId, weight) => {
    setCardWeights((prev) => ({ ...prev, [productId]: weight }));
  };

  const handleCardFlavorChange = (productId, flavor) => {
    setCardFlavors((prev) => ({ ...prev, [productId]: flavor }));
  };

  const handleQuantityChange = (productId, delta) => {
    setQuantities((prev) => {
      const current = prev[productId] || 1;
      const updated = Math.max(1, current + delta);
      return { ...prev, [productId]: updated };
    });
  };

  const getWeightMultiplier = (weight) => {
    if (weight === '1kg') return 1.75;
    if (weight === '2kg') return 3.1;
    if (weight === '3kg') return 4.4;
    return 1.0; // 500g base price
  };

  const calculateAdjustedPrice = (basePrice, weight) => {
    const mult = getWeightMultiplier(weight);
    return Math.round(basePrice * mult);
  };

  const filteredCakes = chocolateCakesData
    .filter((cake) => {
      const matchesPrice = cake.price <= maxPrice;
      const matchesRating = selectedMinRating === 0 || cake.rating >= selectedMinRating;
      const matchesFlavor =
        selectedFlavorFilter === 'All Flavors' ||
        cake.defaultFlavor === selectedFlavorFilter;
      const matchesWeight = selectedWeightFilter === 'All Weights' || true;

      return matchesPrice && matchesRating && matchesFlavor && matchesWeight;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'latest') return b.latest ? 1 : -1;
      if (sortBy === 'popularity') return b.reviewsCount - a.reviewsCount;
      return 0;
    });

  return (
    <div className="space-y-16 py-2">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-[#3d2417] px-6 py-3.5 text-sm font-bold text-cream shadow-2xl backdrop-blur-md animate-bounce border border-amber-500/30">
          <FaCheck className="text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 🍫 Hero Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-black text-white shadow-2xl min-h-[460px] flex items-center justify-center border border-amber-700/30">
        <img
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1600&q=80"
          alt="Chocolate Cakes Hero Banner"
          className="absolute inset-0 h-full w-full object-cover opacity-55 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/40" />

        <div className="relative z-10 p-8 sm:p-14 max-w-3xl text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-600/20 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-amber-200 backdrop-blur-md">
            <FaCrown className="text-amber-400" /> Pure Belgian Cocoa Indulgence
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-white font-serif drop-shadow-lg">
            🍫 Chocolate Cakes
          </h1>
          <p className="text-base sm:text-lg leading-8 text-cream/90 font-light max-w-2xl mx-auto">
            Experience the rich taste of handcrafted chocolate cakes made with premium cocoa and fresh ingredients.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row pt-2">
            <a
              href="#chocolate-collection-grid"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-700 px-8 py-3.5 text-sm font-bold text-cream shadow-xl transition-all duration-300 hover:from-amber-500 hover:to-amber-600 hover:scale-105"
            >
              Order Now <FaShoppingBag />
            </a>
            <a
              href="#chocolate-collection-grid"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105"
            >
              Explore Collection
            </a>
          </div>
        </div>
      </div>

      {/* 🍫 Chocolate Special Offer Banner */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#2a170d] via-[#472717] to-[#170c06] p-6 text-white shadow-[0_24px_80px_rgba(71,39,23,0.4)] sm:p-8 lg:p-10 border border-amber-500/30">
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-lg animate-pulse">
                <FaGift className="text-amber-900" /> 🍫 Chocolate Lovers Offer
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-amber-100 font-serif">
                Flat <span className="text-amber-400">20% OFF</span> on All Chocolate Cakes!
              </h3>
              <ul className="space-y-2 text-sm text-cream/90 font-light">
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🧁 <strong>Free Chocolate Cupcakes Box</strong> on orders above <strong>₹1,499</strong>.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🍫 Made with <strong>100% Belgian Dark Cocoa & Fresh Cream</strong>.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🎁 Use promo code <span className="font-mono font-bold text-amber-300">CHOC20</span> at checkout.
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                showToast('Coupon CHOC20 applied! 20% OFF + Free Choc Cupcakes Unlocked! 🧁');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-8 py-3.5 text-xs font-bold text-black shadow-xl transition-all duration-300 hover:bg-white hover:scale-105"
            >
              Order Now & Claim 20% OFF
            </button>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl min-h-[270px]">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80"
              alt="Chocolate Lovers Offer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/60 backdrop-blur-md p-3 text-center border border-amber-500/30">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                🧁 Free Gourmet Chocolate Cupcakes Pack Included
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div id="chocolate-collection-grid" className="rounded-[2rem] border border-amber-500/20 bg-white p-6 shadow-soft dark:bg-[#1d1915] dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Filter by Price */}
          <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
            <FaFilter className="text-cocoa" /> Max Base Price:
            <input
              type="range"
              min="700"
              max="2000"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="accent-cocoa cursor-pointer w-28"
            />
            <span className="font-mono text-cocoa dark:text-amber-300">≤ ₹{maxPrice}</span>
          </div>

          {/* Filter by Weight */}
          <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
            <span>Weight:</span>
            <select
              value={selectedWeightFilter}
              onChange={(e) => setSelectedWeightFilter(e.target.value)}
              className="rounded-full border border-bakery/15 bg-cream/70 px-3.5 py-2 text-xs font-bold text-bakery outline-none dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
            >
              <option value="All Weights">All Weights</option>
              <option value="500g">500g</option>
              <option value="1kg">1kg</option>
              <option value="2kg">2kg</option>
              <option value="3kg">3kg</option>
            </select>
          </div>

          {/* Filter by Rating */}
          <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
            <span>Rating:</span>
            <select
              value={selectedMinRating}
              onChange={(e) => setSelectedMinRating(Number(e.target.value))}
              className="rounded-full border border-bakery/15 bg-cream/70 px-3.5 py-2 text-xs font-bold text-bakery outline-none dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
            >
              <option value={0}>All Ratings</option>
              <option value={4.8}>⭐ 4.8+</option>
              <option value={4.9}>⭐ 4.9+</option>
              <option value={5.0}>⭐ 5.0</option>
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
            <span>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border border-bakery/15 bg-cream/70 px-4 py-2 text-xs font-bold text-bakery outline-none dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
            >
              <option value="popularity">Sort by Popularity</option>
              <option value="latest">Sort by Latest</option>
              <option value="price-low">Sort by Price: Low to High</option>
              <option value="price-high">Sort by Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Chocolate Cake Collection Grid: Desktop 4 / Tablet 2 / Mobile 1 */}
      {filteredCakes.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-bakery/20 bg-white p-12 text-center dark:bg-[#1d1915]">
          <p className="text-lg font-bold text-bakery dark:text-cream">No chocolate cakes match your filter criteria!</p>
          <button
            onClick={() => {
              setMaxPrice(2000);
              setSelectedFlavorFilter('All Flavors');
              setSelectedWeightFilter('All Weights');
              setSelectedMinRating(0);
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-bakery px-6 py-2 text-xs font-bold text-cream"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCakes.map((product) => {
            const currentWeight = cardWeights[product.id] || '500g';
            const currentFlavor = cardFlavors[product.id] || product.defaultFlavor;
            const currentQty = quantities[product.id] || 1;
            const isWishlisted = wishlist.includes(product.id);
            const calculatedPrice = calculateAdjustedPrice(product.price, currentWeight);

            return (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-amber-500/20 bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                    {/* Badge */}
                    {product.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-amber-600 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-cream shadow-md">
                        ⭐ {product.badge}
                      </span>
                    )}

                    {/* Premium Chocolate & Freshly Baked Badges */}
                    <div className="absolute left-3 bottom-3 flex flex-wrap gap-1">
                      <span className="rounded-full bg-[#3d2417]/95 px-2.5 py-0.5 text-[10px] font-bold text-amber-300 border border-amber-400/30 backdrop-blur-sm">
                        🍫 Premium Chocolate
                      </span>
                      <span className="rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                        🌿 Freshly Baked
                      </span>
                    </div>

                    {/* Overlay Action Buttons */}
                    <div className="absolute right-3 bottom-3 flex flex-col gap-2">
                      <button
                        onClick={() => toggleWishlist(product.id, product.shortName)}
                        className={`rounded-full p-2.5 shadow-lg backdrop-blur-md transition ${
                          isWishlisted ? 'bg-rose-600 text-white' : 'bg-white/90 text-bakery hover:bg-white'
                        }`}
                        title="Wishlist"
                      >
                        <FaHeart className="text-xs" />
                      </button>
                      <button
                        onClick={() => setQuickViewProduct(product)}
                        className="rounded-full bg-white/90 p-2.5 text-bakery shadow-lg backdrop-blur-md transition hover:bg-white dark:bg-[#2c2018] dark:text-cream"
                        title="Quick View"
                      >
                        <FaEye className="text-xs" />
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-bakery dark:text-cream group-hover:text-cocoa transition-colors">
                        {product.name}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 text-amber-500 font-bold">
                        <FaStar />
                        <span>{product.rating} ({product.reviewsCount})</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        100% Cocoa
                      </span>
                    </div>

                    <p className="text-xs leading-5 text-bakery/75 dark:text-slate-300 line-clamp-2">
                      {product.description}
                    </p>

                    {/* Price Display */}
                    <div className="flex items-baseline justify-between pt-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-extrabold text-cocoa dark:text-amber-300">
                          ₹{calculatedPrice.toLocaleString('en-IN')}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-bakery/50 line-through dark:text-slate-400">
                            ₹{calculateAdjustedPrice(product.originalPrice, currentWeight).toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Weight Options Picker (500g, 1kg, 2kg, 3kg) */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Select Weight:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {['500g', '1kg', '2kg', '3kg'].map((wt) => (
                          <button
                            key={wt}
                            onClick={() => handleCardWeightChange(product.id, wt)}
                            className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                              currentWeight === wt
                                ? 'bg-amber-700 text-cream shadow-sm font-extrabold'
                                : 'bg-cream/60 text-bakery/80 hover:bg-bakery/10 dark:bg-[#2b2018] dark:text-cream/80'
                            }`}
                          >
                            {wt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Flavor Selection Dropdown */}
                    <div className="space-y-1 pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Flavor Selection:
                      </span>
                      <select
                        value={currentFlavor}
                        onChange={(e) => handleCardFlavorChange(product.id, e.target.value)}
                        className="w-full rounded-full border border-bakery/15 bg-cream/50 px-3 py-1.5 text-xs text-bakery outline-none dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
                      >
                        {flavorOptionsList.slice(1).map((flv) => (
                          <option key={flv} value={flv}>
                            {flv}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Quantity:
                      </span>
                      <div className="flex items-center rounded-full border border-bakery/15 bg-cream/50 p-1 dark:bg-[#2b2018]">
                        <button
                          onClick={() => handleQuantityChange(product.id, -1)}
                          className="rounded-full p-1.5 text-bakery hover:bg-white dark:text-cream"
                        >
                          <FaMinus className="text-[9px]" />
                        </button>
                        <span className="px-3 text-xs font-bold text-bakery dark:text-cream">
                          {currentQty}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(product.id, 1)}
                          className="rounded-full p-1.5 text-bakery hover:bg-white dark:text-cream"
                        >
                          <FaPlus className="text-[9px]" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Add to Cart & Buy Now Buttons */}
                <div className="p-5 pt-0 grid grid-cols-2 gap-2 mt-3">
                  <button
                    onClick={() => {
                      const price = calculateAdjustedPrice(product.price, currentWeight);
                      addToCart({
                        _id: product.id,
                        name: product.name,
                        price,
                        image: product.image,
                        quantity: currentQty,
                        size: currentWeight,
                        flavor: currentFlavor,
                        category: 'Chocolate Cakes',
                      });
                      showToast(`Added ${currentQty} x ${product.shortName} (${currentWeight}, ${currentFlavor}) to Cart! 🛒`);
                    }}
                    className="rounded-full border border-bakery/20 bg-white py-2.5 text-xs font-bold text-bakery transition hover:bg-cream dark:bg-[#251f1a] dark:text-cream dark:hover:bg-cream/20"
                  >
                    <FaShoppingBag className="inline mr-1 text-[10px]" /> Cart
                  </button>
                  <button
                    onClick={() => {
                      const currentWeightVal = cardWeights[product.id] || '500g';
                      const currentFlavorVal = cardFlavors[product.id] || product.defaultFlavor;
                      const currentQtyVal = quantities[product.id] || 1;
                      const price = calculateAdjustedPrice(product.price, currentWeightVal);
                      executeBuyNow(product, navigate, isAuthenticated, {
                        size: currentWeightVal,
                        flavor: currentFlavorVal,
                        quantity: currentQtyVal,
                        price,
                        category: 'Chocolate Cakes',
                      });
                    }}
                    className="rounded-full bg-amber-700 py-2.5 text-xs font-bold text-cream text-center transition hover:bg-amber-600 shadow-md"
                  >
                    <FaBolt className="inline mr-1 text-[10px]" /> Buy Now
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Customer Reviews Section */}
      <div className="space-y-6 rounded-[2.5rem] bg-cream/60 p-6 shadow-soft dark:bg-[#2b1f1a]/80 sm:p-10 border border-amber-500/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-cocoa dark:text-amber-300">
            Chocolate Lovers Feedback
          </span>
          <h3 className="text-3xl font-bold text-bakery dark:text-cream font-serif">Customer Reviews</h3>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {customerReviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-amber-400/30 bg-white p-6 shadow-sm dark:bg-[#1d1915] dark:border-white/10 space-y-3"
            >
              <div className="flex items-center gap-3">
                <img src={rev.image} alt={rev.name} className="h-12 w-12 rounded-full object-cover shadow-sm ring-2 ring-amber-500/40" />
                <div>
                  <h4 className="text-sm font-bold text-bakery dark:text-cream">{rev.name}</h4>
                  <div className="flex text-amber-500 text-xs">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-xs leading-5 text-bakery/75 dark:text-slate-300 italic">
                "{rev.text}"
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Related Products Showcase */}
      <div className="space-y-8 rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-[#1d1915] sm:p-10 border border-bakery/10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-cocoa dark:text-amber-300">
              More Bakery Favorites
            </span>
            <h3 className="text-3xl font-bold text-bakery dark:text-cream">Related Bakery Products</h3>
          </div>
          <Link to="/categories" className="text-xs font-bold text-cocoa hover:underline dark:text-amber-300">
            View All Categories →
          </Link>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((rel) => (
            <Link
              key={rel.title}
              to={rel.link}
              className="group relative overflow-hidden rounded-[2rem] bg-cream/40 p-4 shadow-sm transition hover:-translate-y-1.5 hover:shadow-xl dark:bg-[#251f1a]"
            >
              <div className="relative h-48 overflow-hidden rounded-2xl">
                <img src={rel.image} alt={rel.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute top-3 left-3 rounded-full bg-bakery/90 px-3 py-0.5 text-[10px] font-bold text-cream backdrop-blur-sm">
                  {rel.badge}
                </span>
              </div>
              <div className="mt-4 space-y-1">
                <h4 className="text-base font-bold text-bakery dark:text-cream group-hover:text-cocoa transition-colors">
                  {rel.title}
                </h4>
                <p className="text-xs text-bakery/70 dark:text-slate-300">
                  {rel.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bakery Footer Section */}
      <div className="rounded-[2.5rem] bg-[#1a0e08] p-8 text-cream shadow-2xl space-y-8 border border-amber-500/20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <FaCrown className="text-amber-400" /> Akash Sweets Chocolate Studio
            </h4>
            <p className="text-xs text-cream/70 leading-5">
              Handcrafting rich Dutch cocoa truffle cakes, Ferrero Rocher towers, and dark Belgian chocolate cake creations.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-amber-500 hover:text-black transition">
                <FaInstagram />
              </a>
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-amber-500 hover:text-black transition">
                <FaFacebook />
              </a>
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-amber-500 hover:text-black transition">
                <FaPinterest />
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Store Location</h4>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaMapMarkerAlt className="text-amber-400" /> 126 Chocolate Avenue, Cocoa Plaza, City Center
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaPhoneAlt className="text-amber-400" /> +91 98765 66666
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaEnvelope className="text-amber-400" /> chocolate@akashsweets.com
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Opening Hours</h4>
            <p className="text-xs text-cream/70">Monday - Sunday: 8:00 AM – 11:30 PM</p>
            <p className="text-xs text-amber-400 font-semibold">Fresh Midnight Delivery Available</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter Subscription</h4>
            <p className="text-xs text-cream/70">Subscribe for secret cocoa discount codes & new chocolate releases.</p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="w-full rounded-full bg-white/10 px-4 py-2 text-xs text-cream outline-none border border-white/20"
              />
              <button
                onClick={() => showToast('Subscribed to Chocolate Newsletter! 🍫')}
                className="rounded-full bg-amber-500 p-2.5 text-black hover:bg-white transition"
              >
                <FaPaperPlane className="text-xs" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-2xl dark:bg-[#1f1a16] border border-amber-500/30 md:p-8">
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute right-5 top-5 z-10 rounded-full bg-black/10 p-2 text-bakery transition hover:bg-black/20 dark:bg-white/10 dark:text-cream"
            >
              <FaTimes />
            </button>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="relative h-64 md:h-full overflow-hidden rounded-2xl">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-bakery dark:text-cream font-serif">
                    {quickViewProduct.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-amber-500 font-bold">
                    <FaStar />
                    <span>{quickViewProduct.rating} ({quickViewProduct.reviewsCount} reviews)</span>
                  </div>
                  <p className="text-xs leading-6 text-bakery/75 dark:text-slate-300">
                    {quickViewProduct.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="rounded-full bg-amber-600/20 px-3 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                      🍫 Premium Dutch & Belgian Cocoa
                    </span>
                    <span className="rounded-full bg-emerald-600/10 px-3 py-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      ✨ Freshly Baked Guarantee
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-cocoa dark:text-amber-300">
                      ₹{quickViewProduct.price.toLocaleString('en-IN')}
                    </span>
                    {quickViewProduct.originalPrice && (
                      <span className="text-sm text-bakery/50 line-through dark:text-slate-400">
                        ₹{quickViewProduct.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      addToCart({
                        _id: quickViewProduct.id,
                        name: quickViewProduct.name,
                        price: quickViewProduct.price,
                        image: quickViewProduct.image,
                        quantity: 1,
                        category: 'Chocolate Cakes',
                      });
                      showToast(`Added ${quickViewProduct.name} to Cart! 🛒`);
                      setQuickViewProduct(null);
                    }}
                    className="w-full rounded-full bg-amber-700 py-3 text-xs font-bold uppercase tracking-wider text-cream transition hover:bg-amber-600 shadow-lg"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChocolateCakesPage;
