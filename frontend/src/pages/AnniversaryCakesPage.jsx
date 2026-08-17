import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaSearch, FaStar, FaHeart, FaEye, FaShoppingBag, FaBolt, FaTimes, FaFilter, FaCheck,
  FaPlus, FaMinus, FaGift, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaPaperPlane,
  FaInstagram, FaFacebook, FaPinterest,
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { executeBuyNow } from '../utils/buyNowHelper';

export const anniversaryCakesData = [
  {
    id: 'ann-1',
    name: '❤️ Heart Shape Anniversary Cake',
    shortName: 'Heart Shape Anniversary Cake',
    price: 999,
    originalPrice: 1199,
    rating: 4.9,
    reviewsCount: 285,
    popular: true,
    latest: false,
    badge: 'Bestseller',
    freshlyBaked: true,
    defaultFlavor: 'Red Velvet & Cream Cheese',
    description: 'Classic romantic red heart-shaped cake layered with soft red velvet sponge, velvety cream cheese frosting, and edible rose petals.',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ann-2',
    name: '🌹 Red Velvet Anniversary Cake',
    shortName: 'Red Velvet Anniversary Cake',
    price: 1199,
    originalPrice: 1399,
    rating: 5.0,
    reviewsCount: 340,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    defaultFlavor: 'Red Velvet & Cream Cheese',
    description: 'Crimson cocoa-infused layers frosted with signature whipped cream cheese and decorated with elegant golden pearls.',
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ann-3',
    name: '🍫 Chocolate Romance Cake',
    shortName: 'Chocolate Romance Cake',
    price: 1099,
    originalPrice: 1299,
    rating: 4.8,
    reviewsCount: 195,
    popular: false,
    latest: false,
    badge: null,
    freshlyBaked: true,
    defaultFlavor: 'Belgian Dark Chocolate',
    description: 'Rich dark Belgian chocolate ganache cake adorned with handcrafted chocolate hearts and glossy cocoa mirror glaze.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ann-4',
    name: '🌸 Floral Anniversary Cake',
    shortName: 'Floral Anniversary Cake',
    price: 1499,
    originalPrice: 1699,
    rating: 4.9,
    reviewsCount: 210,
    popular: true,
    latest: true,
    badge: null,
    freshlyBaked: true,
    defaultFlavor: 'Strawberry Cream Truffle',
    description: 'Graceful multi-layered vanilla cake draped in pastel rose pink buttercream and adorned with delicate sugar blossoms.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ann-5',
    name: '💕 Couple Theme Cake',
    shortName: 'Couple Theme Cake',
    price: 1799,
    originalPrice: 1999,
    rating: 5.0,
    reviewsCount: 310,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    defaultFlavor: 'Madagascar Vanilla Bean',
    description: 'Beautiful romantic couple silhouette artwork crafted on smooth white fondant with golden anniversary lettering.',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ann-6',
    name: '✨ Premium Designer Anniversary Cake',
    shortName: 'Premium Designer Anniversary Cake',
    price: 2299,
    originalPrice: 2599,
    rating: 5.0,
    reviewsCount: 260,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    defaultFlavor: 'Chocolate Hazelnut Fudge',
    description: 'Luxury tiered designer cake with 24k edible gold leaf foil, textured marble icing, and personalized couple monogram.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ann-7',
    name: '🎁 Photo Anniversary Cake',
    shortName: 'Photo Anniversary Cake',
    price: 1699,
    originalPrice: 1899,
    rating: 4.9,
    reviewsCount: 230,
    popular: false,
    latest: false,
    badge: null,
    freshlyBaked: true,
    defaultFlavor: 'Strawberry Cream Truffle',
    description: 'Edible high-definition picture frame printed on sugar icing paper, surrounded by piped whipped cream border.',
    image: 'https://images.unsplash.com/photo-1542827637-0d4d61b6c8d4?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ann-8',
    name: '💎 Luxury Anniversary Cake',
    shortName: 'Luxury Anniversary Cake',
    price: 2999,
    originalPrice: 3499,
    rating: 5.0,
    reviewsCount: 380,
    popular: true,
    latest: true,
    badge: 'Bestseller',
    freshlyBaked: true,
    defaultFlavor: 'Red Velvet & Cream Cheese',
    description: 'Opulent multi-tiered anniversary masterpiece layered with champagne berry filling, edible pearls, and golden rose crown.',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80',
  },
];

