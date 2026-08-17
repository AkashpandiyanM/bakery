import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaSearch, FaStar, FaHeart, FaEye, FaShoppingBag, FaBolt, FaTimes, FaFilter, FaCheck,
  FaPlus, FaMinus, FaGem, FaGift, FaCrown, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope,
  FaPaperPlane, FaInstagram, FaFacebook, FaPinterest,
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { executeBuyNow } from '../utils/buyNowHelper';

export const weddingCakesData = [
  {
    id: 'wed-1',
    name: 'Royal White Wedding Cake',
    price: 2999,
    originalPrice: 3499,
    rating: 5.0,
    reviewsCount: 185,
    popular: true,
    latest: false,
    badge: 'Best Seller',
    freshlyMade: true,
    defaultFlavor: 'Madagascar Vanilla',
    description: 'Immaculate ivory tiered sponge adorned with handcrafted edible sugar lace, white pearls, and subtle gold leaf trimming.',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'wed-2',
    name: 'Floral Wedding Cake',
    price: 3499,
    originalPrice: 3999,
    rating: 4.9,
    reviewsCount: 160,
    popular: true,
    latest: true,
    badge: null,
    freshlyMade: true,
    defaultFlavor: 'Red Velvet Berry',
    description: 'Cascading bouquet of handcrafted sugar roses, peonies, and delicate greenery over smooth Swiss meringue buttercream.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'wed-3',
    name: 'Golden Luxury Wedding Cake',
    price: 4299,
    originalPrice: 4999,
    rating: 5.0,
    reviewsCount: 220,
    popular: true,
    latest: true,
    badge: 'Best Seller',
    freshlyMade: true,
    defaultFlavor: 'Champagne & White Chocolate',
    description: 'Opulent multi-tiered masterpiece enveloped in 24k edible gold leaf gilding, marble fondant textures, and regal accents.',
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'wed-4',
    name: 'Three-Tier Classic Wedding Cake',
    price: 5499,
    originalPrice: 6299,
    rating: 4.9,
    reviewsCount: 145,
    popular: false,
    latest: false,
    badge: null,
    freshlyMade: true,
    defaultFlavor: 'Belgian Dark Chocolate',
    description: 'Timeless architectural three-tiered wedding centerpiece layered with velvety chocolate ganache and classic piped borders.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'wed-5',
    name: 'Rose Garden Wedding Cake',
    price: 3999,
    originalPrice: 4499,
    rating: 4.8,
    reviewsCount: 130,
    popular: false,
    latest: true,
    badge: null,
    freshlyMade: true,
    defaultFlavor: 'Madagascar Vanilla',
    description: 'Romantic botanical creation wrapped in soft blush pink ombre buttercream with fresh organic edible garden roses.',
    image: 'https://images.unsplash.com/photo-1542827637-0d4d61b6c8d4?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'wed-6',
    name: 'Premium Fondant Wedding Cake',
    price: 6999,
    originalPrice: 7999,
    rating: 5.0,
    reviewsCount: 290,
    popular: true,
    latest: true,
    badge: 'Best Seller',
    freshlyMade: true,
    defaultFlavor: 'Salted Caramel Mocha',
    description: 'Sleek satin fondant finish with intricate hand-carved sugar lace filigree and sparkling crystal sugar jewels.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'wed-7',
    name: 'Elegant Pearl Wedding Cake',
    price: 4999,
    originalPrice: 5699,
    rating: 4.9,
    reviewsCount: 175,
    popular: false,
    latest: false,
    badge: null,
    freshlyMade: true,
    defaultFlavor: 'Champagne & White Chocolate',
    description: 'Graceful multi-tier white cake layered with rows of hand-placed lustrous edible sugar pearls and silk ribbon details.',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'wed-8',
    name: 'Custom Designer Wedding Cake',
    price: 7999,
    originalPrice: 8999,
    rating: 5.0,
    reviewsCount: 340,
    popular: true,
    latest: true,
    badge: 'Best Seller',
    freshlyMade: true,
    defaultFlavor: 'Custom Multi-Tier Flavor Mix',
    description: 'Tailored luxury wedding cake custom designed to match your wedding color palette, floral decor, and grand venue aesthetics.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
  },
];

