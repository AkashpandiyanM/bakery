import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaSearch, FaStar, FaHeart, FaEye, FaShoppingBag, FaBolt, FaTimes, FaFilter, FaCheck,
  FaPlus, FaMinus, FaGift, FaLeaf, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaPaperPlane,
  FaInstagram, FaFacebook, FaPinterest,
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { executeBuyNow } from '../utils/buyNowHelper';

export const egglessCakesData = [
  {
    id: 'eggless-1',
    name: '🍫 Eggless Chocolate Cake',
    shortName: 'Eggless Chocolate Cake',
    price: 799,
    originalPrice: 949,
    rating: 4.9,
    reviewsCount: 310,
    popular: true,
    latest: false,
    badge: 'Popular',
    freshlyBaked: true,
    defaultFlavor: 'Rich Belgian Cocoa',
    description: 'Decadent 100% eggless sponge layered with dark Belgian chocolate fudge icing and silky cocoa glaze.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'eggless-2',
    name: '🍦 Eggless Vanilla Cake',
    shortName: 'Eggless Vanilla Cake',
    price: 699,
    originalPrice: 849,
    rating: 4.8,
    reviewsCount: 220,
    popular: false,
    latest: false,
    badge: null,
    freshlyBaked: true,
    defaultFlavor: 'Madagascar Vanilla Bean',
    description: 'Soft and fluffy eggless vanilla sponge infused with organic vanilla bean whipped buttercream.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'eggless-3',
    name: '❤️ Eggless Red Velvet Cake',
    shortName: 'Eggless Red Velvet Cake',
    price: 999,
    originalPrice: 1199,
    rating: 4.9,
    reviewsCount: 290,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    defaultFlavor: 'Red Velvet & Cream Cheese',
    description: '100% pure veg red cocoa sponge frosted with signature rich cream cheese and red cake crumbs.',
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'eggless-4',
    name: '🍍 Eggless Pineapple Cake',
    shortName: 'Eggless Pineapple Cake',
    price: 749,
    originalPrice: 899,
    rating: 4.7,
    reviewsCount: 180,
    popular: false,
    latest: false,
    badge: null,
    freshlyBaked: true,
    defaultFlavor: 'Hawaiian Pineapple',
    description: 'Tropical eggless sponge infused with crushed pineapples, whipped vanilla frosting, and glazed cherries.',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'eggless-5',
    name: '🧈 Eggless Butterscotch Cake',
    shortName: 'Eggless Butterscotch Cake',
    price: 849,
    originalPrice: 999,
    rating: 4.8,
    reviewsCount: 240,
    popular: true,
    latest: true,
    badge: 'Chef Choice',
    freshlyBaked: true,
    defaultFlavor: 'Crunchy Butterscotch',
    description: 'Delightful eggless cake layered with caramel drizzle, whipped cream, and crunchy butterscotch praline nuggets.',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'eggless-6',
    name: '🍓 Eggless Strawberry Cake',
    shortName: 'Eggless Strawberry Cake',
    price: 899,
    originalPrice: 1049,
    rating: 4.8,
    reviewsCount: 195,
    popular: false,
    latest: true,
    badge: null,
    freshlyBaked: true,
    defaultFlavor: 'Fresh Strawberry Puree',
    description: 'Moist eggless berry sponge coated in natural strawberry compote, whipped cream, and fresh fruit slices.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'eggless-7',
    name: '🍫 Eggless Black Forest Cake',
    shortName: 'Eggless Black Forest Cake',
    price: 949,
    originalPrice: 1099,
    rating: 4.9,
    reviewsCount: 330,
    popular: true,
    latest: false,
    badge: 'Classic Favorite',
    freshlyBaked: true,
    defaultFlavor: 'Dark Cherry Forest',
    description: 'German style eggless chocolate sponge layered with sweet cherry syrup, fresh whipped cream, and dark choc shavings.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'eggless-8',
    name: '🌈 Premium Eggless Designer Cake',
    shortName: 'Premium Eggless Designer Cake',
    price: 1499,
    originalPrice: 1799,
    rating: 5.0,
    reviewsCount: 410,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    defaultFlavor: 'Rich Belgian Cocoa',
    description: 'Custom multi-layer 100% pure veg luxury designer cake with smooth fondant finish and edible sugar art decorations.',
    image: 'https://images.unsplash.com/photo-1542827637-0d4d61b6c8d4?auto=format&fit=crop&w=900&q=80',
  },
];

const flavorOptionsList = [
  'All Flavors',
  'Rich Belgian Cocoa',
  'Madagascar Vanilla Bean',
  'Red Velvet & Cream Cheese',
  'Hawaiian Pineapple',
  'Crunchy Butterscotch',
  'Fresh Strawberry Puree',
  'Dark Cherry Forest',
];