const flavorOptionsList = [
  'All Flavors',
  'Red Velvet & Cream Cheese',
  'Belgian Dark Chocolate',
  'Madagascar Vanilla Bean',
  'Strawberry Cream Truffle',
  'Chocolate Hazelnut Fudge',
];

const customerReviews = [
  {
    id: 1,
    name: 'Neha & Siddharth Mehra',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/45.jpg',
    text: 'We ordered the Heart Shape Anniversary Cake for our 5th wedding anniversary. It was super fresh, moist, and absolute perfection!',
  },
  {
    id: 2,
    name: 'Meera & Vikram Oberoi',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/52.jpg',
    text: 'The Luxury Anniversary Cake made our 25th Silver Jubilee celebration truly royal. Beautiful gold foil details and delicious red velvet tiers.',
  },
  {
    id: 3,
    name: 'Priyanka & Arjun Das',
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/women/62.jpg',
    text: 'The Photo Anniversary Cake arrived right on time in perfect condition. Printing quality on sugar sheet was crystal clear!',
  },
];

const relatedProducts = [
  {
    title: 'Wedding Cakes',
    subtitle: 'Grand multi-tiered cakes for your royal wedding day.',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80',
    link: '/wedding-cakes',
    badge: 'Luxury',
  },
  {
    title: 'Birthday Cakes',
    subtitle: 'Colorful, delicious cakes for birthday celebrations.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
    link: '/birthday-cakes',
    badge: 'Popular',
  },
  {
    title: 'Chocolate Cakes',
    subtitle: 'Loaded with rich cocoa, truffles & Belgian choc chips.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    link: '/categories/chocolate-cakes',
    badge: 'Indulgent',
  },
  {
    title: 'Cupcakes',
    subtitle: 'Single-serve frosted cupcakes perfect for gifting.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6afa?auto=format&fit=crop&w=800&q=80',
    link: '/categories/cupcakes',
    badge: 'Party Favs',
  },
];

