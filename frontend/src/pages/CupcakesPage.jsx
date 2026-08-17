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
  FaEdit,
  FaCalendarAlt,
  FaClock,
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { executeBuyNow } from '../utils/buyNowHelper';
import { GiCupcake } from 'react-icons/gi';
import PaymentMethodSelector from '../components/PaymentMethodSelector';

export const cupcakesData = [
  {
    id: 'cup-1',
    name: '🍫 Chocolate Cupcake',
    shortName: 'Chocolate Cupcake',
    price: 99,
    originalPrice: 119,
    rating: 4.9,
    reviewsCount: 380,
    popular: true,
    latest: false,
    badge: 'Bestseller',
    freshlyBaked: true,
    description: 'Moist dark chocolate sponge topped with silky Belgian chocolate swirl frosting and chocolate sprinkles.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6afa?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cup-2',
    name: '🍦 Vanilla Cupcake',
    shortName: 'Vanilla Cupcake',
    price: 89,
    originalPrice: 99,
    rating: 4.8,
    reviewsCount: 260,
    popular: false,
    latest: false,
    badge: null,
    freshlyBaked: true,
    description: 'Fluffy Madagascar vanilla sponge crowned with classic sweet buttercream frosting and pastel pearls.',
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cup-3',
    name: '❤️ Red Velvet Cupcake',
    shortName: 'Red Velvet Cupcake',
    price: 119,
    originalPrice: 139,
    rating: 5.0,
    reviewsCount: 420,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    description: 'Vibrant crimson cocoa sponge layered with signature rich whipped cream cheese frosting and cake crumbs.',
    image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cup-4',
    name: '🍓 Strawberry Cupcake',
    shortName: 'Strawberry Cupcake',
    price: 109,
    originalPrice: 129,
    rating: 4.9,
    reviewsCount: 290,
    popular: false,
    latest: true,
    badge: null,
    freshlyBaked: true,
    description: 'Fresh farm-picked strawberry infused sponge with blush pink strawberry buttercream and berry drizzle.',
    image: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cup-5',
    name: '🍪 Oreo Cupcake',
    shortName: 'Oreo Cupcake',
    price: 129,
    originalPrice: 149,
    rating: 5.0,
    reviewsCount: 490,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    description: 'Dark cocoa sponge filled with cookies & cream frosting and topped with a mini whole Oreo cookie.',
    image: 'https://images.unsplash.com/photo-1599785209707-a456fc1337cc?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cup-6',
    name: '🌈 Rainbow Cupcake',
    shortName: 'Rainbow Cupcake',
    price: 139,
    originalPrice: 159,
    rating: 4.9,
    reviewsCount: 310,
    popular: true,
    latest: true,
    badge: null,
    freshlyBaked: true,
    description: 'Festive rainbow multi-color vanilla sponge topped with fluffy white marshmallow frosting and rainbow confetti.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cup-7',
    name: '🍋 Lemon Cupcake',
    shortName: 'Lemon Cupcake',
    price: 99,
    originalPrice: 119,
    rating: 4.7,
    reviewsCount: 210,
    popular: false,
    latest: false,
    badge: null,
    freshlyBaked: true,
    description: 'Zesty citrus lemon sponge with tangy lemon curd center and light whipped meringue frosting.',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cup-8',
    name: '🧁 Premium Designer Cupcake Box (6 Pieces)',
    shortName: 'Premium Designer Cupcake Box (6 Pcs)',
    price: 599,
    originalPrice: 699,
    rating: 5.0,
    reviewsCount: 540,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    description: 'An assortment box of 6 handcrafted gourmet cupcakes featuring Red Velvet, Choc Truffle, Oreo, Strawberry, Vanilla & Salted Caramel.',
    image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=900&q=80',
  },
];