const customerReviews = [
  {
    id: 1,
    name: 'Sunita & Ramesh Agrawal',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/55.jpg',
    text: 'Finding genuine 100% eggless cakes that taste soft and delicious used to be tough. Akash Sweets eggless cakes are mind-blowingly good!',
  },
  {
    id: 2,
    name: 'Deepak Joshi',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/44.jpg',
    text: 'Ordered the Eggless Red Velvet Cake for our family pooja celebration. Super moist, perfectly sweet, and 100% pure veg.',
  },
  {
    id: 3,
    name: 'Pooja Kulkarni',
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/women/28.jpg',
    text: 'Eggless Chocolate Cake was rich and fudgy. Nobody could tell it was eggless! Highly recommend to everyone looking for pure veg cakes.',
  },
];

const relatedProducts = [
  {
    title: 'Chocolate Cakes',
    subtitle: 'Loaded with premium cocoa, fudge & Belgian ganache.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    link: '/categories/chocolate-cakes',
    badge: 'Popular',
  },
  {
    title: 'Birthday Cakes',
    subtitle: 'Colorful handcrafted cakes to celebrate every age.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
    link: '/birthday-cakes',
    badge: 'Festive',
  },
  {
    title: 'Anniversary Cakes',
    subtitle: 'Romantic heart & floral cakes made for couples.',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80',
    link: '/anniversary-cakes',
    badge: 'Romantic',
  },
  {
    title: 'Cupcakes',
    subtitle: 'Delightful single-serve eggless dessert treats.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6afa?auto=format&fit=crop&w=800&q=80',
    link: '/categories/cupcakes',
    badge: 'Party Favs',
  },
];

