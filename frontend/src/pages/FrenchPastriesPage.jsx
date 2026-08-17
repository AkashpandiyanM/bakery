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
  FaCoffee,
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

export const frenchPastriesData = [
  {
    id: 'french-1',
    name: '🥐 Butter Croissant',
    shortName: 'Butter Croissant',
    price: 149,
    originalPrice: 179,
    rating: 4.9,
    reviewsCount: 310,
    popular: true,
    latest: false,
    badge: 'Authentic French',
    freshlyBaked: true,
    description: 'Golden, flaky, multi-layered French croissant baked with 100% Normandy cultured butter.',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'french-2',
    name: '🍫 Chocolate Croissant (Pain au Chocolat)',
    shortName: 'Chocolate Croissant',
    price: 179,
    originalPrice: 199,
    rating: 5.0,
    reviewsCount: 420,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    description: 'Traditional Pain au Chocolat stuffed with double batons of dark French couverture chocolate.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'french-3',
    name: '🍮 Vanilla Éclair',
    shortName: 'Vanilla Éclair',
    price: 199,
    originalPrice: 229,
    rating: 4.9,
    reviewsCount: 270,
    popular: false,
    latest: false,
    badge: null,
    freshlyBaked: true,
    description: 'Crisp choux pastry shell filled with silky Madagascar vanilla pastry cream and topped with shiny white choc fondant glaze.',
    image: 'https://images.unsplash.com/photo-1512058564366-c9e7ba1862e7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'french-4',
    name: '🍓 Strawberry Macaron Box (6 Pcs)',
    shortName: 'Strawberry Macaron Box',
    price: 399,
    originalPrice: 449,
    rating: 5.0,
    reviewsCount: 380,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    description: 'Delicate almond flour macaron shells sandwiched with fresh organic strawberry ganache and white chocolate cream.',
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'french-5',
    name: '🍎 Apple Danish',
    shortName: 'Apple Danish',
    price: 189,
    originalPrice: 209,
    rating: 4.8,
    reviewsCount: 190,
    popular: false,
    latest: true,
    badge: null,
    freshlyBaked: true,
    description: 'Buttery puff pastry topped with cinnamon spiced caramelized apples, vanilla pastry cream, and toasted almond slices.',
    image: 'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'french-6',
    name: '🥧 Mille-Feuille (Napoleon)',
    shortName: 'Mille-Feuille',
    price: 249,
    originalPrice: 289,
    rating: 4.9,
    reviewsCount: 330,
    popular: true,
    latest: true,
    badge: 'Artisan Pick',
    freshlyBaked: true,
    description: 'Classic French 1,000 layer puff pastry slices layered with light vanilla diplomat cream and feathered fondant icing.',
    image: 'https://images.unsplash.com/photo-1544511916-0148ccdeb877?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'french-7',
    name: '🧈 Almond Croissant',
    shortName: 'Almond Croissant',
    price: 199,
    originalPrice: 229,
    rating: 4.8,
    reviewsCount: 240,
    popular: false,
    latest: false,
    badge: null,
    freshlyBaked: true,
    description: 'Twice-baked butter croissant filled with rich almond frangipane cream and topped with sliced roasted almonds and powdered sugar.',
    image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'french-8',
    name: '🎁 Premium French Pastry Box',
    shortName: 'Premium French Pastry Box',
    price: 799,
    originalPrice: 899,
    rating: 5.0,
    reviewsCount: 490,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    description: 'Gourmet French tasting box featuring 1 Butter Croissant, 1 Pain au Chocolat, 1 Éclair, 1 Mille-Feuille & 3 Macarons.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
  },
];

const customerReviews = [
  {
    id: 1,
    name: 'Claire & Julien Dubois',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/42.jpg',
    text: 'As someone who lived in Paris, Akash Sweets Butter Croissants and Pain au Chocolat are as authentic as it gets in town! Incredibly flaky and buttery.',
  },
  {
    id: 2,
    name: 'Rohan Varma',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/36.jpg',
    text: 'The Premium French Pastry Box is my go-to gift for Sunday brunch invitations. Mille-Feuille and Macarons were absolute perfection.',
  },
  {
    id: 3,
    name: 'Shruti Nair',
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/women/66.jpg',
    text: 'Loved the Almond Croissant paired with complimentary hot coffee. Flaky, warm frangipane filling that melts in your mouth!',
  },
];

const relatedProducts = [
  {
    title: 'Cupcakes',
    subtitle: 'Freshly baked cupcakes with hand-piped frosting.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6afa?auto=format&fit=crop&w=800&q=80',
    link: '/cupcakes',
    badge: 'Sweet Bite',
  },
  {
    title: 'Chocolate Cakes',
    subtitle: 'Rich 70% dark Belgian cocoa & fudge truffle cakes.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    link: '/chocolate-cakes',
    badge: 'Indulgent',
  },
  {
    title: 'Gourmet Pizzas',
    subtitle: 'Stone-baked artisan pizzas fresh from bakery oven.',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80',
    link: '/gourmet-pizzas',
    badge: 'Hot & Fresh',
  },
  {
    title: 'Birthday Cakes',
    subtitle: 'Handcrafted celebratory cakes for special moments.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
    link: '/birthday-cakes',
    badge: 'Popular',
  },
];