const AnniversaryCakesPage = () => {
  const [selectedFlavorFilter, setSelectedFlavorFilter] = useState('All Flavors');
  const [selectedWeightFilter, setSelectedWeightFilter] = useState('All Weights');
  const [selectedMinRating, setSelectedMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(3500);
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

  const todayDateStr = new Date().toISOString().split('T')[0];
  const [firstPartnerName, setFirstPartnerName] = useState('');
  const [secondPartnerName, setSecondPartnerName] = useState('');
  const [anniversaryDate, setAnniversaryDate] = useState('');
  const [cakeMessage, setCakeMessage] = useState('');
  const [cakeWeight, setCakeWeight] = useState('500g');
  const [cakeFlavor, setCakeFlavor] = useState('Red Velvet & Cream Cheese');
  const [selectedBaseCakeId, setSelectedBaseCakeId] = useState('ann-1');
  const [validationError, setValidationError] = useState('');

  const selectedBaseCake =
    anniversaryCakesData.find((c) => c.id === selectedBaseCakeId) || anniversaryCakesData[0];

  const validatePersonalizationForm = () => {
    if (!firstPartnerName.trim()) {
      setValidationError("👩 Please enter the First Partner's Name!");
      return false;
    }
    if (!secondPartnerName.trim()) {
      setValidationError("👨 Please enter the Second Partner's Name!");
      return false;
    }
    if (!anniversaryDate) {
      setValidationError("❤️ Please select a valid Anniversary Date!");
      return false;
    }
    if (anniversaryDate < todayDateStr) {
      setValidationError("⚠️ Anniversary Date cannot be in the past!");
      return false;
    }
    setValidationError('');
    return true;
  };

  const navigate = useNavigate();
  const { addToCart, isAuthenticated } = useAuth();

  const handlePersonalizedAddToCart = () => {
    if (validatePersonalizationForm()) {
      const price = calculatedPersonalizedPrice;
      const customItem = {
        _id: `ann-custom-${Date.now()}`,
        product: selectedBaseCake.id,
        name: `❤️ ${selectedBaseCake.shortName} (${firstPartnerName} & ${secondPartnerName})`,
        price: price,
        image: selectedBaseCake.image,
        quantity: 1,
        size: cakeWeight,
        flavor: cakeFlavor,
        category: 'Anniversary Cakes',
        customization: `Partners: ${firstPartnerName} & ${secondPartnerName}, Date: ${anniversaryDate}, Message: "${cakeMessage || 'Happy Anniversary!'}"`,
      };
      addToCart(customItem);
      showToast(
        `Added 1x Personalized Anniversary Cake (${cakeWeight}, ${cakeFlavor}) for ${firstPartnerName} & ${secondPartnerName} to Cart! 🛒`
      );
    }
  };

  const handlePersonalizedBuyNow = () => {
    if (validatePersonalizationForm()) {
      const price = calculatedPersonalizedPrice;
      const buyNowOptions = {
        name: `❤️ ${selectedBaseCake.shortName} (${firstPartnerName} & ${secondPartnerName})`,
        size: cakeWeight,
        flavor: cakeFlavor,
        quantity: 1,
        price,
        category: 'Anniversary Cakes',
        customization: `Partners: ${firstPartnerName} & ${secondPartnerName}, Date: ${anniversaryDate}, Message: "${cakeMessage || 'Happy Anniversary!'}"`,
      };
      executeBuyNow(selectedBaseCake, navigate, isAuthenticated, buyNowOptions);
    }
  };

  const handlePersonalizedWishlist = () => {
    toggleWishlist(selectedBaseCake.id, selectedBaseCake.shortName);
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

  const calculatedPersonalizedPrice = calculateAdjustedPrice(
    selectedBaseCake.price,
    cakeWeight
  );

  const filteredCakes = anniversaryCakesData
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
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-rose-700 px-6 py-3.5 text-sm font-bold text-cream shadow-2xl backdrop-blur-md animate-bounce">
          <FaCheck className="text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ❤️ Hero Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-black text-white shadow-2xl min-h-[480px] flex items-center justify-center border border-rose-400/20">
        <img
          src="https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=1600&q=80"
          alt="Anniversary Cakes Hero Banner"
          className="absolute inset-0 h-full w-full object-cover opacity-55 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/40" />

        <div className="relative z-10 p-8 sm:p-14 max-w-3xl text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/40 bg-rose-500/20 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-rose-200 backdrop-blur-md">
            <FaHeart className="text-rose-400 animate-pulse" /> Handcrafted Love & Celebrations
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-white font-serif drop-shadow-lg">
            ❤️ Anniversary Cakes
          </h1>
          <p className="text-base sm:text-lg leading-8 text-cream/90 font-light max-w-2xl mx-auto">
            Celebrate your love with beautifully handcrafted anniversary cakes made for unforgettable moments.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row pt-2">
            <a
              href="#personalize-your-cake"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-rose-700 px-8 py-3.5 text-sm font-bold text-white shadow-xl transition-all duration-300 hover:from-rose-500 hover:to-rose-600 hover:scale-105"
            >
              Personalize Your Cake ❤️
            </a>
            <a
              href="#anniversary-collection-grid"
              className="inline-flex items-center gap-2 rounded-full border border-rose-300/40 bg-white/10 px-8 py-3.5 text-sm font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105"
            >
              Explore Collection
            </a>
          </div>
        </div>
      </div>

      {/* ❤️ Anniversary Special Offer Banner */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#4a0d18] via-[#6d1326] to-[#26050b] p-6 text-white shadow-[0_24px_80px_rgba(109,19,38,0.4)] sm:p-8 lg:p-10 border border-rose-400/30">
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-lg animate-pulse">
                <FaGift className="text-rose-700" /> ❤️ Anniversary Special
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-rose-100 font-serif">
                Flat <span className="text-amber-300">20% OFF</span> on Selected Anniversary Cakes!
              </h3>
              <ul className="space-y-2 text-sm text-cream/90 font-light">
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 💌 <strong>Free Anniversary Greeting Card</strong> included with every order.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🚚 <strong>Free Insulated Delivery</strong> on all orders above <strong>₹1,499</strong>.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🎁 Use promo coupon code <span className="font-mono font-bold text-amber-300">LOVE20</span> at checkout.
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                showToast('Coupon LOVE20 applied! 20% OFF + Free Greeting Card unlocked! 💌');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-8 py-3.5 text-xs font-bold text-black shadow-xl transition-all duration-300 hover:bg-white hover:scale-105"
            >
              Order Now & Claim Offer
            </button>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl min-h-[270px]">
            <img
              src="https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=1200&q=80"
              alt="Anniversary Special Offer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/60 backdrop-blur-md p-3 text-center border border-rose-400/30">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                💌 Free Customized Greeting Card Included
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ❤️ Personalize Your Cake Section */}
      <div
        id="personalize-your-cake"
        className="rounded-[2.5rem] border border-rose-400/30 bg-gradient-to-br from-white via-rose-50/20 to-white p-6 shadow-xl dark:bg-[#1f1915] dark:border-white/10 sm:p-10 space-y-8"
      >
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">
            <FaHeart /> Custom Anniversary Studio
          </span>
          <h2 className="text-3xl font-extrabold text-bakery dark:text-cream font-serif sm:text-4xl">
            ❤️ Personalize Your Cake
          </h2>
          <p className="text-xs sm:text-sm text-bakery/75 dark:text-slate-300">
            Customize every detail of your anniversary cake and watch your live cake preview update instantly!
          </p>
        </div>

        {/* Validation Error Alert */}
        {validationError && (
          <div className="max-w-3xl mx-auto rounded-2xl bg-rose-50 border border-rose-300 p-4 text-xs font-bold text-rose-700 shadow-sm animate-pulse dark:bg-rose-950/60 dark:border-rose-700 dark:text-rose-200 flex items-center gap-2">
            <span>{validationError}</span>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          {/* Customization Form */}
          <div className="space-y-6 rounded-3xl bg-white p-6 shadow-md dark:bg-[#1d1915] border border-bakery/10 dark:border-white/10">
            <h3 className="text-lg font-bold text-bakery dark:text-cream border-b border-bakery/10 pb-3 flex items-center gap-2">
              <span className="text-rose-600">1.</span> Enter Couple Details
            </h3>

            {/* Select Base Cake Design */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                🎂 Select Base Cake Design:
              </label>
              <select
                value={selectedBaseCakeId}
                onChange={(e) => setSelectedBaseCakeId(e.target.value)}
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs font-bold text-bakery outline-none transition focus:border-rose-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
              >
                {anniversaryCakesData.map((cake) => (
                  <option key={cake.id} value={cake.id}>
                    {cake.shortName} (Base ₹{cake.price})
                  </option>
                ))}
              </select>
            </div>

            {/* First Partner Name Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                👩 First Partner Name <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                value={firstPartnerName}
                onChange={(e) => {
                  setFirstPartnerName(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="Enter First Partner's Name"
                required
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs text-bakery outline-none transition focus:border-rose-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15"
              />
            </div>

            {/* Second Partner Name Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                👨 Second Partner Name <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                value={secondPartnerName}
                onChange={(e) => {
                  setSecondPartnerName(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="Enter Second Partner's Name"
                required
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs text-bakery outline-none transition focus:border-rose-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15"
              />
            </div>

            {/* Anniversary Date Picker */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                ❤️ Anniversary Date <span className="text-rose-600">*</span>
              </label>
              <input
                type="date"
                min={todayDateStr}
                value={anniversaryDate}
                onChange={(e) => {
                  setAnniversaryDate(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="Select Anniversary Date"
                required
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs font-semibold text-bakery outline-none transition focus:border-rose-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
              />
            </div>

            {/* Cake Message Textarea */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                  💌 Cake Message:
                </label>
                <span className="text-[10px] text-bakery/60 dark:text-slate-400 font-mono">
                  {cakeMessage.length}/60 chars
                </span>
              </div>
              <textarea
                value={cakeMessage}
                onChange={(e) => setCakeMessage(e.target.value.slice(0, 60))}
                placeholder="Example: Happy Anniversary Arjun ❤️ Priya"
                rows={2}
                maxLength={60}
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs text-bakery outline-none transition focus:border-rose-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 resize-none"
              />
            </div>

            {/* Cake Weight Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                🎂 Select Weight:
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['500g', '1kg', '2kg', '3kg'].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setCakeWeight(w)}
                    className={`rounded-2xl py-2.5 text-xs font-bold transition shadow-sm ${
                      cakeWeight === w
                        ? 'bg-rose-600 text-white ring-2 ring-rose-400 font-extrabold'
                        : 'bg-cream/60 text-bakery hover:bg-cream dark:bg-[#251f1a] dark:text-cream'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            {/* Flavor Selection Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                🍫 Select Flavor:
              </label>
              <select
                value={cakeFlavor}
                onChange={(e) => setCakeFlavor(e.target.value)}
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs font-bold text-bakery outline-none transition focus:border-rose-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
              >
                {flavorOptionsList.slice(1).map((flv) => (
                  <option key={flv} value={flv}>
                    {flv}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Real-Time Live Cake Preview Card */}
          <div className="sticky top-24 space-y-4 rounded-3xl bg-white p-6 shadow-2xl dark:bg-[#1d1915] border border-rose-400/40">
            <div className="flex items-center justify-between border-b border-bakery/10 pb-3">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                👁️ Live Cake Preview
              </span>
              <span className="rounded-full bg-rose-100 px-3 py-1 text-[10px] font-bold text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">
                Instant Updates
              </span>
            </div>

            {/* Preview Image with Custom Overlay */}
            <div className="relative h-64 overflow-hidden rounded-2xl shadow-inner">
              <img
                src={selectedBaseCake.image}
                alt={selectedBaseCake.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

              {/* Partners Badge */}
              <span className="absolute top-3 left-3 rounded-full bg-rose-600 px-3 py-1 text-[11px] font-bold text-white shadow-md">
                ❤️ {firstPartnerName || 'Arjun'} & {secondPartnerName || 'Priya'}
              </span>

              {/* Weight Badge */}
              <span className="absolute top-3 right-3 rounded-full bg-black/75 px-3 py-1 text-[11px] font-bold text-amber-300 border border-white/20">
                🎂 {cakeWeight}
              </span>

              {/* Message Banner on Preview Image */}
              <div className="absolute bottom-3 left-3 right-3 text-center rounded-xl bg-black/75 backdrop-blur-md p-2.5 border border-rose-400/40 space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-300 block">
                  Written on Icing:
                </span>
                <p className="text-xs font-bold text-white italic truncate">
                  "{cakeMessage || `Happy Anniversary ${firstPartnerName || 'Arjun'} ❤️ ${secondPartnerName || 'Priya'}`}"
                </p>
              </div>
            </div>

            {/* Customization Details Summary List */}
            <div className="space-y-2 rounded-2xl bg-cream/40 p-4 text-xs dark:bg-[#251f1a]">
              <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                <span className="text-bakery/70 dark:text-slate-400">Partner Names:</span>
                <span className="font-bold text-bakery dark:text-cream">
                  {firstPartnerName && secondPartnerName ? (
                    `${firstPartnerName} & ${secondPartnerName}`
                  ) : (
                    <span className="text-rose-400 italic">Required</span>
                  )}
                </span>
              </div>

              <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                <span className="text-bakery/70 dark:text-slate-400">Anniversary Date:</span>
                <span className="font-bold text-bakery dark:text-cream">
                  {anniversaryDate || <span className="text-rose-400 italic">Required</span>}
                </span>
              </div>

              <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                <span className="text-bakery/70 dark:text-slate-400">Selected Flavor:</span>
                <span className="font-bold text-rose-600 dark:text-rose-400">{cakeFlavor}</span>
              </div>

              <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                <span className="text-bakery/70 dark:text-slate-400">Selected Weight:</span>
                <span className="font-bold text-bakery dark:text-cream">{cakeWeight}</span>
              </div>

              <div className="flex justify-between items-center pt-1">
                <span className="text-sm font-bold text-bakery dark:text-cream">Total Price:</span>
                <span className="text-2xl font-extrabold text-cocoa dark:text-amber-300">
                  ₹{calculatedPersonalizedPrice.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Action Buttons: Add to Cart, Buy Now, Add to Wishlist */}
            <div className="space-y-2 pt-1">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handlePersonalizedAddToCart}
                  className="rounded-full bg-rose-600 py-3 text-xs font-bold text-white shadow-md transition hover:bg-rose-500 flex items-center justify-center gap-1.5"
                >
                  <FaShoppingBag className="text-xs" /> Add to Cart
                </button>
                <button
                  type="button"
                  onClick={handlePersonalizedBuyNow}
                  className="rounded-full bg-amber-400 py-3 text-xs font-bold text-black shadow-md transition hover:bg-white flex items-center justify-center gap-1.5"
                >
                  <FaBolt className="text-xs" /> Buy Now
                </button>
              </div>

              <button
                type="button"
                onClick={handlePersonalizedWishlist}
                className={`w-full rounded-full py-2.5 text-xs font-bold border transition flex items-center justify-center gap-1.5 ${
                  wishlist.includes(selectedBaseCake.id)
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-cream/50 text-bakery border-bakery/20 hover:bg-cream dark:bg-[#251f1a] dark:text-cream'
                }`}
              >
                <FaHeart className="text-xs text-rose-500" />
                <span>
                  {wishlist.includes(selectedBaseCake.id)
                    ? 'Added to Wishlist'
                    : 'Add to Wishlist'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div id="anniversary-collection-grid" className="rounded-[2rem] border border-rose-400/20 bg-white p-6 shadow-soft dark:bg-[#1d1915] dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Filter by Price */}
          <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
            <FaFilter className="text-cocoa" /> Max Base Price:
            <input
              type="range"
              min="900"
              max="3500"
              step="100"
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

      {/* Anniversary Cake Collection Grid: Desktop 4 / Tablet 2 / Mobile 1 */}
      {filteredCakes.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-bakery/20 bg-white p-12 text-center dark:bg-[#1d1915]">
          <p className="text-lg font-bold text-bakery dark:text-cream">No anniversary cakes match your filter criteria!</p>
          <button
            onClick={() => {
              setMaxPrice(3500);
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
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-rose-300/30 bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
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
                      <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-rose-600 to-rose-700 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                        ⭐ {product.badge}
                      </span>
                    )}

                    {/* Freshly Baked Badge */}
                    <div className="absolute left-3 bottom-3 flex flex-wrap gap-1">
                      <span className="rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                        🌹 Freshly Baked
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
                        In Stock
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
                                ? 'bg-rose-600 text-white shadow-sm font-extrabold'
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

                {/* Add to Cart & Buy Now Action Buttons */}
                <div className="p-5 pt-0 space-y-2 mt-3">
                  <div className="grid grid-cols-2 gap-2">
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
                          category: 'Anniversary Cakes',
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

                        if (firstPartnerName.trim() && secondPartnerName.trim() && anniversaryDate) {
                          const buyNowOptions = {
                            name: `❤️ ${product.shortName} (${firstPartnerName} & ${secondPartnerName})`,
                            size: currentWeightVal,
                            flavor: currentFlavorVal,
                            quantity: currentQtyVal,
                            price,
                            category: 'Anniversary Cakes',
                            customization: `Partners: ${firstPartnerName} & ${secondPartnerName}, Date: ${anniversaryDate}, Message: "${cakeMessage || 'Happy Anniversary!'}"`,
                          };
                          executeBuyNow(product, navigate, isAuthenticated, buyNowOptions);
                        } else {
                          setSelectedBaseCakeId(product.id);
                          setCakeWeight(currentWeightVal);
                          setCakeFlavor(currentFlavorVal);
                          const el = document.getElementById('personalize-your-cake');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                          showToast(`Selected ${product.shortName}! Please enter Partner Names above, then click Buy Now ❤️`);
                        }
                      }}
                      className="rounded-full bg-rose-600 py-2.5 text-xs font-bold text-white text-center transition hover:bg-rose-500 shadow-md"
                    >
                      <FaBolt className="inline mr-1 text-[10px]" /> Buy Now
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedBaseCakeId(product.id);
                      setCakeWeight(currentWeight);
                      setCakeFlavor(currentFlavor);
                      const el = document.getElementById('personalize-your-cake');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                      showToast(`Opened Personalize Studio for ${product.shortName}! ❤️`);
                    }}
                    className="w-full rounded-full border border-rose-400/40 bg-rose-50 py-1.5 text-[11px] font-bold text-rose-700 transition hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-300"
                  >
                    ✨ Personalize This Cake ❤️
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Customer Reviews Section */}
      <div className="space-y-6 rounded-[2.5rem] bg-cream/60 p-6 shadow-soft dark:bg-[#2b1f1a]/80 sm:p-10 border border-rose-300/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-cocoa dark:text-amber-300">
            Real Couples Love Us
          </span>
          <h3 className="text-3xl font-bold text-bakery dark:text-cream font-serif">Customer Reviews</h3>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {customerReviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-rose-300/30 bg-white p-6 shadow-sm dark:bg-[#1d1915] dark:border-white/10 space-y-3"
            >
              <div className="flex items-center gap-3">
                <img src={rev.image} alt={rev.name} className="h-12 w-12 rounded-full object-cover shadow-sm ring-2 ring-rose-400/40" />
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
              Complete Your Celebration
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
      <div className="rounded-[2.5rem] bg-[#1a0e12] p-8 text-cream shadow-2xl space-y-8 border border-rose-400/20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <FaHeart className="text-rose-500" /> Akash Sweets Anniversary Studio
            </h4>
            <p className="text-xs text-cream/70 leading-5">
              Creating unforgettable anniversary cake memories with heart-shaped sponge designs, fresh berries, and 100% pure chocolate.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-rose-500 hover:text-white transition">
                <FaInstagram />
              </a>
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-rose-500 hover:text-white transition">
                <FaFacebook />
              </a>
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-rose-500 hover:text-white transition">
                <FaPinterest />
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Store Location</h4>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaMapMarkerAlt className="text-rose-400" /> 123 Romance Square, Heart Street, City Center
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaPhoneAlt className="text-rose-400" /> +91 98765 88888
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaEnvelope className="text-rose-400" /> anniversary@akashsweets.com
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Opening Hours</h4>
            <p className="text-xs text-cream/70">Monday - Sunday: 8:30 AM – 10:30 PM</p>
            <p className="text-xs text-emerald-400 font-semibold">Midnight Surprise Delivery Available</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter Subscription</h4>
            <p className="text-xs text-cream/70">Subscribe for secret anniversary discount coupons & seasonal cake launches.</p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="w-full rounded-full bg-white/10 px-4 py-2 text-xs text-cream outline-none border border-white/20"
              />
              <button
                onClick={() => showToast('Subscribed to Anniversary Offers Newsletter! ❤️')}
                className="rounded-full bg-rose-600 p-2.5 text-white hover:bg-white hover:text-rose-700 transition"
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
          <div className="relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-2xl dark:bg-[#1f1a16] border border-rose-300/30 md:p-8">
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
                    <span className="rounded-full bg-rose-500/20 px-3 py-1 text-[11px] font-bold text-rose-700 dark:text-rose-300">
                      ❤️ Handcrafted Heart Recipe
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
                        category: 'Anniversary Cakes',
                      });
                      showToast(`Added ${quickViewProduct.name} to Cart! 🛒`);
                      setQuickViewProduct(null);
                    }}
                    className="w-full rounded-full bg-rose-600 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-rose-500 shadow-lg"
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

export default AnniversaryCakesPage;