const customerReviews = [
  {
    id: 1,
    name: 'Kavya & Ishan Sharma',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/35.jpg',
    text: 'The Premium Designer Cupcake Box of 6 was the hit of our office party! Super soft, beautiful frosting, and every single flavor was delicious.',
  },
  {
    id: 2,
    name: 'Tanya Roy',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/64.jpg',
    text: 'Red Velvet Cupcake with cream cheese frosting is my absolute addiction! Perfectly moist and delivered fresh every time.',
  },
  {
    id: 3,
    name: 'Aditya Verma',
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/men/54.jpg',
    text: 'Buy 5 Get 1 FREE combo offer is incredible value. Chocolate and Oreo cupcakes are 10/10.',
  },
];

const relatedProducts = [
  {
    title: 'Chocolate Cakes',
    subtitle: 'Rich Belgian cocoa & fudge truffle cakes.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    link: '/chocolate-cakes',
    badge: 'Indulgent',
  },
  {
    title: 'French Pastries',
    subtitle: 'Croissants, éclairs, tarts & authentic macarons.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    link: '/categories/french-pastries',
    badge: 'Authentic',
  },
  {
    title: 'Birthday Cakes',
    subtitle: 'Handcrafted celebratory cakes for special moments.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
    link: '/birthday-cakes',
    badge: 'Popular',
  },
  {
    title: 'Gourmet Pizzas',
    subtitle: 'Stone-baked artisan pizzas fresh from bakery oven.',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80',
    link: '/gourmet-pizzas',
    badge: 'Hot & Fresh',
  },
];

const boxOptions = ['Single (1 Pc)', 'Box of 6', 'Box of 12'];

const calculatePrice = (basePrice, boxSize) => {
  if (boxSize === 'Single (1 Pc)') return Math.round(basePrice * 0.25) || 49;
  if (boxSize === 'Box of 12') return Math.round(basePrice * 1.85);
  return basePrice; // default 'Box of 6'
};