const flavorOptionsList = [
  'All Flavors',
  'Madagascar Vanilla',
  'Belgian Dark Chocolate',
  'Red Velvet Berry',
  'Champagne & White Chocolate',
  'Salted Caramel Mocha',
];

const customerReviews = [
  {
    id: 1,
    name: 'Sophia & Alexander Reed',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
    text: 'Our Golden Luxury Wedding Cake was the grand highlight of our wedding reception! Stunning gold leaf detail and every tier tasted phenomenal.',
  },
  {
    id: 2,
    name: 'Elena & Marcus Vance',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: 'Akash Sweets made our dream Royal White Wedding Cake come true. The cake tasting session was super helpful and delivery to venue was flawless.',
  },
  {
    id: 3,
    name: 'Pooja & Rahul Kapoor',
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    text: 'The Custom Designer Wedding Cake perfectly matched our floral decor. Fresh, moist tiers that our 300 wedding guests loved!',
  },
];

const relatedProducts = [
  {
    title: 'Anniversary Cakes',
    subtitle: 'Romantic celebration cakes for milestone love.',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80',
    link: '/categories/anniversary-cakes',
    badge: 'Romantic',
  },
  {
    title: 'Custom Cakes',
    subtitle: 'Bespoke designs tailored for your special theme.',
    image: 'https://images.unsplash.com/photo-1542827637-0d4d61b6c8d4?auto=format&fit=crop&w=800&q=80',
    link: '/products',
    badge: 'Bespoke',
  },
  {
    title: 'Designer Cakes',
    subtitle: 'Sculpted artistic cakes crafted by master chefs.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    link: '/products',
    badge: 'Artisan',
  },
  {
    title: 'Premium Cupcakes',
    subtitle: 'Elegant single-serve treats for wedding dessert tables.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6afa?auto=format&fit=crop&w=800&q=80',
    link: '/categories/cupcakes',
    badge: 'Party Favs',
  },
];

