import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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
  FaClock,
  FaShippingFast,
  FaRegSmile,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
  FaInstagram,
  FaFacebook,
  FaPinterest,
} from 'react-icons/fa';
import { GiCupcake, GiSparkles } from 'react-icons/gi';

export const diwaliCakesData = [
  {
    id: 'diwali-1',
    name: '🪔 Traditional Diwali Cake',
    shortName: 'Traditional Diwali Cake',
    originalPrice: 1099,
    price: 899,
    rating: 4.9,
    reviewsCount: 520,
    badge: 'Diwali Special',
    popular: true,
    description: 'Festive saffron cardamom sponge layered with rich cream, garnished with golden edible leaf and roasted pistachios.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'diwali-2',
    name: '✨ Golden Celebration Cake',
    shortName: 'Golden Celebration Cake',
    originalPrice: 1499,
    price: 1199,
    rating: 5.0,
    reviewsCount: 680,
    badge: 'Diwali Special',
    popular: true,
    description: 'Sparkling golden shimmer vanilla sponge layered with Belgian white chocolate ganache and honey roasted almonds.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'diwali-3',
    name: '🌼 Rangoli Theme Cake',
    shortName: 'Rangoli Theme Cake',
    originalPrice: 1799,
    price: 1499,
    rating: 5.0,
    reviewsCount: 610,
    badge: 'Diwali Special',
    popular: true,
    description: 'Artistic multi-colored rangoli rosette piped cake with wild berry sponge and edible gold dust accents.',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'diwali-4',
    name: '🪔 Diya Designer Cake',
    shortName: 'Diya Designer Cake',
    originalPrice: 1999,
    price: 1699,
    rating: 5.0,
    reviewsCount: 740,
    badge: 'Diwali Special',
    popular: true,
    description: 'Signature hand-sculpted chocolate diya toppers with glowing golden flame detail on 70% dark Belgian cocoa sponge.',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'diwali-5',
    name: '🎁 Dry Fruit Festival Cake',
    shortName: 'Dry Fruit Festival Cake',
    originalPrice: 1599,
    price: 1299,
    rating: 4.9,
    reviewsCount: 490,
    badge: 'Diwali Special',
    popular: false,
    description: 'Royal festive cake packed with roasted almonds, cashew truffles, seedless raisins, and organic honey glaze.',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'diwali-6',
    name: '🥜 Kaju & Pistachio Delight Cake',
    shortName: 'Kaju & Pistachio Delight Cake',
    originalPrice: 1899,
    price: 1599,
    rating: 5.0,
    reviewsCount: 580,
    badge: 'Diwali Special',
    popular: true,
    description: 'Premium silver-leaf coated Kaju Katli cream cake garnished with crushed Iranian pistachios and saffron cream.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
  },
];

const customerReviews = [
  {
    id: 1,
    name: 'Ananya & Vikram Singhania',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/28.jpg',
    text: 'Ordered the Premium Diwali Gift Cake Box for family gifting. The packaging was royal, and the Saffron Cardamom Celebration Cake was mouthwatering!',
  },
  {
    id: 2,
    name: 'Rajesh Mehta',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/46.jpg',
    text: 'Superb discounts on Diwali cakes! Delivered fresh with complimentary greeting card and festive diyas.',
  },
  {
    id: 3,
    name: 'Pooja Agarwal',
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/women/52.jpg',
    text: 'The Kaju Delight Cake was the star of our Diwali party. Melt-in-your-mouth texture with rich nuts!',
  },
];

