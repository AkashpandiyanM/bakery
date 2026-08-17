import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  FaBirthdayCake,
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

export const birthdayCakesData = [
  {
    id: 'bday-1',
    name: '🎂 Chocolate Birthday Cake',
    shortName: 'Chocolate Birthday Cake',
    price: 799,
    originalPrice: 999,
    rating: 4.9,
    reviewsCount: 245,
    popular: true,
    latest: true,
    badge: 'Best Seller',
    freshlyBaked: true,
    description: 'Decadent multi-layered Belgian chocolate sponge smothered in velvety fudge icing and garnished with dark chocolate curls.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bday-2',
    name: '🎉 Vanilla Birthday Cake',
    shortName: 'Vanilla Birthday Cake',
    price: 699,
    originalPrice: 849,
    rating: 4.8,
    reviewsCount: 190,
    popular: false,
    latest: false,
    badge: null,
    freshlyBaked: true,
    description: 'Fluffy Madagascar vanilla bean sponge layered with light buttercream and celebratory colorful sprinkles.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bday-3',
    name: '❤️ Red Velvet Birthday Cake',
    shortName: 'Red Velvet Birthday Cake',
    price: 999,
    originalPrice: 1199,
    rating: 4.9,
    reviewsCount: 310,
    popular: true,
    latest: true,
    badge: 'Best Seller',
    freshlyBaked: true,
    description: 'Crimson cocoa infused sponge cake paired with rich signature cream cheese frosting and subtle berry notes.',
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bday-4',
    name: '🌈 Rainbow Birthday Cake',
    shortName: 'Rainbow Birthday Cake',
    price: 1199,
    originalPrice: 1399,
    rating: 5.0,
    reviewsCount: 420,
    popular: true,
    latest: true,
    badge: 'Best Seller',
    freshlyBaked: true,
    description: 'Vibrant six-layer rainbow vanilla cake with silky smooth white chocolate frosting for spectacular party photos.',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bday-5',
    name: '🍓 Strawberry Birthday Cake',
    shortName: 'Strawberry Birthday Cake',
    price: 849,
    originalPrice: 999,
    rating: 4.8,
    reviewsCount: 165,
    popular: false,
    latest: true,
    badge: null,
    freshlyBaked: true,
    description: 'Fresh farm-picked strawberry puree sponge topped with whipped cream, white choc chips, and fresh fruit slices.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bday-6',
    name: '🍍 Pineapple Birthday Cake',
    shortName: 'Pineapple Birthday Cake',
    price: 749,
    originalPrice: 899,
    rating: 4.7,
    reviewsCount: 140,
    popular: false,
    latest: false,
    badge: null,
    freshlyBaked: true,
    description: 'Tropical moist pineapple cake layered with crushed pineapples, whipped vanilla frosting, and red maraschino cherries.',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bday-7',
    name: '🍫 Black Forest Birthday Cake',
    shortName: 'Black Forest Birthday Cake',
    price: 899,
    originalPrice: 1099,
    rating: 4.9,
    reviewsCount: 280,
    popular: true,
    latest: false,
    badge: 'Classic Choice',
    freshlyBaked: true,
    description: 'Traditional German recipe featuring dark chocolate sponge soaked in cherry syrup, fresh cream, and chocolate flakes.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bday-8',
    name: '🎁 Custom Photo Birthday Cake',
    shortName: 'Custom Photo Birthday Cake',
    price: 1499,
    originalPrice: 1799,
    rating: 5.0,
    reviewsCount: 510,
    popular: true,
    latest: true,
    badge: 'Best Seller',
    freshlyBaked: true,
    description: 'Personalized edible photo printed on high quality sugar icing paper atop your choice of delicious cake flavor.',
    image: 'https://images.unsplash.com/photo-1542827637-0d4d61b6c8d4?auto=format&fit=crop&w=900&q=80',
  },
];

const customerReviews = [
  {
    id: 1,
    name: 'Ananya Roy',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    text: 'Ordered the Rainbow Birthday Cake for my daughter\'s 7th birthday. It looked stunning and tasted heavenly! All guests loved it.',
  },
  {
    id: 2,
    name: 'Karan Malhotra',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/46.jpg',
    text: 'The Custom Photo Birthday Cake surpassed my expectations! The print quality on sugar icing was sharp and the chocolate sponge was super moist.',
  },
  {
    id: 3,
    name: 'Sneha Sharma',
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/women/33.jpg',
    text: 'Red Velvet Birthday Cake with cream cheese frosting was perfection. Arrived right on time in safe insulated packaging.',
  },
];