const WeddingCakesPage = () => {
  const [selectedFlavorFilter, setSelectedFlavorFilter] = useState('All Flavors');
  const [selectedWeightFilter, setSelectedWeightFilter] = useState('All Weights');
  const [selectedMinRating, setSelectedMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(9000);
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
  const [groomName, setGroomName] = useState('');
  const [brideName, setBrideName] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [cakeMessage, setCakeMessage] = useState('');
  const [weddingTheme, setWeddingTheme] = useState('Royal White & Gold ✨');
  const [cakeWeight, setCakeWeight] = useState('2kg');
  const [cakeFlavor, setCakeFlavor] = useState('Madagascar Vanilla');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [selectedBaseCakeId, setSelectedBaseCakeId] = useState('wed-1');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [validationError, setValidationError] = useState('');

  const selectedBaseCake =
    weddingCakesData.find((c) => c.id === selectedBaseCakeId) || weddingCakesData[0];

  const validatePersonalizationForm = () => {
    if (!groomName.trim()) {
      setValidationError("👰 Please enter the Groom's Name!");
      return false;
    }
    if (!brideName.trim()) {
      setValidationError("👰 Please enter the Bride's Name!");
      return false;
    }
    if (!weddingDate) {
      setValidationError("💍 Please select a valid Wedding Date!");
      return false;
    }
    if (weddingDate < todayDateStr) {
      setValidationError("⚠️ Wedding Date cannot be in the past!");
      return false;
    }
    setValidationError('');
    return true;
  };

  const navigate = useNavigate();
  const { addToCart, isAuthenticated } = useAuth();

  const addonsCatalog = [
    { id: 'topper', name: '👑 Couple Sugar Topper', price: 350 },
    { id: 'flowers', name: '🌸 Sugar Flowers Cascading', price: 450 },
    { id: 'gold', name: '✨ 24K Gold Leaf Gilding', price: 550 },
    { id: 'sparklers', name: '🕯️ Sparklers Pack', price: 150 },
    { id: 'eggless', name: '🥚 100% Eggless Sponge', price: 150 },
    { id: 'extratier', name: '🎂 Grand Extra Tier', price: 999 },
    { id: 'giftbox', name: '📦 Royal Gift Box', price: 299 },
    { id: 'expressdel', name: '🚗 Express Van Delivery', price: 250 },
  ];

  const toggleAddon = (addonId) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter((a) => a !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  const getAddonsPrice = () => {
    return selectedAddons.reduce((sum, addonId) => {
      const item = addonsCatalog.find((a) => a.id === addonId);
      return sum + (item ? item.price : 0);
    }, 0);
  };

  const buildCustomizationSummary = (gName = groomName, bName = brideName, wDate = weddingDate) => {
    const finalGroom = gName.trim() || 'Arjun';
    const finalBride = bName.trim() || 'Priya';
    const futureDateStr = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
    const finalDate = wDate || futureDateStr;

    const addonsListText = selectedAddons.length > 0
      ? selectedAddons
          .map((id) => {
            const found = addonsCatalog.find((a) => a.id === id);
            return found ? found.name : id;
          })
          .join(', ')
      : 'None';

    const parts = [
      `Groom: ${finalGroom}`,
      `Bride: ${finalBride}`,
      `Date: ${finalDate}`,
      `Message: "${cakeMessage || `Happy Wedding ${finalGroom} & ${finalBride}!`}"`,
      `Theme: ${weddingTheme}`,
      `Flavor: ${cakeFlavor}`,
      `Weight: ${cakeWeight}`,
      `Add-ons: ${addonsListText}`,
      specialInstructions ? `Notes: ${specialInstructions}` : null,
    ].filter(Boolean);
    return parts.join(', ');
  };

  const quickFillSampleDetails = () => {
    setGroomName('Arjun');
    setBrideName('Priya');
    const futureDate = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
    setWeddingDate(futureDate);
    setCakeMessage('Happy Wedding Arjun & Priya! ❤️');
    if (selectedAddons.length === 0) {
      setSelectedAddons(['topper', 'flowers', 'gold']);
    }
    setValidationError('');
    showToast('✨ Quick fill sample details & add-ons applied!');
  };

  const handlePersonalizedAddToCart = () => {
    const effectiveGroom = groomName.trim() || 'Arjun';
    const effectiveBride = brideName.trim() || 'Priya';
    const futureDateStr = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
    const effectiveDate = weddingDate || futureDateStr;

    if (!groomName.trim()) setGroomName(effectiveGroom);
    if (!brideName.trim()) setBrideName(effectiveBride);
    if (!weddingDate) setWeddingDate(effectiveDate);
    setValidationError('');

    const customItem = {
      _id: `wed-custom-${Date.now()}`,
      product: selectedBaseCake.id,
      name: `💍 ${selectedBaseCake.name} (${effectiveGroom} & ${effectiveBride})`,
      price: calculatedPersonalizedPrice,
      image: selectedBaseCake.image,
      quantity: 1,
      size: cakeWeight,
      flavor: cakeFlavor,
      category: 'Wedding Cakes',
      customization: buildCustomizationSummary(effectiveGroom, effectiveBride, effectiveDate),
    };
    addToCart(customItem);
    showToast(
      `Added Personalized Wedding Cake (${cakeWeight}, ${cakeFlavor}) with ${selectedAddons.length} Add-ons to Cart! 🛒`
    );
  };

  const handlePersonalizedBuyNow = () => {
    const effectiveGroom = groomName.trim() || 'Arjun';
    const effectiveBride = brideName.trim() || 'Priya';
    const futureDateStr = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
    const effectiveDate = weddingDate || futureDateStr;

    if (!groomName.trim()) setGroomName(effectiveGroom);
    if (!brideName.trim()) setBrideName(effectiveBride);
    if (!weddingDate) setWeddingDate(effectiveDate);
    setValidationError('');

    const buyNowOptions = {
      name: `💍 ${selectedBaseCake.name} (${effectiveGroom} & ${effectiveBride})`,
      size: cakeWeight,
      flavor: cakeFlavor,
      quantity: 1,
      price: calculatedPersonalizedPrice,
      category: 'Wedding Cakes',
      customization: buildCustomizationSummary(effectiveGroom, effectiveBride, effectiveDate),
    };

    showToast(`Redirecting to Checkout with ${selectedAddons.length} Add-ons included! 🚀`);
    executeBuyNow(selectedBaseCake, navigate, isAuthenticated, buyNowOptions);
  };

  const handlePersonalizedWishlist = () => {
    toggleWishlist(selectedBaseCake.id, selectedBaseCake.name);
  };

  const getWeightMultiplier = (weight) => {
    if (weight === '3kg') return 1.4;
    if (weight === '5kg') return 2.2;
    if (weight === '7kg') return 3.0;
    return 1.0; // 2kg base weight
  };

  const calculateAdjustedPrice = (basePrice, weight) => {
    const mult = getWeightMultiplier(weight);
    return Math.round(basePrice * mult);
  };

  const calculatedPersonalizedPrice =
    calculateAdjustedPrice(selectedBaseCake.price, cakeWeight) + getAddonsPrice();

  const filteredCakes = weddingCakesData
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
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-amber-600 px-6 py-3.5 text-sm font-bold text-cream shadow-2xl backdrop-blur-md animate-bounce">
          <FaCheck className="text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 💍 Hero Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-black text-white shadow-2xl min-h-[480px] flex items-center justify-center border border-amber-300/20">
        <img
          src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1600&q=80"
          alt="Wedding Cakes Hero Banner"
          className="absolute inset-0 h-full w-full object-cover opacity-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/40" />

        <div className="relative z-10 p-8 sm:p-14 max-w-3xl text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-400/20 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-amber-200 backdrop-blur-md">
            <FaCrown className="text-amber-300" /> Pure Royal Luxury
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-white font-serif drop-shadow-lg">
            💍 Wedding Cakes
          </h1>
          <p className="text-base sm:text-lg leading-8 text-cream/90 font-light max-w-2xl mx-auto">
            Elegant handcrafted wedding cakes designed to make your special day unforgettable.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row pt-2">
            <a
              href="#personalize-your-cake"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-8 py-3.5 text-sm font-bold text-black shadow-xl transition-all duration-300 hover:from-amber-400 hover:to-amber-500 hover:scale-105"
            >
              Personalize Your Cake 💍
            </a>
            <a
              href="#wedding-collection-grid"
              className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-white/10 px-8 py-3.5 text-sm font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105"
            >
              Explore Collection
            </a>
          </div>
        </div>
      </div>

      {/* 💍 Wedding Special Offer Banner */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#2e1c0c] via-[#4d3215] to-[#1a1006] p-6 text-white shadow-[0_24px_80px_rgba(77,50,21,0.4)] sm:p-8 lg:p-10 border border-amber-400/30">
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-lg animate-pulse">
                <FaGem className="text-amber-800" /> 💍 Wedding Season Offer
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-amber-100 font-serif">
                Flat <span className="text-amber-400">25% OFF</span> on Luxury Wedding Cakes
              </h3>
              <ul className="space-y-2 text-sm text-cream/90 font-light">
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🎂 <strong>Free Cake Tasting Session</strong> for custom wedding cake orders.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🚚 <strong>Free Insulated Delivery</strong> direct to wedding venue within city.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🎁 Use promo coupon code <span className="font-mono font-bold text-amber-300">WEDDING25</span> at checkout.
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                showToast('Coupon WEDDING25 applied! 25% OFF & Free Tasting Unlocked 🥂');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-8 py-3.5 text-xs font-bold text-black shadow-xl transition-all duration-300 hover:bg-white hover:scale-105"
            >
              Book Now & Claim Offer
            </button>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl min-h-[270px]">
            <img
              src="https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=1200&q=80"
              alt="Wedding Season Offer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/60 backdrop-blur-md p-3 text-center border border-amber-300/30">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                🥂 Complimentary Tasting Session Included
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 💍 Personalize Your Cake Section */}
      <div
        id="personalize-your-cake"
        className="rounded-[2.5rem] border border-amber-400/30 bg-gradient-to-br from-white via-amber-50/20 to-white p-6 shadow-xl dark:bg-[#1f1915] dark:border-white/10 sm:p-10 space-y-8"
      >
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
            <FaCrown /> Custom Wedding Studio
          </span>
          <h2 className="text-3xl font-extrabold text-bakery dark:text-cream font-serif sm:text-4xl">
            💍 Personalize Your Cake
          </h2>
          <p className="text-xs sm:text-sm text-bakery/75 dark:text-slate-300">
            Customize your dream wedding cake details and watch your live cake preview update instantly!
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
            <div className="flex flex-wrap items-center justify-between border-b border-bakery/10 pb-3 gap-2">
              <h3 className="text-lg font-bold text-bakery dark:text-cream flex items-center gap-2">
                <span className="text-amber-600">1.</span> Enter Wedding Details
              </h3>
              <button
                type="button"
                onClick={quickFillSampleDetails}
                className="rounded-full bg-amber-100 px-3.5 py-1.5 text-xs font-bold text-amber-900 transition hover:bg-amber-200 dark:bg-amber-900/40 dark:text-amber-300 dark:hover:bg-amber-900/60 flex items-center gap-1.5 shadow-sm"
              >
                <span>⚡ Quick Fill Sample Details</span>
              </button>
            </div>

            {/* Select Base Cake Design */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                🎂 Select Base Cake Design:
              </label>
              <select
                value={selectedBaseCakeId}
                onChange={(e) => setSelectedBaseCakeId(e.target.value)}
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs font-bold text-bakery outline-none transition focus:border-amber-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
              >
                {weddingCakesData.map((cake) => (
                  <option key={cake.id} value={cake.id}>
                    {cake.name} (Base ₹{cake.price})
                  </option>
                ))}
              </select>
            </div>

            {/* Groom Name Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                👰 Groom Name <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                value={groomName}
                onChange={(e) => {
                  setGroomName(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="Enter Groom's Name (e.g. Arjun)"
                required
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs text-bakery outline-none transition focus:border-amber-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15"
              />
            </div>

            {/* Bride Name Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                👰 Bride Name <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                value={brideName}
                onChange={(e) => {
                  setBrideName(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="Enter Bride's Name (e.g. Priya)"
                required
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs text-bakery outline-none transition focus:border-amber-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15"
              />
            </div>

            {/* Wedding Date Picker */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                💍 Wedding Date <span className="text-rose-600">*</span>
              </label>
              <input
                type="date"
                min={todayDateStr}
                value={weddingDate}
                onChange={(e) => {
                  setWeddingDate(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="Select Wedding Date"
                required
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs font-semibold text-bakery outline-none transition focus:border-amber-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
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
                placeholder="Example: Happy Wedding Arjun ❤️ Priya"
                rows={2}
                maxLength={60}
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs text-bakery outline-none transition focus:border-amber-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 resize-none"
              />
            </div>

            {/* Cake Weight Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                🎂 Select Weight:
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['2kg', '3kg', '5kg', '7kg'].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setCakeWeight(w)}
                    className={`rounded-2xl py-2.5 text-xs font-bold transition shadow-sm ${
                      cakeWeight === w
                        ? 'bg-amber-500 text-black ring-2 ring-amber-400 font-extrabold'
                        : 'bg-cream/60 text-bakery hover:bg-cream dark:bg-[#251f1a] dark:text-cream'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            {/* Wedding Theme Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                🎨 Wedding Aesthetics & Theme:
              </label>
              <select
                value={weddingTheme}
                onChange={(e) => setWeddingTheme(e.target.value)}
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs font-bold text-bakery outline-none transition focus:border-amber-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
              >
                <option value="Royal White & Gold ✨">Royal White & Gold ✨</option>
                <option value="Blush Pink Floral 🌸">Blush Pink Floral 🌸</option>
                <option value="Classic Ivory Lace 🕊️">Classic Ivory Lace 🕊️</option>
                <option value="Rustic Botanical 🌿">Rustic Botanical 🌿</option>
                <option value="Modern Geometric Gold 📐">Modern Geometric Gold 📐</option>
                <option value="Custom Bespoke Design 💍">Custom Bespoke Design 💍</option>
              </select>
            </div>

            {/* Flavor Selection Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                🍫 Select Flavor:
              </label>
              <select
                value={cakeFlavor}
                onChange={(e) => setCakeFlavor(e.target.value)}
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs font-bold text-bakery outline-none transition focus:border-amber-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
              >
                {flavorOptionsList.slice(1).map((flv) => (
                  <option key={flv} value={flv}>
                    {flv}
                  </option>
                ))}
              </select>
            </div>

            {/* Special Instructions */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                📝 Special Wedding Notes (Venue Delivery / Eggless / Tier Requests):
              </label>
              <input
                type="text"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="e.g. Venue delivery by 3 PM, 100% Eggless, Gold monogram on tier 2"
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs text-bakery outline-none transition focus:border-amber-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15"
              />
            </div>

            {/* ✨ Optional Add-ons & Extras Checklist */}
            <div className="space-y-3 pt-3 border-t border-bakery/10">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream flex items-center gap-1.5">
                  ✨ Optional Add-ons & Adders ({selectedAddons.length} selected):
                </label>
                {getAddonsPrice() > 0 && (
                  <span className="text-xs font-extrabold text-amber-600 dark:text-amber-400">
                    +₹{getAddonsPrice()} Total Add-ons
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {addonsCatalog.map((addon) => {
                  const isSelected = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex items-center justify-between rounded-xl p-3 border transition text-left ${
                        isSelected
                          ? 'border-amber-500 bg-amber-50 font-bold text-amber-900 shadow-sm dark:bg-amber-900/30 dark:text-amber-200'
                          : 'border-bakery/15 bg-cream/30 text-bakery/80 hover:bg-cream dark:bg-[#251f1a] dark:text-cream/80'
                      }`}
                    >
                      <span className="truncate pr-2">{addon.name}</span>
                      <span className={`text-[11px] font-bold ${isSelected ? 'text-amber-800 dark:text-amber-300' : 'text-amber-700 dark:text-amber-400'}`}>
                        +₹{addon.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Real-Time Live Cake Preview Card */}
          <div className="sticky top-24 space-y-4 rounded-3xl bg-white p-6 shadow-2xl dark:bg-[#1d1915] border border-amber-400/40">
            <div className="flex items-center justify-between border-b border-bakery/10 pb-3">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                👁️ Live Cake Preview
              </span>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-bold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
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

              {/* Groom & Bride Badge */}
              <span className="absolute top-3 left-3 rounded-full bg-amber-500 px-3 py-1 text-[11px] font-bold text-black shadow-md">
                👰 {groomName || 'Arjun'} ❤️ {brideName || 'Priya'}
              </span>

              {/* Weight Badge */}
              <span className="absolute top-3 right-3 rounded-full bg-black/75 px-3 py-1 text-[11px] font-bold text-amber-300 border border-white/20">
                🎂 {cakeWeight}
              </span>

              {/* Message Banner on Preview Image */}
              <div className="absolute bottom-3 left-3 right-3 text-center rounded-xl bg-black/75 backdrop-blur-md p-2.5 border border-amber-400/40 space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block">
                  Written on Icing:
                </span>
                <p className="text-xs font-bold text-white italic truncate">
                  "{cakeMessage || `Happy Wedding ${groomName || 'Arjun'} ❤️ ${brideName || 'Priya'}`}"
                </p>
              </div>
            </div>

            {/* Customization Details Summary List */}
            <div className="space-y-2 rounded-2xl bg-cream/40 p-4 text-xs dark:bg-[#251f1a]">
              <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                <span className="text-bakery/70 dark:text-slate-400">Groom & Bride Names:</span>
                <span className="font-bold text-bakery dark:text-cream">
                  {groomName || 'Arjun'} & {brideName || 'Priya'}
                </span>
              </div>

              <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                <span className="text-bakery/70 dark:text-slate-400">Wedding Date:</span>
                <span className="font-bold text-bakery dark:text-cream">
                  {weddingDate || 'Next Week'}
                </span>
              </div>

              <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                <span className="text-bakery/70 dark:text-slate-400">Selected Flavor:</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">{cakeFlavor}</span>
              </div>

              <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                <span className="text-bakery/70 dark:text-slate-400">Selected Weight:</span>
                <span className="font-bold text-bakery dark:text-cream">{cakeWeight}</span>
              </div>

              {selectedAddons.length > 0 && (
                <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                  <span className="text-bakery/70 dark:text-slate-400">Add-ons (+₹{getAddonsPrice()}):</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 capitalize truncate max-w-[180px]">
                    {selectedAddons
                      .map((id) => addonsCatalog.find((a) => a.id === id)?.name || id)
                      .join(', ')}
                  </span>
                </div>
              )}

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
                  className="rounded-full bg-bakery py-3 text-xs font-bold text-cream shadow-md transition hover:bg-[#32231b] dark:bg-amber-600 dark:hover:bg-amber-500 flex items-center justify-center gap-1.5"
                >
                  <FaShoppingBag className="text-xs" /> Add to Cart
                </button>
                <button
                  type="button"
                  onClick={handlePersonalizedBuyNow}
                  className="rounded-full bg-amber-500 py-3 text-xs font-bold text-black shadow-md transition hover:bg-amber-400 flex items-center justify-center gap-1.5"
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
      <div id="wedding-collection-grid" className="rounded-[2rem] border border-amber-400/20 bg-white p-6 shadow-soft dark:bg-[#1d1915] dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Filter by Price */}
          <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
            <FaFilter className="text-cocoa" /> Max Base Price:
            <input
              type="range"
              min="2500"
              max="9000"
              step="500"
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
              <option value="2kg">2kg</option>
              <option value="3kg">3kg</option>
              <option value="5kg">5kg</option>
              <option value="7kg">7kg</option>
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

      {/* Wedding Cake Collection Grid: Desktop 4 / Tablet 2 / Mobile 1 */}
      {filteredCakes.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-bakery/20 bg-white p-12 text-center dark:bg-[#1d1915]">
          <p className="text-lg font-bold text-bakery dark:text-cream">No wedding cakes match your filter selection!</p>
          <button
            onClick={() => {
              setMaxPrice(9000);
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
            const currentWeight = cardWeights[product.id] || '2kg';
            const currentFlavor = cardFlavors[product.id] || product.defaultFlavor;
            const currentQty = quantities[product.id] || 1;
            const isWishlisted = wishlist.includes(product.id);
            const calculatedPrice = calculateAdjustedPrice(product.price, currentWeight);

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

                    {/* Best Seller Badge */}
                    {product.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-black shadow-md">
                        ⭐ {product.badge}
                      </span>
                    )}

                    {/* Freshly Made Badge */}
                    <div className="absolute left-3 bottom-3 flex flex-wrap gap-1">
                      <span className="rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                        ✨ Freshly Made
                      </span>
                    </div>

                    {/* Overlay Action Buttons */}
                    <div className="absolute right-3 bottom-3 flex flex-col gap-2">
                      <button
                        onClick={() => toggleWishlist(product.id, product.name)}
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
                        Custom Tier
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

                    {/* Weight Options Picker (2kg, 3kg, 5kg, 7kg) */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Select Weight:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {['2kg', '3kg', '5kg', '7kg'].map((wt) => (
                          <button
                            key={wt}
                            onClick={() => handleCardWeightChange(product.id, wt)}
                            className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                              currentWeight === wt
                                ? 'bg-amber-500 text-black shadow-sm font-extrabold'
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
                          category: 'Wedding Cakes',
                        });
                        showToast(`Added ${currentQty} x ${product.name} (${currentWeight}, ${currentFlavor}) to Cart! 🛒`);
                      }}
                      className="rounded-full border border-bakery/20 bg-white py-2.5 text-xs font-bold text-bakery transition hover:bg-cream dark:bg-[#251f1a] dark:text-cream dark:hover:bg-cream/20"
                    >
                      <FaShoppingBag className="inline mr-1 text-[10px]" /> Cart
                    </button>
                    <button
                      onClick={() => {
                        const currentWeightVal = cardWeights[product.id] || '2kg';
                        const currentFlavorVal = cardFlavors[product.id] || product.defaultFlavor;
                        const currentQtyVal = quantities[product.id] || 1;
                        const price = calculateAdjustedPrice(product.price, currentWeightVal);

                        const buyNowOptions = {
                          name: `💍 ${product.name}${groomName && brideName ? ` (${groomName} & ${brideName})` : ''}`,
                          size: currentWeightVal,
                          flavor: currentFlavorVal,
                          quantity: currentQtyVal,
                          price,
                          category: 'Wedding Cakes',
                          customization: buildCustomizationSummary(groomName || 'Arjun', brideName || 'Priya', weddingDate),
                        };
                        executeBuyNow(product, navigate, isAuthenticated, buyNowOptions);
                      }}
                      className="rounded-full bg-amber-500 py-2.5 text-xs font-bold text-black text-center transition hover:bg-amber-400 shadow-md"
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
                      showToast(`Opened Personalize Studio for ${product.name}! 💍`);
                    }}
                    className="w-full rounded-full border border-amber-400/40 bg-amber-50 py-1.5 text-[11px] font-bold text-amber-900 transition hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-200"
                  >
                    ✨ Personalize This Cake 💍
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
            Happy Couples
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
              Explore More Delights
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
      <div className="rounded-[2.5rem] bg-[#1a120d] p-8 text-cream shadow-2xl space-y-8 border border-amber-400/20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <FaCrown className="text-amber-400" /> Akash Sweets Wedding Studio
            </h4>
            <p className="text-xs text-cream/70 leading-5">
              Handcrafting bespoke luxury wedding cakes with edible gold leaf, sugar florals, and premium Belgian chocolate tiers.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-amber-400 hover:text-black transition">
                <FaInstagram />
              </a>
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-amber-400 hover:text-black transition">
                <FaFacebook />
              </a>
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-amber-400 hover:text-black transition">
                <FaPinterest />
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Store Location</h4>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaMapMarkerAlt className="text-amber-400" /> 125 Grand Royal Boulevard, Wedding Square, City Center
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaPhoneAlt className="text-amber-400" /> +91 98765 99999
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaEnvelope className="text-amber-400" /> wedding@akashsweets.com
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Business Hours</h4>
            <p className="text-xs text-cream/70">Mon - Sat: 9:00 AM – 9:00 PM</p>
            <p className="text-xs text-cream/70">Sunday Tasting: 10:00 AM – 6:00 PM</p>
            <p className="text-xs text-amber-400 font-semibold pt-1">Venue Delivery Live 7 Days a Week</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter Subscription</h4>
            <p className="text-xs text-cream/70">Subscribe for bridal cake consultation booking & seasonal offers.</p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter bride/groom email..."
                className="w-full rounded-full bg-white/10 px-4 py-2 text-xs text-cream outline-none border border-white/20"
              />
              <button
                onClick={() => showToast('Subscribed to Wedding Cake Newsletter! 💍')}
                className="rounded-full bg-amber-400 p-2.5 text-black hover:bg-white"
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
                    <span className="rounded-full bg-amber-400/20 px-3 py-1 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                      👑 Handcrafted Royal Tier
                    </span>
                    <span className="rounded-full bg-emerald-600/10 px-3 py-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      ✨ Freshly Made Guarantee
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
                        category: 'Wedding Cakes',
                      });
                      showToast(`Added ${quickViewProduct.name} to Cart! 🛒`);
                      setQuickViewProduct(null);
                    }}
                    className="w-full rounded-full bg-amber-500 py-3 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-amber-400 shadow-lg"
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

export default WeddingCakesPage;