const getMidnightCountdown = () => {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight.getTime() - now.getTime();
  if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0 };
  return {
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const DiwaliOffersPage = () => {
  const [timeLeft, setTimeLeft] = useState(getMidnightCountdown);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWeight, setSelectedWeight] = useState({});
  const [quantities, setQuantities] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getMidnightCountdown()), 1000);
    return () => clearInterval(timer);
  }, []);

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

  const handleWeightChange = (productId, weight) => {
    setSelectedWeight((prev) => ({ ...prev, [productId]: weight }));
  };

  const getMultiplier = (w) => {
    if (w === '1kg') return 1.8;
    if (w === '2kg') return 3.4;
    return 1;
  };

  const filteredCakes = diwaliCakesData.filter((cake) =>
    cake.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cake.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-16 py-2">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-amber-600 px-6 py-3.5 text-sm font-bold text-white shadow-2xl backdrop-blur-md animate-bounce border border-amber-300/40">
          <FaCheck className="text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 🪔 Festive Background Ambient Lights & Diyas */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-20">
        <div className="absolute top-10 left-10 text-amber-400 text-4xl animate-pulse">🪔</div>
        <div className="absolute top-40 right-20 text-orange-400 text-3xl animate-bounce">✨</div>
        <div className="absolute bottom-20 left-1/4 text-yellow-400 text-4xl animate-pulse">🎆</div>
        <div className="absolute top-1/2 right-10 text-amber-300 text-3xl animate-bounce">🪔</div>
      </div>

      {/* 🪔 Hero Section with Traditional Diya & Golden Light Theme */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#220404] text-white shadow-[0_25px_70px_rgba(217,119,6,0.35)] min-h-[520px] lg:min-h-[560px] flex items-center border border-amber-500/40 p-6 sm:p-10 lg:p-14">
        {/* Full-Width HD Festive Background */}
        <img
          src="https://images.unsplash.com/photo-1576867757603-05b134ebc379?auto=format&fit=crop&w=2000&q=80"
          alt="Diwali Festive Background with Glowing Diyas and Lights"
          className="absolute inset-0 h-full w-full object-cover opacity-50 scale-105 transition-transform duration-1000 ease-out hover:scale-110 filter brightness-95 contrast-110"
        />

        {/* Dark Golden & Warm Orange Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#210502]/95 via-[#4a1005]/85 to-[#1a0302]/75 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-400/25 via-orange-600/15 to-transparent pointer-events-none" />

        {/* Decorative Floating Festive Elements (Diyas, Sparkles, Flowers, Rangoli, Particles, Gifts) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <span className="absolute top-8 left-10 text-3xl text-amber-400 animate-pulse drop-shadow-[0_0_15px_rgba(245,158,11,0.9)]">🪔</span>
          <span className="absolute top-1/4 left-1/3 text-2xl text-orange-400 animate-bounce duration-1000">🌼</span>
          <span className="absolute bottom-12 left-12 text-3xl text-yellow-400 animate-pulse duration-700">🎆</span>
          <span className="absolute top-12 right-1/3 text-xl text-amber-300 animate-pulse">🎨</span>
          <span className="absolute bottom-16 right-1/4 text-2xl text-amber-400 animate-bounce duration-1000">✨</span>
          <span className="absolute top-1/2 left-8 text-2xl text-yellow-300 animate-pulse">🎁</span>
          <span className="absolute bottom-10 right-12 text-3xl text-orange-300 animate-pulse">🎇</span>
        </div>

        {/* Hero Grid Container */}
        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column - Content (order-2 on mobile, order-1 on lg screens) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-950/60 px-5 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-amber-200 backdrop-blur-md shadow-lg">
              <GiSparkles className="text-amber-300 text-sm animate-spin duration-3000" /> 🪔 Festival of Lights Specials
            </span>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white font-serif leading-tight drop-shadow-xl">
              🪔 Diwali Special <span className="bg-gradient-to-r from-amber-200 via-orange-300 to-yellow-200 bg-clip-text text-transparent">Cake Offers</span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-amber-100/90 font-light max-w-xl mx-auto lg:mx-0 drop-shadow-sm">
              Celebrate the Festival of Lights with delicious cakes, festive sweets, exclusive discounts, and joyful celebrations.
            </p>

            {/* Action Glassmorphism Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#diwali-collection-grid"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-7 py-3.5 text-sm font-extrabold text-black shadow-[0_10px_30px_rgba(245,158,11,0.5)] transition-all duration-300 hover:from-amber-400 hover:to-orange-400 hover:scale-105 border border-amber-300/40"
              >
                🛒 Shop Now
              </a>
              <a
                href="#diwali-mega-sale"
                className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-7 py-3.5 text-sm font-extrabold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/30 hover:scale-105 border border-amber-200/40 shadow-lg"
              >
                🎁 Explore Offers
              </a>
            </div>
          </div>

          {/* Right Column - Large 4K Featured Traditional Diya Image (order-1 on mobile, order-2 on lg screens) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative order-1 lg:order-2">
            {/* Small Glowing Diyas & Sparkles Orbiting around the Main Diya Image */}
            <span className="absolute -top-5 -left-5 z-20 text-3xl animate-bounce text-amber-300 drop-shadow-[0_0_15px_rgba(251,191,36,0.9)]">🪔</span>
            <span className="absolute -bottom-5 -right-5 z-20 text-3xl animate-pulse text-orange-400 drop-shadow-[0_0_15px_rgba(249,115,22,0.9)]">🪔</span>
            <span className="absolute top-1/2 -right-6 z-20 text-2xl animate-spin duration-3000 text-yellow-300">✨</span>
            <span className="absolute -top-3 right-10 z-20 text-xl animate-pulse text-emerald-400">🌼</span>

            <div className="relative group max-w-sm sm:max-w-md lg:max-w-md w-full">
              {/* Soft Intense Golden, Flame & Emerald Rangoli Glow Backdrop Aura */}
              <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-r from-amber-400 via-orange-500 to-emerald-400 opacity-85 blur-2xl group-hover:opacity-100 transition duration-700 animate-pulse" />

              <div className="relative overflow-hidden rounded-[24px] border-2 border-amber-300/60 bg-amber-950/50 p-2 shadow-[0_0_60px_rgba(245,158,11,0.6)] backdrop-blur-md transition-all duration-500 hover:shadow-amber-400/70 hover:shadow-2xl">
                <div className="relative overflow-hidden rounded-[20px] aspect-[4/3] sm:aspect-square">
                  <img
                    src="/images/diwali_special_hero_diya.png"
                    alt="Traditional Diwali Glowing Diya Lamp with Rangoli and Marigold"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />

                  {/* Diya Floating Badge Overlay with Festive Colors */}
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/80 backdrop-blur-md p-3 text-center border border-amber-400/50 shadow-xl">
                    <span className="text-xs font-extrabold text-amber-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
                      🪔 Traditional Glowing Diya & Rangoli
                    </span>
                    <span className="block text-[11px] text-amber-200/90 font-light mt-0.5">
                      Auspicious flame with marigold garlands & green rangoli accents
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🎉 Diwali Special Cake Offers & Mega Sale Banner */}
      <div id="diwali-mega-sale" className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#4a0d0d] via-[#7a1818] to-[#2e0505] p-6 text-white shadow-[0_24px_80px_rgba(122,24,24,0.4)] sm:p-8 lg:p-10 border border-amber-400/30">
        {/* Ambient Floating Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
          <span className="absolute top-4 left-6 text-2xl text-amber-300 animate-pulse">🪔</span>
          <span className="absolute bottom-4 right-10 text-2xl text-orange-400 animate-bounce">🌼</span>
          <span className="absolute top-1/2 left-1/3 text-xl text-yellow-300 animate-spin duration-3000">✨</span>
          <span className="absolute bottom-8 left-10 text-2xl text-emerald-400 animate-pulse">🎨</span>
        </div>

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Column Content (order-2 on mobile, order-1 on lg screens) */}
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-lg animate-pulse">
                <FaGift className="text-amber-950" /> 🪔 Diwali Special Cake Offers
              </span>
              <span className="rounded-full bg-rose-600 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                Flat 20% to 50% OFF
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-amber-200 font-serif">
                Light Up Your Festival with Diwali Cakes & Sweet Treats! 🪔
              </h3>
              <p className="text-sm text-cream/90 font-light leading-relaxed">
                Handcrafted saffron cardamom sponges, dark chocolate truffle diyas, and authentic dry fruit luxury boxes baked fresh for Diwali!
              </p>
              <ul className="space-y-2 text-sm text-cream/90 font-light">
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🚚 <strong>Free Express Midnight Delivery</strong> on orders above <strong>₹999</strong>.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 💌 <strong>Free Custom Diwali Greeting Card</strong> included with every order.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🎁 <strong>Free Luxury Gift Box & Diyas</strong> on orders above <strong>₹2,000</strong>.
                </li>
              </ul>
            </div>

            {/* Countdown Box */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <FaClock /> Offer Ends In:
              </span>
              <div className="flex items-center gap-2 font-mono">
                <div className="flex flex-col items-center rounded-xl bg-black/50 px-3.5 py-1.5 border border-amber-400/30 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-cream/70">Hours</span>
                </div>
                <span className="text-amber-300 font-bold">:</span>
                <div className="flex flex-col items-center rounded-xl bg-black/50 px-3.5 py-1.5 border border-amber-400/30 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-cream/70">Mins</span>
                </div>
                <span className="text-amber-300 font-bold">:</span>
                <div className="flex flex-col items-center rounded-xl bg-black/50 px-3.5 py-1.5 border border-amber-400/30 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-cream/70">Secs</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                showToast('Applied Diwali Special Cake Offers Discount Coupon! 🪔');
              }}
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 px-8 py-3.5 text-xs font-extrabold text-black shadow-xl transition-all duration-300 hover:from-amber-300 hover:to-orange-400 hover:scale-105"
            >
              Shop Now & Claim Offers 🎂
            </button>
          </div>

          {/* Right Column HD Diwali Festival Image (order-1 on mobile, order-2 on lg screens) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative group max-w-sm sm:max-w-md lg:max-w-md w-full">
              {/* Soft Golden Glow Backdrop */}
              <div className="absolute -inset-2 rounded-[24px] bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-400 opacity-70 blur-xl group-hover:opacity-100 transition duration-500 animate-pulse" />

              <div className="relative overflow-hidden rounded-[20px] border-2 border-amber-300/50 bg-amber-950/40 p-2 shadow-[0_0_50px_rgba(245,158,11,0.5)] backdrop-blur-sm transition-all duration-500 hover:shadow-amber-400/70 hover:shadow-2xl">
                <div className="relative overflow-hidden rounded-[16px] aspect-[4/3] sm:aspect-square">
                  <img
                    src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80"
                    alt="Diwali Celebration Cake with Diyas, Flowers and Lights"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                  
                  {/* Floating Badge Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/80 backdrop-blur-md p-3 text-center border border-amber-400/50 shadow-xl">
                    <span className="text-xs font-extrabold text-amber-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
                      🪔 Diwali Celebration Cake & Diyas
                    </span>
                    <span className="block text-[11px] text-amber-200/90 font-light mt-0.5">
                      Handcrafted cake with glowing diyas, marigold flowers & golden sprinkles
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Title */}
      <div id="diwali-collection-grid" className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-600 dark:text-amber-400">
              🪔 Festival of Lights Specials
            </span>
            <h2 className="text-3xl font-extrabold text-bakery dark:text-cream font-serif">Diwali Special Cakes</h2>
          </div>
        </div>

        {/* 🎂 Diwali Cake Collection Grid */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCakes.map((product) => {
            const currentWeight = selectedWeight[product.id] || '500g';
            const multiplier = getMultiplier(currentWeight);
            const calculatedPrice = Math.round(product.price * multiplier);
            const calculatedOrigPrice = Math.round(product.originalPrice * multiplier);
            const currentQty = quantities[product.id] || 1;
            const isWishlisted = wishlist.includes(product.id);

            return (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-amber-400/30 bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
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

                    {/* Diwali Special Badge */}
                    {product.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-rose-600 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                        🏷️ {product.badge}
                      </span>
                    )}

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
                        onClick={() => setQuickViewProduct({ ...product, calculatedPrice, calculatedOrigPrice, currentWeight })}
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
                      <h3 className="text-lg font-bold text-bakery dark:text-cream group-hover:text-amber-600 transition-colors">
                        {product.name}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 text-amber-500 font-bold">
                        <FaStar />
                        <span>{product.rating} ({product.reviewsCount})</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Diwali Festive Bake
                      </span>
                    </div>

                    <p className="text-xs leading-5 text-bakery/75 dark:text-slate-300 line-clamp-2">
                      {product.description}
                    </p>

                    {/* Weight Selection Controls */}
                    <div className="space-y-1 pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Select Weight:
                      </span>
                      <div className="flex gap-2">
                        {['500g', '1kg', '2kg'].map((w) => (
                          <button
                            key={w}
                            onClick={() => handleWeightChange(product.id, w)}
                            className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                              currentWeight === w
                                ? 'bg-amber-500 text-black shadow-md'
                                : 'bg-cream/60 text-bakery hover:bg-cream dark:bg-[#2b2018] dark:text-cream'
                            }`}
                          >
                            {w}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Price Display */}
                    <div className="flex items-baseline justify-between pt-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-extrabold text-amber-600 dark:text-amber-300">
                          ₹{calculatedPrice}
                        </span>
                        <span className="text-xs text-bakery/50 line-through dark:text-slate-400">
                          ₹{calculatedOrigPrice}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                        Save ₹{calculatedOrigPrice - calculatedPrice}
                      </span>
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
                    onClick={() =>
                      showToast(`Added ${currentQty} x ${product.shortName} (${currentWeight}) to Cart! 🛒`)
                    }
                    className="rounded-full border border-bakery/20 bg-white py-2.5 text-xs font-bold text-bakery transition hover:bg-cream dark:bg-[#251f1a] dark:text-cream dark:hover:bg-cream/20"
                  >
                    <FaShoppingBag className="inline mr-1 text-[10px]" /> Cart
                  </button>
                  <button
                    onClick={() =>
                      showToast(`Redirecting to checkout for ${product.shortName} ⚡`)
                    }
                    className="rounded-full bg-amber-500 py-2.5 text-xs font-bold text-black text-center transition hover:bg-amber-400 shadow-md"
                  >
                    <FaBolt className="inline mr-1 text-[10px]" /> Buy Now
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* 🪔 Special Diwali Offer Banner – Diwali Mega Sale */}
      <div id="diwali-mega-sale" className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#4a0d0d] via-[#7a1818] to-[#2e0505] p-6 text-white shadow-[0_24px_80px_rgba(122,24,24,0.4)] sm:p-8 lg:p-10 border border-amber-400/30">
        {/* Ambient Floating Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
          <span className="absolute top-4 left-6 text-2xl text-amber-300 animate-pulse">🪔</span>
          <span className="absolute bottom-4 right-10 text-2xl text-orange-400 animate-bounce">🌼</span>
          <span className="absolute top-1/2 left-1/3 text-xl text-yellow-300 animate-spin duration-3000">✨</span>
          <span className="absolute bottom-8 left-10 text-2xl text-emerald-400 animate-pulse">🎨</span>
        </div>

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Column Content */}
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-lg animate-pulse">
                <FaGift className="text-amber-950" /> 🎉 Diwali Mega Sale
              </span>
              <span className="rounded-full bg-rose-600 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                🪔 Flat 30% OFF
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-amber-200 font-serif">
                Special Diwali Offers & Mega Savings! 🪔
              </h3>
              <ul className="space-y-2 text-sm text-cream/90 font-light">
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🪔 <strong>Flat 30% OFF</strong> on selected Diwali cakes.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🚚 <strong>Free Delivery</strong> on orders above <strong>₹999</strong>.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> 🎁 <strong>Free Gift Box</strong> with every Diwali Cake order.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-400 text-xs" /> ⏰ <strong>Limited Time Festival Offer</strong> — claim before sale ends!
                </li>
              </ul>
            </div>

            {/* Countdown Box */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <FaClock /> Sale Ends In:
              </span>
              <div className="flex items-center gap-2 font-mono">
                <div className="flex flex-col items-center rounded-xl bg-black/50 px-3.5 py-1.5 border border-amber-400/30 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-cream/70">Hours</span>
                </div>
                <span className="text-amber-300 font-bold">:</span>
                <div className="flex flex-col items-center rounded-xl bg-black/50 px-3.5 py-1.5 border border-amber-400/30 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-cream/70">Mins</span>
                </div>
                <span className="text-amber-300 font-bold">:</span>
                <div className="flex flex-col items-center rounded-xl bg-black/50 px-3.5 py-1.5 border border-amber-400/30 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-cream/70">Secs</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#diwali-collection-grid"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 px-8 py-3.5 text-xs font-extrabold text-black shadow-xl transition-all duration-300 hover:from-amber-300 hover:to-orange-400 hover:scale-105"
              >
                🛒 Shop Now
              </a>
              <button
                onClick={() => {
                  showToast('Claimed Diwali Mega Sale 30% OFF Coupon! 🎁');
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-8 py-3.5 text-xs font-extrabold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/30 hover:scale-105 border border-amber-200/40 shadow-lg"
              >
                🎁 View Offers
              </button>
            </div>
          </div>

          {/* Right Column HD Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative group max-w-sm sm:max-w-md lg:max-w-md w-full">
              <div className="absolute -inset-2 rounded-[24px] bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-400 opacity-70 blur-xl group-hover:opacity-100 transition duration-500 animate-pulse" />

              <div className="relative overflow-hidden rounded-[20px] border-2 border-amber-300/50 bg-amber-950/40 p-2 shadow-[0_0_50px_rgba(245,158,11,0.5)] backdrop-blur-sm transition-all duration-500 hover:shadow-amber-400/70 hover:shadow-2xl">
                <div className="relative overflow-hidden rounded-[16px] aspect-[4/3] sm:aspect-square">
                  <img
                    src="/images/diwali_mega_sale_cake.png"
                    alt="Diwali Mega Sale Cake & Gift Box"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                  
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/80 backdrop-blur-md p-3 text-center border border-amber-400/50 shadow-xl">
                    <span className="text-xs font-extrabold text-amber-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
                      🪔 Flat 30% OFF & Free Gift Box
                    </span>
                    <span className="block text-[11px] text-amber-200/90 font-light mt-0.5">
                      Festive special discount code automatically applied
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <div className="space-y-6 rounded-[2.5rem] bg-cream/60 p-6 shadow-soft dark:bg-[#2b1f1a]/80 sm:p-10 border border-amber-300/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-600 dark:text-amber-400">
            Diwali Festive Guest Reviews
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

      {/* Bakery Footer Section */}
      <div className="rounded-[2.5rem] bg-[#1a0808] p-8 text-cream shadow-2xl space-y-8 border border-amber-400/20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <GiCupcake className="text-amber-400 text-xl" /> Akash Sweets Diwali Bakery
            </h4>
            <p className="text-xs text-cream/70 leading-5">
              Handcrafting festive Diwali saffron cakes, dry fruit brownies, and royal gift hampers with love and tradition.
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
              <FaMapMarkerAlt className="text-amber-400" /> 129 Festival Boulevard, Sweets Market, City Center
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaPhoneAlt className="text-amber-400" /> +91 98765 33333
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaEnvelope className="text-amber-400" /> diwali@akashsweets.com
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Business Hours</h4>
            <p className="text-xs text-cream/70">Monday - Sunday: 7:00 AM – 11:30 PM</p>
            <p className="text-xs text-amber-400 font-semibold">Special Express Midnight Delivery Available</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter Subscription</h4>
            <p className="text-xs text-cream/70">Subscribe for Diwali discount coupons & festival hamper early access.</p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="w-full rounded-full bg-white/10 px-4 py-2 text-xs text-cream outline-none border border-white/20"
              />
              <button
                onClick={() => showToast('Subscribed to Diwali Newsletter! 🪔')}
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
          <div className="relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-2xl dark:bg-[#1f1a16] border border-amber-400/30 md:p-8">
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
                      🪔 Diwali Special Edition
                    </span>
                    <span className="rounded-full bg-rose-600/10 px-3 py-1 text-[11px] font-bold text-rose-600 dark:text-rose-400">
                      ✨ Freshly Baked
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-amber-600 dark:text-amber-300">
                      ₹{quickViewProduct.calculatedPrice}
                    </span>
                    <span className="text-sm text-bakery/50 line-through dark:text-slate-400">
                      ₹{quickViewProduct.calculatedOrigPrice}
                    </span>
                  </div>

                  <button
                    onClick={() => {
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

export default DiwaliOffersPage;