const CupcakesPage = () => {
  const navigate = useNavigate();
  const { addToCart, isAuthenticated, user } = useAuth();
  const [selectedMinRating, setSelectedMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(650);
  const [sortBy, setSortBy] = useState('popularity');

  const [quantities, setQuantities] = useState({});
  const [cardBoxSizes, setCardBoxSizes] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Buy Now Express Modal & Delivery Address State
  const [buyNowModalProduct, setBuyNowModalProduct] = useState(null);
  const [addressModalOpen, setAddressModalOpen] = useState(false);

  const todayStr = new Date().toISOString().split('T')[0];

  const [deliveryAddress, setDeliveryAddress] = useState(() => {
    try {
      const stored = sessionStorage.getItem('deliveryAddress');
      return stored
        ? JSON.parse(stored)
        : {
            name: user?.name || '',
            phone: user?.phone || '',
            street: '',
            city: 'Chennai',
            pincode: '',
            deliveryDate: todayStr,
            deliveryTime: '4:00 PM - 7:00 PM',
            notes: '',
          };
    } catch {
      return {
        name: user?.name || '',
        phone: user?.phone || '',
        street: '',
        city: 'Chennai',
        pincode: '',
        deliveryDate: todayStr,
        deliveryTime: '4:00 PM - 7:00 PM',
        notes: '',
      };
    }
  });

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [transactionRef, setTransactionRef] = useState('');
  const [isVerified, setIsVerified] = useState(false);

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

  const handleBoxSizeChange = (productId, size) => {
    setCardBoxSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const saveDeliveryAddressHandler = (e) => {
    e?.preventDefault();
    if (!deliveryAddress.street || !deliveryAddress.name || !deliveryAddress.phone) {
      showToast('Please fill Name, Phone, and Address! ⚠️');
      return;
    }
    sessionStorage.setItem('deliveryAddress', JSON.stringify(deliveryAddress));
    setAddressModalOpen(false);
    showToast('Delivery Address Saved! 📍');
  };

  const handleOpenBuyNowModal = (product) => {
    const currentBox = cardBoxSizes[product.id] || 'Box of 6';
    const currentQty = quantities[product.id] || 1;
    const price = calculatePrice(product.price, currentBox);

    setBuyNowModalProduct({
      ...product,
      selectedBox: currentBox,
      selectedQty: currentQty,
      calculatedPrice: price,
    });
  };

  const handleConfirmBuyNow = () => {
    if (!buyNowModalProduct) return;

    if (!deliveryAddress.street || !deliveryAddress.name || !deliveryAddress.phone) {
      showToast('Please enter recipient Name, Phone, and Delivery Address! ⚠️');
      return;
    }

    // Save updated address to sessionStorage
    sessionStorage.setItem('deliveryAddress', JSON.stringify(deliveryAddress));

    const finalBox = buyNowModalProduct.selectedBox;
    const finalQty = buyNowModalProduct.selectedQty;
    const finalPrice = buyNowModalProduct.calculatedPrice;

    // Add to cart for consistency
    addToCart(
      {
        _id: buyNowModalProduct.id || buyNowModalProduct._id,
        name: buyNowModalProduct.name,
        price: finalPrice,
        image: buyNowModalProduct.image,
        size: finalBox,
        category: 'Cupcakes',
      },
      finalQty
    );

    // Execute Buy Now direct redirect
    executeBuyNow(buyNowModalProduct, navigate, isAuthenticated, {
      size: finalBox,
      quantity: finalQty,
      price: finalPrice,
      category: 'Cupcakes',
      address: deliveryAddress,
    });

    setBuyNowModalProduct(null);
    showToast('Redirecting to Checkout with Delivery Address... 🚀');
  };

  const filteredCupcakes = cupcakesData
    .filter((cup) => {
      const matchesPrice = cup.price <= maxPrice;
      const matchesRating = selectedMinRating === 0 || cup.rating >= selectedMinRating;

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
    <div className="space-y-12 py-2">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-pink-600 px-6 py-3.5 text-sm font-bold text-cream shadow-2xl backdrop-blur-md animate-bounce">
          <FaCheck className="text-emerald-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 📍 Express Delivery Address Bar */}
      <div className="rounded-2xl border border-pink-300/40 bg-gradient-to-r from-pink-500/10 via-amber-500/10 to-pink-500/10 p-4 shadow-md backdrop-blur-md dark:border-pink-500/20">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pink-600 text-white shadow-md">
              <FaMapMarkerAlt className="text-sm" />
            </span>
            <div>
              <p className="font-bold text-bakery dark:text-cream text-sm flex items-center gap-2">
                <span>Deliver Cupcakes To:</span>
                <span className="text-pink-600 dark:text-pink-400 font-extrabold underline decoration-pink-400/40">
                  {deliveryAddress.street
                    ? `${deliveryAddress.street}, ${deliveryAddress.city} ${deliveryAddress.pincode ? `(${deliveryAddress.pincode})` : ''}`
                    : 'Set Your Delivery Address for Instant Express Delivery 🚀'}
                </span>
              </p>
              <p className="text-[11px] text-bakery/70 dark:text-slate-400">
                Fresh daily oven-baked cupcakes delivered warm & fresh within 2-3 hours to your door.
              </p>
            </div>
          </div>
          <button
            onClick={() => setAddressModalOpen(true)}
            className="whitespace-nowrap rounded-full bg-pink-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-pink-500 transition hover:scale-105 flex items-center gap-1.5"
          >
            <FaEdit className="text-[10px]" />
            {deliveryAddress.street ? 'Edit Address' : 'Add Delivery Address'}
          </button>
        </div>
      </div>

      {/* 🧁 Hero Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-black text-white shadow-2xl min-h-[440px] flex items-center justify-center border border-pink-400/20">
        <img
          src="https://images.unsplash.com/photo-1551024709-8f23befc6afa?auto=format&fit=crop&w=1600&q=80"
          alt="Cupcakes Hero Banner"
          className="absolute inset-0 h-full w-full object-cover opacity-55 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/40" />

        <div className="relative z-10 p-8 sm:p-14 max-w-3xl text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-400/40 bg-pink-500/20 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-pink-200 backdrop-blur-md">
            <GiCupcake className="text-pink-300 text-base" /> Fresh Daily Bakery Cupcakes
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-white font-serif drop-shadow-lg">
            🧁 Fresh Cupcakes
          </h1>
          <p className="text-base sm:text-lg leading-8 text-cream/90 font-light max-w-2xl mx-auto">
            Freshly baked gourmet cupcakes with rich cream frosting, perfect for celebrations, gifts & sweet cravings.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row pt-2">
            <a
              href="#cupcake-collection-grid"
              className="inline-flex items-center gap-2 rounded-full bg-pink-600 px-8 py-3.5 text-sm font-bold text-white shadow-xl transition-all duration-300 hover:bg-pink-500 hover:scale-105"
            >
              Order Now <FaShoppingBag />
            </a>
            <a
              href="#cupcake-collection-grid"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105"
            >
              Explore Collection
            </a>
          </div>
        </div>
      </div>

      {/* 🧁 Cupcake Special Offer Banner */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#4d132b] via-[#751b43] to-[#260515] p-6 text-white shadow-[0_24px_80px_rgba(117,27,67,0.4)] sm:p-8 lg:p-10 border border-pink-400/30">
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-lg animate-pulse">
                <FaGift className="text-pink-900" /> 🧁 Cupcake Combo Offer
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-pink-100 font-serif">
                Buy <span className="text-amber-300">5 Cupcakes</span> & Get <span className="text-amber-300">1 FREE!</span>
              </h3>
              <ul className="space-y-2 text-sm text-cream/90 font-light">
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🎁 Flat <strong>15% OFF</strong> on all Cupcake Gift Boxes (Use code <span className="font-mono font-bold text-amber-300">CUPCAKE15</span>).
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🧁 Mix & Match your favorite cupcake flavors.
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                showToast('Applied Buy 5 Get 1 FREE Cupcake Deal! 🧁');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-8 py-3.5 text-xs font-bold text-black shadow-xl transition-all duration-300 hover:bg-white hover:scale-105"
            >
              Order Now & Claim Offer
            </button>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl min-h-[270px]">
            <img
              src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=1200&q=80"
              alt="Cupcake Combo Offer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/60 backdrop-blur-md p-3 text-center border border-pink-400/30">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                🧁 Buy 5 Get 1 FREE Automatically Applied
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div id="cupcake-collection-grid" className="rounded-[2rem] border border-pink-400/20 bg-white p-6 shadow-soft dark:bg-[#1d1915] dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Filter by Price */}
          <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
            <FaFilter className="text-cocoa" /> Max Price:
            <input
              type="range"
              min="80"
              max="650"
              step="20"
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

      {/* Cupcake Collection Grid: Desktop 4 / Tablet 2 / Mobile 1 */}
      {filteredCupcakes.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-bakery/20 bg-white p-12 text-center dark:bg-[#1d1915]">
          <p className="text-lg font-bold text-bakery dark:text-cream">No cupcakes match your filter criteria!</p>
          <button
            onClick={() => {
              setMaxPrice(650);
              setSelectedMinRating(0);
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-bakery px-6 py-2 text-xs font-bold text-cream"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCupcakes.map((product) => {
            const currentQty = quantities[product.id] || 1;
            const currentBox = cardBoxSizes[product.id] || 'Box of 6';
            const calculatedUnitPrice = calculatePrice(product.price, currentBox);
            const isWishlisted = wishlist.includes(product.id);

            return (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-pink-300/30 bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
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

                    {/* Bestseller Badge */}
                    {product.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-pink-600 to-pink-700 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                        ⭐ {product.badge}
                      </span>
                    )}

                    {/* Freshly Baked Badge */}
                    <div className="absolute left-3 bottom-3 flex flex-wrap gap-1">
                      <span className="rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                        🧁 Freshly Baked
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
                      <span className="text-[10px] font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                        Oven Fresh
                      </span>
                    </div>

                    <p className="text-xs leading-5 text-bakery/75 dark:text-slate-300 line-clamp-2">
                      {product.description}
                    </p>

                    {/* Box Size Selector */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Select Box Size:
                      </span>
                      <div className="grid grid-cols-3 gap-1">
                        {boxOptions.map((sz) => {
                          const isSelected = currentBox === sz;
                          return (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => handleBoxSizeChange(product.id, sz)}
                              className={`rounded-lg py-1 px-1.5 text-[10px] font-bold transition border ${
                                isSelected
                                  ? 'bg-pink-600 text-white border-pink-600 shadow-sm'
                                  : 'bg-cream/40 text-bakery border-bakery/15 hover:bg-pink-50 dark:bg-[#251f1a] dark:text-cream dark:border-white/15'
                              }`}
                            >
                              {sz}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Price Display */}
                    <div className="flex items-baseline justify-between pt-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-extrabold text-cocoa dark:text-amber-300">
                          ₹{calculatedUnitPrice}
                        </span>
                        {product.originalPrice && currentBox === 'Box of 6' && (
                          <span className="text-xs text-bakery/50 line-through dark:text-slate-400">
                            ₹{product.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center justify-between pt-1">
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
                      addToCart(
                        {
                          _id: product.id || product._id,
                          name: product.name,
                          price: calculatedUnitPrice,
                          image: product.image,
                          size: currentBox,
                          category: 'Cupcakes',
                        },
                        currentQty
                      );
                      showToast(`Added ${currentQty} x ${product.shortName} (${currentBox}) to Cart! 🛒`);
                    }}
                    className="rounded-full border border-bakery/20 bg-white py-2.5 text-xs font-bold text-bakery transition hover:bg-cream dark:bg-[#251f1a] dark:text-cream dark:hover:bg-cream/20 flex items-center justify-center gap-1"
                  >
                    <FaShoppingBag className="text-[10px]" /> Cart
                  </button>
                  <button
                    onClick={() => handleOpenBuyNowModal(product)}
                    className="rounded-full bg-pink-600 py-2.5 text-xs font-bold text-white text-center transition hover:bg-pink-500 shadow-md flex items-center justify-center gap-1"
                  >
                    <FaBolt className="text-[10px]" /> Buy Now
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Customer Reviews Section */}
      <div className="space-y-6 rounded-[2.5rem] bg-cream/60 p-6 shadow-soft dark:bg-[#2b1f1a]/80 sm:p-10 border border-pink-300/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-cocoa dark:text-amber-300">
            Sweet Words From Guests
          </span>
          <h3 className="text-3xl font-bold text-bakery dark:text-cream font-serif">Customer Reviews</h3>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {customerReviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-pink-300/30 bg-white p-6 shadow-sm dark:bg-[#1d1915] dark:border-white/10 space-y-3"
            >
              <div className="flex items-center gap-3">
                <img src={rev.image} alt={rev.name} className="h-12 w-12 rounded-full object-cover shadow-sm ring-2 ring-pink-400/40" />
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
              Discover More Sweets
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
      <div className="rounded-[2.5rem] bg-[#1a0e14] p-8 text-cream shadow-2xl space-y-8 border border-pink-400/20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <GiCupcake className="text-pink-400 text-xl" /> Akash Sweets Cupcake Kitchen
            </h4>
            <p className="text-xs text-cream/70 leading-5">
              Freshly baking hand-piped gourmet cupcakes, party favor gift boxes, and birthday party dessert towers daily.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-pink-500 hover:text-white transition">
                <FaInstagram />
              </a>
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-pink-500 hover:text-white transition">
                <FaFacebook />
              </a>
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-pink-500 hover:text-white transition">
                <FaPinterest />
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Store Location</h4>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaMapMarkerAlt className="text-pink-400" /> 127 Sweet Cupcake Lane, Food Hub, City Center
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaPhoneAlt className="text-pink-400" /> +91 98765 55555
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaEnvelope className="text-pink-400" /> cupcakes@akashsweets.com
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Business Hours</h4>
            <p className="text-xs text-cream/70">Monday - Sunday: 8:00 AM – 11:00 PM</p>
            <p className="text-xs text-pink-400 font-semibold">Same Day Express Cupcake Delivery</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter Subscription</h4>
            <p className="text-xs text-cream/70">Subscribe for secret cupcake combo coupon codes & weekly box specials.</p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="w-full rounded-full bg-white/10 px-4 py-2 text-xs text-cream outline-none border border-white/20"
              />
              <button
                onClick={() => showToast('Subscribed to Cupcake Newsletter! 🧁')}
                className="rounded-full bg-pink-600 p-2.5 text-white hover:bg-white hover:text-pink-700 transition"
              >
                <FaPaperPlane className="text-xs" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 🚀 Express Buy Now & Delivery Address Modal */}
      {buyNowModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md animate-fade-in overflow-y-auto">
          <div className="relative w-full max-w-lg rounded-[2.5rem] bg-white p-6 shadow-2xl dark:bg-[#1f1a16] border border-pink-300/40 my-8">
            <button
              onClick={() => setBuyNowModalProduct(null)}
              className="absolute right-5 top-5 rounded-full bg-black/10 p-2 text-bakery transition hover:bg-black/20 dark:bg-white/10 dark:text-cream"
            >
              <FaTimes />
            </button>

            <div className="space-y-5">
              <div className="flex items-center gap-3 border-b border-pink-200/40 pb-4 dark:border-white/10">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-600 text-white shadow-md">
                  <FaBolt className="text-sm" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-bakery dark:text-cream font-serif">
                    Express Buy Now
                  </h3>
                  <p className="text-xs text-bakery/70 dark:text-slate-300">
                    Confirm your item details and delivery address to place order immediately.
                  </p>
                </div>
              </div>

              {/* Product Preview Card */}
              <div className="flex items-center gap-4 rounded-2xl bg-cream/50 p-3.5 dark:bg-[#28211b] border border-pink-300/20">
                <img
                  src={buyNowModalProduct.image}
                  alt={buyNowModalProduct.name}
                  className="h-16 w-16 rounded-xl object-cover ring-2 ring-pink-400/40"
                />
                <div className="flex-1 space-y-1">
                  <h4 className="text-sm font-bold text-bakery dark:text-cream">
                    {buyNowModalProduct.name}
                  </h4>
                  <div className="flex items-center justify-between text-xs text-bakery/75 dark:text-slate-300">
                    <span>
                      Box Size: <strong>{buyNowModalProduct.selectedBox}</strong>
                    </span>
                    <span>
                      Qty: <strong>{buyNowModalProduct.selectedQty}</strong>
                    </span>
                  </div>
                  <div className="text-sm font-extrabold text-pink-600 dark:text-pink-400">
                    Total Price: ₹{buyNowModalProduct.calculatedPrice * buyNowModalProduct.selectedQty}
                  </div>
                </div>
              </div>

              {/* Delivery Address Form Section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-pink-600 dark:text-pink-400 flex items-center gap-1.5">
                    <FaMapMarkerAlt /> Delivery Address Details (அட்ரஸ்)
                  </h4>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 text-xs">
                  <div>
                    <label className="block text-[11px] font-bold text-bakery dark:text-cream mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={deliveryAddress.name}
                      onChange={(e) =>
                        setDeliveryAddress({ ...deliveryAddress, name: e.target.value })
                      }
                      placeholder="Enter recipient full name"
                      className="w-full rounded-xl border border-bakery/20 bg-cream/30 p-2.5 outline-none focus:border-pink-500 dark:bg-[#2a221b] dark:text-cream dark:border-white/20"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-bakery dark:text-cream mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={deliveryAddress.phone}
                      onChange={(e) =>
                        setDeliveryAddress({ ...deliveryAddress, phone: e.target.value })
                      }
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-bakery/20 bg-cream/30 p-2.5 outline-none focus:border-pink-500 dark:bg-[#2a221b] dark:text-cream dark:border-white/20"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-bakery dark:text-cream mb-1">
                      Door / Flat No, Street Address, Landmark *
                    </label>
                    <input
                      type="text"
                      required
                      value={deliveryAddress.street}
                      onChange={(e) =>
                        setDeliveryAddress({ ...deliveryAddress, street: e.target.value })
                      }
                      placeholder="e.g. Door No 12, Gandhi Road, Near City Bank"
                      className="w-full rounded-xl border border-bakery/20 bg-cream/30 p-2.5 outline-none focus:border-pink-500 dark:bg-[#2a221b] dark:text-cream dark:border-white/20"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-bakery dark:text-cream mb-1">
                      Pincode *
                    </label>
                    <input
                      type="text"
                      required
                      value={deliveryAddress.pincode}
                      onChange={(e) =>
                        setDeliveryAddress({ ...deliveryAddress, pincode: e.target.value })
                      }
                      placeholder="6-digit pincode"
                      className="w-full rounded-xl border border-bakery/20 bg-cream/30 p-2.5 outline-none focus:border-pink-500 dark:bg-[#2a221b] dark:text-cream dark:border-white/20"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-bakery dark:text-cream mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={deliveryAddress.city}
                      onChange={(e) =>
                        setDeliveryAddress({ ...deliveryAddress, city: e.target.value })
                      }
                      placeholder="City (e.g. Chennai)"
                      className="w-full rounded-xl border border-bakery/20 bg-cream/30 p-2.5 outline-none focus:border-pink-500 dark:bg-[#2a221b] dark:text-cream dark:border-white/20"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Selector (COD & UPI Scanner) */}
              <div className="pt-2">
                <PaymentMethodSelector
                  paymentMethod={paymentMethod}
                  setPaymentMethod={setPaymentMethod}
                  amount={buyNowModalProduct.calculatedPrice * buyNowModalProduct.selectedQty}
                  transactionRef={transactionRef}
                  setTransactionRef={setTransactionRef}
                  isVerified={isVerified}
                  setIsVerified={setIsVerified}
                />
              </div>

              {/* Submit & Proceed Button */}
              <button
                onClick={handleConfirmBuyNow}
                className="w-full rounded-full bg-gradient-to-r from-pink-600 to-pink-700 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-xl hover:from-pink-500 hover:to-pink-600 transition hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <FaBolt /> Confirm Address & Place Order Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 📍 Standalone Delivery Address Change Modal */}
      {addressModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-md rounded-[2.5rem] bg-white p-6 shadow-2xl dark:bg-[#1f1a16] border border-pink-300/40">
            <button
              onClick={() => setAddressModalOpen(false)}
              className="absolute right-5 top-5 rounded-full bg-black/10 p-2 text-bakery transition hover:bg-black/20 dark:bg-white/10 dark:text-cream"
            >
              <FaTimes />
            </button>

            <form onSubmit={saveDeliveryAddressHandler} className="space-y-4">
              <div className="flex items-center gap-3 border-b border-pink-200/40 pb-3 dark:border-white/10">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pink-600 text-white shadow-md">
                  <FaMapMarkerAlt className="text-sm" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-bakery dark:text-cream font-serif">
                    Set Delivery Address
                  </h3>
                  <p className="text-xs text-bakery/70 dark:text-slate-300">
                    Your address will be saved for express 1-click checkout.
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[11px] font-bold text-bakery dark:text-cream mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={deliveryAddress.name}
                    onChange={(e) => setDeliveryAddress({ ...deliveryAddress, name: e.target.value })}
                    placeholder="Recipient Name"
                    className="w-full rounded-xl border border-bakery/20 bg-cream/30 p-2.5 outline-none focus:border-pink-500 dark:bg-[#2a221b] dark:text-cream dark:border-white/20"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-bakery dark:text-cream mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={deliveryAddress.phone}
                    onChange={(e) => setDeliveryAddress({ ...deliveryAddress, phone: e.target.value })}
                    placeholder="10-digit Phone Number"
                    className="w-full rounded-xl border border-bakery/20 bg-cream/30 p-2.5 outline-none focus:border-pink-500 dark:bg-[#2a221b] dark:text-cream dark:border-white/20"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-bakery dark:text-cream mb-1">
                    Door No., Street Address & Landmark *
                  </label>
                  <input
                    type="text"
                    required
                    value={deliveryAddress.street}
                    onChange={(e) => setDeliveryAddress({ ...deliveryAddress, street: e.target.value })}
                    placeholder="Full Door No., Street, Area, Landmark"
                    className="w-full rounded-xl border border-bakery/20 bg-cream/30 p-2.5 outline-none focus:border-pink-500 dark:bg-[#2a221b] dark:text-cream dark:border-white/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-bold text-bakery dark:text-cream mb-1">
                      Pincode *
                    </label>
                    <input
                      type="text"
                      required
                      value={deliveryAddress.pincode}
                      onChange={(e) => setDeliveryAddress({ ...deliveryAddress, pincode: e.target.value })}
                      placeholder="Pincode"
                      className="w-full rounded-xl border border-bakery/20 bg-cream/30 p-2.5 outline-none focus:border-pink-500 dark:bg-[#2a221b] dark:text-cream dark:border-white/20"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-bakery dark:text-cream mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={deliveryAddress.city}
                      onChange={(e) => setDeliveryAddress({ ...deliveryAddress, city: e.target.value })}
                      placeholder="City"
                      className="w-full rounded-xl border border-bakery/20 bg-cream/30 p-2.5 outline-none focus:border-pink-500 dark:bg-[#2a221b] dark:text-cream dark:border-white/20"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-pink-600 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:bg-pink-500 transition"
              >
                Save Delivery Address
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-2xl dark:bg-[#1f1a16] border border-pink-300/30 md:p-8">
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
                    <span className="rounded-full bg-pink-500/20 px-3 py-1 text-[11px] font-bold text-pink-700 dark:text-pink-300">
                      🧁 Hand-Piped Buttercream
                    </span>
                    <span className="rounded-full bg-emerald-600/10 px-3 py-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      ✨ Freshly Baked Guarantee
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-cocoa dark:text-amber-300">
                      ₹{calculatePrice(quickViewProduct.price, cardBoxSizes[quickViewProduct.id] || 'Box of 6')}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        const currentBox = cardBoxSizes[quickViewProduct.id] || 'Box of 6';
                        const currentQty = quantities[quickViewProduct.id] || 1;
                        const price = calculatePrice(quickViewProduct.price, currentBox);
                        addToCart(
                          {
                            _id: quickViewProduct.id || quickViewProduct._id,
                            name: quickViewProduct.name,
                            price,
                            image: quickViewProduct.image,
                            size: currentBox,
                            category: 'Cupcakes',
                          },
                          currentQty
                        );
                        showToast(`Added ${quickViewProduct.name} to Cart! 🛒`);
                        setQuickViewProduct(null);
                      }}
                      className="w-full rounded-full border border-bakery/20 bg-white py-3 text-xs font-bold uppercase tracking-wider text-bakery transition hover:bg-cream dark:bg-[#251f1a] dark:text-cream"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={() => {
                        const prod = quickViewProduct;
                        setQuickViewProduct(null);
                        handleOpenBuyNowModal(prod);
                      }}
                      className="w-full rounded-full bg-pink-600 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-pink-500 shadow-lg flex items-center justify-center gap-1"
                    >
                      <FaBolt className="text-[10px]" /> Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CupcakesPage;