const EgglessCakesPage = () => {
  const navigate = useNavigate();
  const { addToCart, isAuthenticated } = useAuth();
  const [selectedFlavorFilter, setSelectedFlavorFilter] = useState('All Flavors');
  const [selectedWeightFilter, setSelectedWeightFilter] = useState('All Weights');
  const [selectedMinRating, setSelectedMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1800);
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
    return 1.0; // 500g base price
  };

  const calculateAdjustedPrice = (basePrice, weight) => {
    const mult = getWeightMultiplier(weight);
    return Math.round(basePrice * mult);
  };

  const filteredCakes = egglessCakesData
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
    <div className="space-y-12 py-2">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-bakery px-6 py-3.5 text-sm font-bold text-cream shadow-2xl backdrop-blur-md animate-bounce dark:bg-emerald-700">
          <FaCheck className="text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#173627] via-[#1f4835] to-[#12281d] text-cream p-8 md:p-14 shadow-2xl">
        <div className="absolute right-0 top-0 -mr-16 -mt-16 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="relative z-10 grid items-center gap-8 md:grid-cols-2">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300 backdrop-blur-md border border-emerald-400/20">
              <FaLeaf className="text-emerald-400" /> 100% Pure Veg & Eggless
            </div>
            <h1 className="font-serif text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl leading-tight">
              Eggless Treats <br />
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-200 bg-clip-text text-transparent">
                Pure Delight, Zero Eggs
              </span>
            </h1>
            <p className="text-sm text-emerald-100/90 md:text-base leading-relaxed max-w-xl">
              Indulge in 100% vegetarian, eggless cakes crafted with condensed milk, fresh dairy cream, and natural fruit extracts. Perfect for traditional celebrations and pure veg preferences.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#eggless-collection-grid"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg transition hover:bg-emerald-400 hover:scale-105 active:scale-95"
              >
                Explore Eggless Cakes <FaLeaf />
              </a>
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-emerald-200 backdrop-blur-md">
                <FaAward className="text-amber-300" /> Guaranteed 100% Pure Veg Seal
              </div>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative mx-auto h-72 w-72 lg:h-80 lg:w-80 overflow-hidden rounded-[2rem] border-4 border-emerald-400/30 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80"
                alt="Eggless Special Cake"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/40 p-3 text-center backdrop-blur-md">
                <span className="text-xs font-extrabold text-emerald-300">🌿 100% Egg-Free Recipe</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div id="eggless-collection-grid" className="rounded-[2rem] border border-emerald-400/20 bg-white p-6 shadow-soft dark:bg-[#1d1915] dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Filter by Price */}
          <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
            <FaFilter className="text-cocoa" /> Max Base Price:
            <input
              type="range"
              min="600"
              max="1800"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="accent-cocoa cursor-pointer w-28"
            />
            <span className="font-mono text-cocoa dark:text-amber-300">≤ ₹{maxPrice}</span>
          </div>

          {/* Filter by Flavor */}
          <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
            <span>Flavor:</span>
            <select
              value={selectedFlavorFilter}
              onChange={(e) => setSelectedFlavorFilter(e.target.value)}
              className="rounded-full border border-bakery/15 bg-cream/70 px-3.5 py-2 text-xs font-bold text-bakery outline-none dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
            >
              {flavorOptionsList.map((flv) => (
                <option key={flv} value={flv}>
                  {flv}
                </option>
              ))}
            </select>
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
              <option value={4.7}>⭐ 4.7+</option>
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

      {/* Eggless Cake Collection Grid: Desktop 4 / Tablet 2 / Mobile 1 */}
      {filteredCakes.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-bakery/20 bg-white p-12 text-center dark:bg-[#1d1915]">
          <p className="text-lg font-bold text-bakery dark:text-cream">No eggless cakes match your filter criteria!</p>
          <button
            onClick={() => {
              setMaxPrice(1800);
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
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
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
                      <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                        ⭐ {product.badge}
                      </span>
                    )}

                    {/* 100% Eggless & Freshly Baked Badges */}
                    <div className="absolute left-3 bottom-3 flex flex-wrap gap-1">
                      <span className="rounded-full bg-emerald-600/95 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                        🌱 100% Eggless
                      </span>
                      <span className="rounded-full bg-amber-500/95 px-2.5 py-0.5 text-[10px] font-bold text-black backdrop-blur-sm">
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
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        100% Pure Veg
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

                    {/* Weight Options Picker (500g, 1kg, 2kg) */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Select Weight:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {['500g', '1kg', '2kg'].map((wt) => (
                          <button
                            key={wt}
                            onClick={() => handleCardWeightChange(product.id, wt)}
                            className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                              currentWeight === wt
                                ? 'bg-emerald-600 text-white shadow-sm font-extrabold'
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
                        category: 'Eggless Cakes',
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
                        category: 'Eggless Cakes',
                      });
                    }}
                    className="rounded-full bg-emerald-600 py-2.5 text-xs font-bold text-white text-center transition hover:bg-emerald-500 shadow-md"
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
      <div className="space-y-6 rounded-[2.5rem] bg-cream/60 p-6 shadow-soft dark:bg-[#2b1f1a]/80 sm:p-10 border border-emerald-400/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-cocoa dark:text-amber-300">
            Pure Veg Feedback
          </span>
          <h3 className="text-3xl font-bold text-bakery dark:text-cream font-serif">Customer Reviews</h3>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {customerReviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-emerald-300/30 bg-white p-6 shadow-sm dark:bg-[#1d1915] dark:border-white/10 space-y-3"
            >
              <div className="flex items-center gap-3">
                <img src={rev.image} alt={rev.name} className="h-12 w-12 rounded-full object-cover shadow-sm ring-2 ring-emerald-400/40" />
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
              Explore Related Delights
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
      <div className="rounded-[2.5rem] bg-[#0d1c12] p-8 text-cream shadow-2xl space-y-8 border border-emerald-400/20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <FaLeaf className="text-emerald-400" /> Akash Sweets Eggless Bakery
            </h4>
            <p className="text-xs text-cream/70 leading-5">
              Dedicated 100% pure vegetarian kitchen crafting super moist eggless cakes, pastries, and artisanal desserts.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-emerald-500 hover:text-white transition">
                <FaInstagram />
              </a>
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-emerald-500 hover:text-white transition">
                <FaFacebook />
              </a>
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-emerald-500 hover:text-white transition">
                <FaPinterest />
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Store Location</h4>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaMapMarkerAlt className="text-emerald-400" /> 124 Veg Bakery Lane, Sweet Avenue, City Center
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaPhoneAlt className="text-emerald-400" /> +91 98765 77777
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaEnvelope className="text-emerald-400" /> eggless@akashsweets.com
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Business Hours</h4>
            <p className="text-xs text-cream/70">Monday - Sunday: 8:00 AM – 11:00 PM</p>
            <p className="text-xs text-emerald-400 font-semibold">100% Eggless Express Delivery Live</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter Subscription</h4>
            <p className="text-xs text-cream/70">Subscribe for exclusive pure veg cake discount codes & seasonal specials.</p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="w-full rounded-full bg-white/10 px-4 py-2 text-xs text-cream outline-none border border-white/20"
              />
              <button
                onClick={() => showToast('Subscribed to Eggless Offers Newsletter! 🌱')}
                className="rounded-full bg-emerald-600 p-2.5 text-white hover:bg-white hover:text-emerald-700 transition"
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
          <div className="relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-2xl dark:bg-[#1f1a16] border border-emerald-300/30 md:p-8">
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
                    <span className="rounded-full bg-emerald-600/20 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      🌱 100% Pure Vegetarian
                    </span>
                    <span className="rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-300">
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
                        category: 'Eggless Cakes',
                      });
                      showToast(`Added ${quickViewProduct.name} to Cart! 🛒`);
                      setQuickViewProduct(null);
                    }}
                    className="w-full rounded-full bg-emerald-600 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-500 shadow-lg"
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

export default EgglessCakesPage;