const FrenchPastriesPage = () => {
  const navigate = useNavigate();
  const { addToCart, isAuthenticated } = useAuth();
  const [selectedMinRating, setSelectedMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(850);
  const [sortBy, setSortBy] = useState('popularity');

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

  const handleQuantityChange = (productId, delta) => {
    setQuantities((prev) => {
      const current = prev[productId] || 1;
      const updated = Math.max(1, current + delta);
      return { ...prev, [productId]: updated };
    });
  };

  const filteredPastries = frenchPastriesData
    .filter((pas) => {
      const matchesPrice = pas.price <= maxPrice;
      const matchesRating = selectedMinRating === 0 || pas.rating >= selectedMinRating;

      return matchesPrice && matchesRating;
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
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-[#3d2919] px-6 py-3.5 text-sm font-bold text-cream shadow-2xl backdrop-blur-md animate-bounce border border-amber-400/30">
          <FaCheck className="text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 🥐 Hero Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-black text-white shadow-2xl min-h-[460px] flex items-center justify-center border border-amber-400/20">
        <img
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1600&q=80"
          alt="French Pastries Hero Banner"
          className="absolute inset-0 h-full w-full object-cover opacity-55 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/40" />

        <div className="relative z-10 p-8 sm:p-14 max-w-3xl text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/20 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-amber-200 backdrop-blur-md">
            <FaCrown className="text-amber-400" /> Authentic French Pâtisserie
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-white font-serif drop-shadow-lg">
            🥐 French Pastries
          </h1>
          <p className="text-base sm:text-lg leading-8 text-cream/90 font-light max-w-2xl mx-auto">
            Enjoy authentic French pastries, freshly baked with premium butter, chocolate, and artisan techniques.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row pt-2">
            <a
              href="#french-collection-grid"
              className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-8 py-3.5 text-sm font-bold text-cream shadow-xl transition-all duration-300 hover:bg-amber-500 hover:scale-105"
            >
              Order Now <FaShoppingBag />
            </a>
            <a
              href="#french-collection-grid"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105"
            >
              Explore Collection
            </a>
          </div>
        </div>
      </div>

      {/* 🥐 French Pastries Special Offer Banner */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#3b2414] via-[#5c3b23] to-[#211309] p-6 text-white shadow-[0_24px_80px_rgba(92,59,35,0.4)] sm:p-8 lg:p-10 border border-amber-400/30">
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-lg animate-pulse">
                <FaGift className="text-amber-900" /> 🥐 French Bakery Special
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-amber-100 font-serif">
                Buy <span className="text-amber-400">3 Pastries</span> & Get <span className="text-amber-400">1 FREE!</span>
              </h3>
              <ul className="space-y-2 text-sm text-cream/90 font-light">
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🥐 Flat <strong>15% OFF</strong> on Premium Pastry Boxes (Use code <span className="font-mono font-bold text-amber-300">FRENCH15</span>).
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> ☕ <strong>Free Artisan Coffee</strong> on all orders above <strong>₹999</strong>.
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                showToast('Applied Buy 3 Get 1 FREE Pastry Deal + Free Coffee! ☕');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-8 py-3.5 text-xs font-bold text-black shadow-xl transition-all duration-300 hover:bg-white hover:scale-105"
            >
              Order Now & Claim Offer
            </button>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl min-h-[270px]">
            <img
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80"
              alt="French Bakery Special Offer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/60 backdrop-blur-md p-3 text-center border border-amber-400/30">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center justify-center gap-2">
                <FaCoffee className="text-amber-400" /> Complimentary Artisan Coffee Included Above ₹999
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div id="french-collection-grid" className="rounded-[2rem] border border-amber-400/20 bg-white p-6 shadow-soft dark:bg-[#1d1915] dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Filter by Price */}
          <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
            <FaFilter className="text-cocoa" /> Max Price:
            <input
              type="range"
              min="140"
              max="850"
              step="30"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="accent-cocoa cursor-pointer w-28"
            />
            <span className="font-mono text-cocoa dark:text-amber-300">≤ ₹{maxPrice}</span>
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

      {/* French Pastries Collection Grid: Desktop 4 / Tablet 2 / Mobile 1 */}
      {filteredPastries.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-bakery/20 bg-white p-12 text-center dark:bg-[#1d1915]">
          <p className="text-lg font-bold text-bakery dark:text-cream">No French pastries match your filter criteria!</p>
          <button
            onClick={() => {
              setMaxPrice(850);
              setSelectedMinRating(0);
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-bakery px-6 py-2 text-xs font-bold text-cream"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {filteredPastries.map((product) => {
            const currentQty = quantities[product.id] || 1;
            const isWishlisted = wishlist.includes(product.id);

            return (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-amber-300/30 bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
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

                    {/* Freshly Baked & Premium Quality Badges */}
                    <div className="absolute left-3 bottom-3 flex flex-wrap gap-1">
                      <span className="rounded-full bg-amber-700/90 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                        👑 Premium Quality
                      </span>
                      <span className="rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                        🥐 Freshly Baked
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
                        Normandy Butter
                      </span>
                    </div>

                    <p className="text-xs leading-5 text-bakery/75 dark:text-slate-300 line-clamp-2">
                      {product.description}
                    </p>

                    {/* Price Display */}
                    <div className="flex items-baseline justify-between pt-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-extrabold text-cocoa dark:text-amber-300">
                          ₹{product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-bakery/50 line-through dark:text-slate-400">
                            ₹{product.originalPrice}
                          </span>
                        )}
                      </div>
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
                      const currentQty = quantities[product.id] || 1;
                      addToCart(
                        {
                          _id: product.id || product._id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
                          category: 'French Pastries',
                        },
                        currentQty
                      );
                      showToast(`Added ${currentQty} x ${product.shortName} to Cart! 🛒`);
                    }}
                    className="rounded-full border border-bakery/20 bg-white py-2.5 text-xs font-bold text-bakery transition hover:bg-cream dark:bg-[#251f1a] dark:text-cream dark:hover:bg-cream/20"
                  >
                    <FaShoppingBag className="inline mr-1 text-[10px]" /> Cart
                  </button>
                  <button
                    onClick={() => {
                      const currentQty = quantities[product.id] || 1;
                      addToCart(
                        {
                          _id: product.id || product._id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
                          category: 'French Pastries',
                        },
                        currentQty
                      );
                      executeBuyNow(product, navigate, isAuthenticated, {
                        quantity: currentQty,
                        category: 'French Pastries',
                      });
                    }}
                    className="rounded-full bg-amber-600 py-2.5 text-xs font-bold text-cream text-center transition hover:bg-amber-500 shadow-md"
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
      <div className="space-y-6 rounded-[2.5rem] bg-cream/60 p-6 shadow-soft dark:bg-[#2b1f1a]/80 sm:p-10 border border-amber-300/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-cocoa dark:text-amber-300">
            Artisan Bakery Words
          </span>
          <h3 className="text-3xl font-bold text-bakery dark:text-cream font-serif">Customer Reviews</h3>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {customerReviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-amber-300/30 bg-white p-6 shadow-sm dark:bg-[#1d1915] dark:border-white/10 space-y-3"
            >
              <div className="flex items-center gap-3">
                <img src={rev.image} alt={rev.name} className="h-12 w-12 rounded-full object-cover shadow-sm ring-2 ring-amber-400/40" />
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
              Discover More Delights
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
      <div className="rounded-[2.5rem] bg-[#1c120c] p-8 text-cream shadow-2xl space-y-8 border border-amber-400/20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <FaCrown className="text-amber-400" /> Akash Sweets French Pâtisserie
            </h4>
            <p className="text-xs text-cream/70 leading-5">
              Handcrafting authentic French butter croissants, Pain au Chocolat, Éclairs, and Macarons using traditional artisan techniques.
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
              <FaMapMarkerAlt className="text-amber-400" /> 128 French Bakery Lane, Pastry District, City Center
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaPhoneAlt className="text-amber-400" /> +91 98765 44444
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaEnvelope className="text-amber-400" /> frenchpastries@akashsweets.com
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Business Hours</h4>
            <p className="text-xs text-cream/70">Monday - Sunday: 7:00 AM – 10:00 PM</p>
            <p className="text-xs text-amber-400 font-semibold">Fresh Morning Oven Bakes Ready by 7:30 AM</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter Subscription</h4>
            <p className="text-xs text-cream/70">Subscribe for secret French bakery coupon codes & brunch specials.</p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="w-full rounded-full bg-white/10 px-4 py-2 text-xs text-cream outline-none border border-white/20"
              />
              <button
                onClick={() => showToast('Subscribed to French Pastry Newsletter! 🥐')}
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
          <div className="relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-2xl dark:bg-[#1f1a16] border border-amber-300/30 md:p-8">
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
                    <span className="rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                      🥐 100% Normandy Cultured Butter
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
                      const currentQty = quantities[quickViewProduct.id] || 1;
                      addToCart(
                        {
                          _id: quickViewProduct.id || quickViewProduct._id,
                          name: quickViewProduct.name,
                          price: quickViewProduct.price,
                          image: quickViewProduct.image,
                          category: 'French Pastries',
                        },
                        currentQty
                      );
                      showToast(`Added ${quickViewProduct.name} to Cart! 🛒`);
                      setQuickViewProduct(null);
                    }}
                    className="w-full rounded-full bg-amber-600 py-3 text-xs font-bold uppercase tracking-wider text-cream transition hover:bg-amber-500 shadow-lg"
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

export default FrenchPastriesPage;