const BirthdayCakesPage = () => {
  const [selectedWeight, setSelectedWeight] = useState('All');
  const [selectedMinRating, setSelectedMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1600);
  const [sortBy, setSortBy] = useState('popularity');

  const [selectedCardWeights, setSelectedCardWeights] = useState({});
  const [quantities, setQuantities] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // 🎂 Personalization Form State
  const todayDateStr = new Date().toISOString().split('T')[0];
  const [customerName, setCustomerName] = useState('');
  const [birthdayAge, setBirthdayAge] = useState('');
  const [celebrationDate, setCelebrationDate] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(todayDateStr);
  const [deliveryTime, setDeliveryTime] = useState('4:00 PM - 7:00 PM');
  const [birthdayMessage, setBirthdayMessage] = useState('');
  const [cakeTheme, setCakeTheme] = useState('Elegant');
  const [cakeWeight, setCakeWeight] = useState('1kg');
  const [cakeFlavor, setCakeFlavor] = useState('Chocolate');
  const [candleOption, setCandleOption] = useState('Standard Candles 🕯️ (Free)');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [selectedBaseCakeId, setSelectedBaseCakeId] = useState('bday-1');
  const [validationError, setValidationError] = useState('');

  const selectedBaseCake =
    birthdayCakesData.find((c) => c.id === selectedBaseCakeId) || birthdayCakesData[0];

  const getWeightMultiplier = (w) => {
    if (w === '500g') return 1;
    if (w === '1kg') return 1.7;
    if (w === '2kg') return 3.1;
    if (w === '3kg') return 4.2;
    return 1.7;
  };

  const getCandlePrice = (option) => {
    if (option.includes('Number Candles')) return 30;
    if (option.includes('Magic Sparkler Candles')) return 50;
    return 0;
  };

  const baseProductPrice = Math.round(selectedBaseCake.price * getWeightMultiplier(cakeWeight));
  const customizationCharges = getCandlePrice(candleOption);
  const itemsSubtotal = baseProductPrice + customizationCharges;
  const deliveryCharge = itemsSubtotal >= 500 ? 0 : 50;
  const discountAmount = 0;
  const finalTotalAmount = itemsSubtotal + deliveryCharge - discountAmount;

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const validatePersonalizationForm = () => {
    if (
      !customerName.trim() ||
      !birthdayAge.trim() ||
      !celebrationDate ||
      !deliveryDate ||
      !cakeFlavor ||
      !cakeWeight
    ) {
      setValidationError('Please complete all required birthday details before placing your order.');
      return false;
    }
    if (deliveryDate < todayDateStr) {
      setValidationError('Delivery Date cannot be in the past. Please select a valid delivery date.');
      return false;
    }
    setValidationError('');
    return true;
  };

  const navigate = useNavigate();
  const { addToCart, isAuthenticated } = useAuth();

  const buildCustomizationSummary = () => {
    const parts = [
      `Name: ${customerName}`,
      `Age: ${birthdayAge}`,
      `Bday Date: ${celebrationDate}`,
      `Delivery Date: ${deliveryDate} (${deliveryTime})`,
      `Message: "${birthdayMessage || 'Happy Birthday!'}"`,
      `Theme: ${cakeTheme}`,
      `Flavor: ${cakeFlavor}`,
      `Size: ${cakeWeight}`,
      `Candles: ${candleOption}`,
      specialInstructions ? `Notes: ${specialInstructions}` : null,
    ].filter(Boolean);
    return parts.join(', ');
  };

  const handlePersonalizedAddToCart = () => {
    if (validatePersonalizationForm()) {
      const customItem = {
        _id: `bday-custom-${Date.now()}`,
        product: selectedBaseCake.id,
        name: `🎂 Personalized ${selectedBaseCake.shortName} (${customerName} - Age ${birthdayAge})`,
        price: finalTotalAmount,
        basePrice: baseProductPrice,
        customizationCharges,
        deliveryCharge,
        discountPrice: discountAmount,
        image: selectedBaseCake.image,
        size: cakeWeight,
        flavor: cakeFlavor,
        category: 'Birthday Cakes',
        quantity: 1,
        birthdayPersonName: customerName,
        birthdayAge: birthdayAge,
        birthdayDate: celebrationDate,
        deliveryDate: deliveryDate,
        deliveryTime: deliveryTime,
        customCakeMessage: birthdayMessage,
        cakeTheme: cakeTheme,
        additionalInstructions: specialInstructions,
        customization: buildCustomizationSummary(),
      };
      addToCart(customItem);
      showToast(
        `Added 1x Personalized ${cakeFlavor} Cake (${cakeWeight}) for ${customerName} to Cart! 🛒`
      );
    }
  };

  const handlePersonalizedBuyNow = () => {
    if (validatePersonalizationForm()) {
      const buyNowOptions = {
        name: `🎂 ${selectedBaseCake.name} (${customerName} - Age ${birthdayAge})`,
        cakeName: selectedBaseCake.name,
        size: cakeWeight,
        flavor: cakeFlavor,
        quantity: 1,
        price: finalTotalAmount,
        basePrice: baseProductPrice,
        customizationCharges,
        deliveryCharge,
        discountPrice: discountAmount,
        category: 'Birthday Cakes',
        birthdayPersonName: customerName,
        birthdayAge: birthdayAge,
        birthdayDate: celebrationDate,
        deliveryDate: deliveryDate,
        deliveryTime: deliveryTime,
        customCakeMessage: birthdayMessage,
        cakeTheme: cakeTheme,
        additionalInstructions: specialInstructions,
        customization: buildCustomizationSummary(),
      };
      executeBuyNow(selectedBaseCake, navigate, isAuthenticated, buyNowOptions);
    }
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
    setSelectedCardWeights((prev) => ({ ...prev, [productId]: weight }));
  };

  const handleQuantityChange = (productId, delta) => {
    setQuantities((prev) => {
      const current = prev[productId] || 1;
      const updated = Math.max(1, current + delta);
      return { ...prev, [productId]: updated };
    });
  };

  const getAdjustedPrice = (basePrice, weight) => {
    if (weight === '1kg') return Math.round(basePrice * 1.7);
    if (weight === '2kg') return Math.round(basePrice * 3.1);
    return basePrice; // 500g default
  };

  const filteredCakes = birthdayCakesData
    .filter((cake) => {
      const matchesPrice = cake.price <= maxPrice;
      const matchesRating = selectedMinRating === 0 || cake.rating >= selectedMinRating;
      const matchesWeight = selectedWeight === 'All' || true;
      return matchesPrice && matchesRating && matchesWeight;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'latest') return b.latest ? 1 : -1;
      if (sortBy === 'popularity') return b.reviewsCount - a.reviewsCount;
      return 0;
    });

  return (
    <div className="space-y-14 py-2">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-bakery px-6 py-3.5 text-sm font-bold text-cream shadow-2xl backdrop-blur-md animate-bounce dark:bg-amber-600">
          <FaCheck className="text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 🎂 Hero Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-black text-white shadow-2xl min-h-[460px] flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=1400&q=80"
          alt="Birthday Cakes Hero Banner"
          className="absolute inset-0 h-full w-full object-cover opacity-55 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40" />

        <div className="relative z-10 p-8 sm:p-14 max-w-3xl text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-400/40 bg-pink-500/20 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-pink-200 backdrop-blur-md">
            <FaBirthdayCake className="text-pink-300" /> Handcrafted Celebrations
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-white font-serif">
            🎂 Birthday Cakes
          </h1>
          <p className="text-base sm:text-lg leading-8 text-cream/90 font-light max-w-2xl mx-auto">
            Celebrate every birthday with delicious, freshly baked cakes made just for your special moments.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row pt-2">
            <a
              href="#personalize-your-cake"
              className="inline-flex items-center gap-2 rounded-full bg-pink-600 px-8 py-3.5 text-sm font-bold text-white shadow-xl transition-all duration-300 hover:bg-pink-500 hover:scale-105"
            >
              Personalize Your Cake 🎂
            </a>
            <a
              href="#birthday-cake-collection"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105"
            >
              Explore Collection
            </a>
          </div>
        </div>
      </div>

      {/* 🎉 Birthday Special Offer Banner */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#4a1324] via-[#6d1b37] to-[#2b0814] p-6 text-white shadow-[0_24px_80px_rgba(109,27,55,0.35)] sm:p-8 lg:p-10">
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-lg animate-pulse">
                <FaGift className="text-pink-700" /> 🎉 Birthday Special Offer
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-pink-100">
                Flat <span className="text-amber-300">20% OFF</span> on Selected Birthday Cakes!
              </h3>
              <p className="text-sm text-cream/90 leading-6 font-light">
                🎁 Get <strong>Free Birthday Candles & Greeting Card</strong> with every birthday cake order above <strong>₹999</strong>. Use promo code <span className="font-mono font-bold text-amber-300">BDAY20</span>.
              </p>
            </div>

            <button
              onClick={() => {
                showToast('Promo code BDAY20 applied! 20% OFF + Free Candles unlocked! 🕯️');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-8 py-3.5 text-xs font-bold text-black shadow-xl transition-all duration-300 hover:bg-white hover:scale-105"
            >
              Order Now & Claim 20% OFF
            </button>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl min-h-[260px]">
            <img
              src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1200&q=80"
              alt="Birthday Special Offer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/60 backdrop-blur-md p-3 text-center border border-white/20">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                🕯️ Free Birthday Candles Pack Included
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 🎂 Personalize Your Cake Section */}
      <div
        id="personalize-your-cake"
        className="rounded-[2.5rem] border border-pink-300/30 bg-gradient-to-br from-white via-pink-50/20 to-white p-6 shadow-xl dark:bg-[#1f1915] dark:border-white/10 sm:p-10 space-y-8"
      >
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-pink-700 dark:bg-pink-900/40 dark:text-pink-300">
            <FaBirthdayCake /> Custom Design Studio
          </span>
          <h2 className="text-3xl font-extrabold text-bakery dark:text-cream font-serif sm:text-4xl">
            🎂 Personalize Your Cake
          </h2>
          <p className="text-xs sm:text-sm text-bakery/75 dark:text-slate-300">
            Customize every detail of your birthday cake and watch your live cake preview update instantly!
          </p>
        </div>

        {/* Validation Error Alert */}
        {validationError && (
          <div className="max-w-3xl mx-auto rounded-2xl bg-rose-50 border border-rose-300 p-4 text-xs font-bold text-rose-700 shadow-sm animate-bounce dark:bg-rose-950/60 dark:border-rose-700 dark:text-rose-200 flex items-center gap-2">
            <span>⚠️ {validationError}</span>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          {/* Customization Form */}
          <div className="space-y-6 rounded-3xl bg-white p-6 shadow-md dark:bg-[#1d1915] border border-bakery/10 dark:border-white/10">
            <h3 className="text-lg font-bold text-bakery dark:text-cream border-b border-bakery/10 pb-3 flex items-center gap-2">
              <span className="text-pink-600">1.</span> Enter Birthday & Delivery Details
            </h3>

            {/* Select Base Cake */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                🎂 Selected Cake Design:
              </label>
              <select
                value={selectedBaseCakeId}
                onChange={(e) => setSelectedBaseCakeId(e.target.value)}
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs font-bold text-bakery outline-none transition focus:border-pink-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
              >
                {birthdayCakesData.map((cake) => (
                  <option key={cake.id} value={cake.id}>
                    {cake.name} (Base ₹{cake.price})
                  </option>
                ))}
              </select>
            </div>

            {/* Customer Name & Birthday Age */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                  👤 Birthday Person's Name <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Enter Birthday Person's Name"
                  required
                  className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs text-bakery outline-none transition focus:border-pink-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                  🎈 Birthday Age <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  value={birthdayAge}
                  onChange={(e) => {
                    setBirthdayAge(e.target.value);
                    if (validationError) setValidationError('');
                  }}
                  placeholder="e.g. 7th, 18th, 25th, 50th"
                  required
                  className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs text-bakery outline-none transition focus:border-pink-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15"
                />
              </div>
            </div>

            {/* Birthday Date & Delivery Date */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                  📅 Birthday Date <span className="text-rose-600">*</span>
                </label>
                <input
                  type="date"
                  value={celebrationDate}
                  onChange={(e) => {
                    setCelebrationDate(e.target.value);
                    if (validationError) setValidationError('');
                  }}
                  required
                  className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs font-semibold text-bakery outline-none transition focus:border-pink-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                  🕐 Delivery Date <span className="text-rose-600">*</span>
                </label>
                <input
                  type="date"
                  min={todayDateStr}
                  value={deliveryDate}
                  onChange={(e) => {
                    setDeliveryDate(e.target.value);
                    if (validationError) setValidationError('');
                  }}
                  required
                  className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs font-semibold text-bakery outline-none transition focus:border-pink-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
                />
              </div>
            </div>

            {/* Preferred Delivery Time */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                🕐 Preferred Delivery Time:
              </label>
              <select
                value={deliveryTime}
                onChange={(e) => setDeliveryTime(e.target.value)}
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs font-bold text-bakery outline-none transition focus:border-pink-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
              >
                <option value="10:00 AM - 1:00 PM">🌅 Morning (10:00 AM - 1:00 PM)</option>
                <option value="1:00 PM - 4:00 PM">☀️ Afternoon (1:00 PM - 4:00 PM)</option>
                <option value="4:00 PM - 7:00 PM">🌆 Evening (4:00 PM - 7:00 PM)</option>
                <option value="7:00 PM - 10:00 PM">🌙 Night (7:00 PM - 10:00 PM)</option>
              </select>
            </div>

            {/* Custom Cake Message */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                  💌 Custom Cake Message:
                </label>
                <span className="text-[10px] text-bakery/60 dark:text-slate-400">
                  {birthdayMessage.length}/50 chars
                </span>
              </div>
              <textarea
                value={birthdayMessage}
                onChange={(e) => setBirthdayMessage(e.target.value.slice(0, 50))}
                placeholder="Example: Happy 25th Birthday Akash!"
                rows={2}
                maxLength={50}
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs text-bakery outline-none transition focus:border-pink-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 resize-none"
              />
            </div>

            {/* Cake Flavor Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                🍰 Cake Flavor <span className="text-rose-600">*</span>:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  'Chocolate',
                  'Vanilla',
                  'Red Velvet',
                  'Butterscotch',
                  'Strawberry',
                  'Black Forest',
                ].map((flv) => (
                  <button
                    key={flv}
                    type="button"
                    onClick={() => {
                      setCakeFlavor(flv);
                      if (validationError) setValidationError('');
                    }}
                    className={`rounded-2xl py-2 px-3 text-xs font-bold transition border ${
                      cakeFlavor === flv
                        ? 'border-pink-600 bg-pink-50 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300'
                        : 'border-bakery/15 bg-cream/30 text-bakery dark:bg-[#251f1a] dark:text-cream dark:border-white/15'
                    }`}
                  >
                    {flv}
                  </button>
                ))}
              </div>
            </div>

            {/* Cake Size / Weight Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                📏 Cake Size / Weight <span className="text-rose-600">*</span>:
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['500g', '1kg', '2kg', '3kg'].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => {
                      setCakeWeight(w);
                      if (validationError) setValidationError('');
                    }}
                    className={`rounded-2xl py-2.5 text-xs font-bold transition shadow-sm ${
                      cakeWeight === w
                        ? 'bg-pink-600 text-white ring-2 ring-pink-400'
                        : 'bg-cream/60 text-bakery hover:bg-cream dark:bg-[#251f1a] dark:text-cream'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            {/* Cake Theme Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                🎨 Cake Theme:
              </label>
              <select
                value={cakeTheme}
                onChange={(e) => setCakeTheme(e.target.value)}
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs font-bold text-bakery outline-none transition focus:border-pink-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
              >
                <option value="Superhero">🦸 Superhero</option>
                <option value="Princess">👑 Princess</option>
                <option value="Cartoon">🎨 Cartoon</option>
                <option value="Floral">🌸 Floral</option>
                <option value="Elegant">✨ Elegant</option>
                <option value="Custom Theme">🎁 Custom Theme</option>
              </select>
            </div>

            {/* Candles & Accessories Option */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                🕯️ Birthday Candles & Accessories:
              </label>
              <select
                value={candleOption}
                onChange={(e) => setCandleOption(e.target.value)}
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs font-bold text-bakery outline-none transition focus:border-pink-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
              >
                <option value="Standard Candles 🕯️ (Free)">Standard Birthday Candles 🕯️ (Free)</option>
                <option value="Number Candles 🔢 (+₹30)">Number Candles 🔢 (+₹30)</option>
                <option value="Magic Sparkler Candles 🎆 (+₹50)">Magic Sparkler Candles 🎆 (+₹50)</option>
                <option value="No Candles 🚫">No Candles 🚫</option>
              </select>
            </div>

            {/* Additional Instructions */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                📝 Additional Instructions (Optional):
              </label>
              <input
                type="text"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="e.g. 100% Eggless, Less Sugar, Add Choco Chips"
                className="w-full rounded-2xl border border-bakery/15 bg-cream/30 px-4 py-3 text-xs text-bakery outline-none transition focus:border-pink-600 focus:bg-white dark:bg-[#251f1a] dark:text-cream dark:border-white/15"
              />
            </div>
          </div>

          {/* Real-Time Live Order Summary Card */}
          <div className="sticky top-24 space-y-4 rounded-3xl bg-white p-6 shadow-2xl dark:bg-[#1d1915] border border-pink-300/40">
            <div className="flex items-center justify-between border-b border-bakery/10 pb-3">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-pink-600 dark:text-pink-400 flex items-center gap-1.5">
                📋 Live Order Summary
              </span>
              <span className="rounded-full bg-pink-100 px-3 py-1 text-[10px] font-bold text-pink-700 dark:bg-pink-900/40 dark:text-pink-300">
                Instant Updates
              </span>
            </div>

            {/* Cake Image with Overlay */}
            <div className="relative h-56 overflow-hidden rounded-2xl shadow-inner">
              <img
                src={selectedBaseCake.image}
                alt={selectedBaseCake.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              <span className="absolute top-3 left-3 rounded-full bg-pink-600 px-3 py-1 text-[11px] font-bold text-white shadow-md">
                🎨 {cakeTheme}
              </span>

              <span className="absolute top-3 right-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-bold text-amber-300 border border-white/20">
                📏 {cakeWeight}
              </span>

              <div className="absolute bottom-3 left-3 right-3 text-center rounded-xl bg-black/70 backdrop-blur-md p-2 border border-pink-400/40 space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-pink-300 block">
                  Written on Icing:
                </span>
                <p className="text-xs font-bold text-white italic truncate">
                  "{birthdayMessage || `Happy Birthday ${customerName || 'Person'}!`}"
                </p>
              </div>
            </div>

            {/* Complete Order Summary List */}
            <div className="space-y-2 rounded-2xl bg-cream/40 p-4 text-xs dark:bg-[#251f1a]">
              <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                <span className="text-bakery/70 dark:text-slate-400">🎂 Cake Name:</span>
                <span className="font-bold text-bakery dark:text-cream">{selectedBaseCake.name}</span>
              </div>

              <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                <span className="text-bakery/70 dark:text-slate-400">🍰 Flavor:</span>
                <span className="font-bold text-pink-600 dark:text-pink-400">{cakeFlavor}</span>
              </div>

              <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                <span className="text-bakery/70 dark:text-slate-400">📏 Size:</span>
                <span className="font-bold text-bakery dark:text-cream">{cakeWeight}</span>
              </div>

              <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                <span className="text-bakery/70 dark:text-slate-400">👤 Birthday Person:</span>
                <span className="font-bold text-bakery dark:text-cream">
                  {customerName ? `${customerName} (${birthdayAge || 'N/A'})` : <span className="text-rose-500 italic">Required</span>}
                </span>
              </div>

              <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                <span className="text-bakery/70 dark:text-slate-400">📅 Birthday Date:</span>
                <span className="font-bold text-bakery dark:text-cream">
                  {celebrationDate || <span className="text-rose-500 italic">Required</span>}
                </span>
              </div>

              <div className="flex justify-between items-center border-b border-bakery/10 pb-1.5">
                <span className="text-bakery/70 dark:text-slate-400">🕐 Delivery Date & Time:</span>
                <span className="font-bold text-bakery dark:text-cream text-right">
                  {deliveryDate} ({deliveryTime})
                </span>
              </div>

              <div className="pt-2 space-y-1.5 border-t border-bakery/10">
                <div className="flex justify-between text-bakery/80 dark:text-slate-300">
                  <span>Product Base Price:</span>
                  <span>₹{baseProductPrice}</span>
                </div>
                <div className="flex justify-between text-bakery/80 dark:text-slate-300">
                  <span>Customization Charges:</span>
                  <span>₹{customizationCharges}</span>
                </div>
                <div className="flex justify-between text-bakery/80 dark:text-slate-300">
                  <span>Delivery Charge:</span>
                  <span className={deliveryCharge === 0 ? 'text-emerald-600 font-bold' : ''}>
                    {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                  </span>
                </div>
                <div className="flex justify-between text-bakery/80 dark:text-slate-300">
                  <span>Discount:</span>
                  <span className="text-emerald-600 font-bold">₹{discountAmount}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-bakery/15">
                  <span className="text-sm font-extrabold text-bakery dark:text-cream">Final Total:</span>
                  <span className="text-2xl font-black text-cocoa dark:text-amber-300">
                    ₹{finalTotalAmount}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons: Prominent ⚡ Buy Now Button */}
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handlePersonalizedBuyNow}
                className="w-full rounded-full bg-gradient-to-r from-pink-600 via-rose-600 to-amber-600 py-3.5 text-sm font-black uppercase tracking-wider text-white shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl flex items-center justify-center gap-2"
              >
                <FaBolt className="text-amber-300 animate-pulse text-base" /> ⚡ Buy Now
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handlePersonalizedAddToCart}
                  className="rounded-full bg-bakery py-2.5 text-xs font-bold text-cream shadow-md transition hover:bg-[#32231b] dark:bg-amber-600 dark:hover:bg-amber-500 flex items-center justify-center gap-1.5"
                >
                  <FaShoppingBag className="text-xs" /> Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() =>
                    toggleWishlist(
                      selectedBaseCake.id,
                      `${customerName ? customerName + "'s " : ''}${cakeFlavor} Cake`
                    )
                  }
                  className="rounded-full border border-pink-400/40 bg-pink-50 py-2.5 text-xs font-bold text-pink-700 transition hover:bg-pink-100 dark:bg-pink-950/40 dark:text-pink-300"
                >
                  <FaHeart className="inline mr-1 text-xs text-pink-600" /> Wishlist
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div id="birthday-cake-collection" className="rounded-[2rem] border border-bakery/10 bg-white p-6 shadow-soft dark:bg-[#1d1915] dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Filter by Price */}
          <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
            <FaFilter className="text-cocoa" /> Max Price:
            <input
              type="range"
              min="600"
              max="1600"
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
              value={selectedWeight}
              onChange={(e) => setSelectedWeight(e.target.value)}
              className="rounded-full border border-bakery/15 bg-cream/70 px-3.5 py-2 text-xs font-bold text-bakery outline-none dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
            >
              <option value="All">All Weights</option>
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
              <option value="price-low">Sort by Price: Low to High</option>
              <option value="price-high">Sort by Price: High to Low</option>
              <option value="latest">Sort by Latest</option>
            </select>
          </div>
        </div>
      </div>

      {/* Birthday Cake Collection Grid: Desktop 4 / Tablet 2 / Mobile 1 */}
      {filteredCakes.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-bakery/20 bg-white p-12 text-center dark:bg-[#1d1915]">
          <p className="text-lg font-bold text-bakery dark:text-cream">No birthday cakes match your filter criteria!</p>
          <button
            onClick={() => {
              setMaxPrice(1600);
              setSelectedWeight('All');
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
            const currentWeight = selectedCardWeights[product.id] || '500g';
            const currentQty = quantities[product.id] || 1;
            const isWishlisted = wishlist.includes(product.id);
            const calculatedPrice = getAdjustedPrice(product.price, currentWeight);

            return (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-bakery/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
              >
                <div>
                  {/* Large HD Image Container */}
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                    {/* Best Seller Badge */}
                    {product.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-amber-500 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-black shadow-md">
                        ⭐ {product.badge}
                      </span>
                    )}

                    {/* Freshly Baked Badge */}
                    <div className="absolute left-3 bottom-3 flex flex-wrap gap-1">
                      <span className="rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                        🌿 Freshly Baked
                      </span>
                    </div>

                    {/* Quick Action Overlay Buttons */}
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

                  {/* Card Body Details */}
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
                          ₹{calculatedPrice}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-bakery/50 line-through dark:text-slate-400">
                            ₹{getAdjustedPrice(product.originalPrice, currentWeight)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Weight Options Selector (500g, 1kg, 2kg) */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Weight Option:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {['500g', '1kg', '2kg'].map((wt) => (
                          <button
                            key={wt}
                            onClick={() => handleCardWeightChange(product.id, wt)}
                            className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                              currentWeight === wt
                                ? 'bg-bakery text-cream shadow-sm dark:bg-amber-600'
                                : 'bg-cream/60 text-bakery/80 hover:bg-bakery/10 dark:bg-[#2b2018] dark:text-cream/80'
                            }`}
                          >
                            {wt}
                          </button>
                        ))}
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

                {/* Add to Cart & Buy Now Action Buttons */}
                <div className="p-5 pt-0 space-y-2 mt-3">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        const finalPrice = getAdjustedPrice(product.price, currentWeight);
                        addToCart({
                          _id: product.id,
                          name: product.name,
                          price: finalPrice,
                          image: product.image,
                          size: currentWeight,
                          quantity: currentQty,
                          category: 'Birthday Cakes',
                        });
                        showToast(`Added ${currentQty} x ${product.shortName} (${currentWeight}) to Cart! 🛒`);
                      }}
                      className="rounded-full border border-bakery/20 bg-white py-2.5 text-xs font-bold text-bakery transition hover:bg-cream dark:bg-[#251f1a] dark:text-cream dark:hover:bg-cream/20"
                    >
                      <FaShoppingBag className="inline mr-1 text-[10px]" /> Cart
                    </button>
                    <button
                      onClick={() => {
                        const finalPrice = getAdjustedPrice(product.price, currentWeight);
                        if (customerName.trim() && celebrationDate) {
                          const buyNowOptions = {
                            name: `🎂 Personalized ${product.shortName} (${customerName}${birthdayAge ? ` - ${birthdayAge}` : ''})`,
                            size: currentWeight,
                            quantity: currentQty,
                            price: finalPrice,
                            category: 'Birthday Cakes',
                            customization: buildCustomizationSummary(),
                          };
                          executeBuyNow(product, navigate, isAuthenticated, buyNowOptions);
                        } else {
                          setSelectedBaseCakeId(product.id);
                          const el = document.getElementById('personalize-your-cake');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                          showToast(`Selected ${product.shortName}! Please enter Birthday Person's Name & Date above, then click Buy Now 🎂`);
                        }
                      }}
                      className="rounded-full bg-pink-600 py-2.5 text-xs font-bold text-white text-center transition hover:bg-pink-500 shadow-md"
                    >
                      <FaBolt className="inline mr-1 text-[10px]" /> Buy Now
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedBaseCakeId(product.id);
                      setCakeWeight(currentWeight);
                      const el = document.getElementById('personalize-your-cake');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                      showToast(`Opened Personalize Studio for ${product.shortName}! 🎂`);
                    }}
                    className="w-full rounded-full border border-pink-400/40 bg-pink-50 py-1.5 text-[11px] font-bold text-pink-700 transition hover:bg-pink-100 dark:bg-pink-950/40 dark:text-pink-300"
                  >
                    ✨ Personalize This Cake 🎂
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Customer Reviews Section */}
      <div className="space-y-6 rounded-[2.5rem] bg-cream/60 p-6 shadow-soft dark:bg-[#2b1f1a]/80 sm:p-10">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-cocoa dark:text-amber-300">
            Real Customer Words
          </span>
          <h3 className="text-3xl font-bold text-bakery dark:text-cream">Customer Reviews</h3>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {customerReviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-bakery/10 bg-white p-6 shadow-sm dark:bg-[#1d1915] dark:border-white/10 space-y-3"
            >
              <div className="flex items-center gap-3">
                <img src={rev.image} alt={rev.name} className="h-12 w-12 rounded-full object-cover shadow-sm" />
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

      {/* Bakery Footer Section */}
      <div className="rounded-[2.5rem] bg-[#1d1511] p-8 text-cream shadow-2xl space-y-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <FaBirthdayCake className="text-amber-400" /> Akash Sweets Birthday Cakes
            </h4>
            <p className="text-xs text-cream/70 leading-5">
              Handcrafted artisan birthday cakes baked daily with premium chocolate, fresh fruits, and 100% natural ingredients.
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
              <FaMapMarkerAlt className="text-amber-400" /> 123 Sweet Avenue, Cake District, City Center
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaPhoneAlt className="text-amber-400" /> +91 98765 12345
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaEnvelope className="text-amber-400" /> birthday@akashsweets.com
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Opening Hours</h4>
            <p className="text-xs text-cream/70">Monday - Sunday: 8:00 AM – 10:30 PM</p>
            <p className="text-xs text-emerald-400 font-semibold">Same Day Birthday Delivery Available</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter Subscription</h4>
            <p className="text-xs text-cream/70">Subscribe for special birthday discounts & seasonal offer updates.</p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="w-full rounded-full bg-white/10 px-4 py-2 text-xs text-cream outline-none border border-white/20"
              />
              <button
                onClick={() => showToast('Subscribed to Birthday Offers Newsletter! 🎉')}
                className="rounded-full bg-amber-500 p-2.5 text-black hover:bg-white"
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
          <div className="relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-2xl dark:bg-[#1f1a16] border border-bakery/10 dark:border-white/10 md:p-8">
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
                  <h3 className="text-2xl font-bold text-bakery dark:text-cream">
                    {quickViewProduct.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-amber-500 font-bold">
                    <FaStar />
                    <span>{quickViewProduct.rating} ({quickViewProduct.reviewsCount} reviews)</span>
                  </div>
                  <p className="text-xs leading-6 text-bakery/75 dark:text-slate-300">
                    {quickViewProduct.description}
                  </p>
                  <div className="flex items-center gap-2 pt-2">
                    <span className="rounded-full bg-emerald-600/10 px-3 py-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      🌿 Freshly Baked Guarantee
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-cocoa dark:text-amber-300">
                      ₹{quickViewProduct.price}
                    </span>
                    {quickViewProduct.originalPrice && (
                      <span className="text-sm text-bakery/50 line-through dark:text-slate-400">
                        ₹{quickViewProduct.originalPrice}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      showToast(`Added ${quickViewProduct.name} to Cart! 🛒`);
                      setQuickViewProduct(null);
                    }}
                    className="w-full rounded-full bg-bakery py-3 text-xs font-bold uppercase tracking-wider text-cream transition hover:bg-[#32231b] shadow-lg dark:bg-amber-600 dark:hover:bg-amber-500"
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

export default BirthdayCakesPage;
