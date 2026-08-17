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
  FaCheck,
  FaPlus,
  FaMinus,
  FaGift,
  FaClock,
  FaSnowflake,
  FaBell,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
  FaInstagram,
  FaFacebook,
  FaPinterest,
} from 'react-icons/fa';
import { GiCupcake, GiSparkles } from 'react-icons/gi';

export const christmasCakesData = [
  {
    id: 'xmas-1',
    name: '🎄 Christmas Plum Cake',
    shortName: 'Christmas Plum Cake',
    originalPrice: 899,
    price: 699,
    rating: 5.0,
    reviewsCount: 650,
    badge: '22% OFF',
    popular: true,
    description: 'Traditional rich festive plum cake steeped with rum soaked raisins, dark cherries, candied peel, and aromatic spices.',
    image: 'https://images.unsplash.com/photo-1512058564366-c9e7ba1862e7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'xmas-2',
    name: '🍫 Chocolate Christmas Cake',
    shortName: 'Chocolate Christmas Cake',
    originalPrice: 1099,
    price: 879,
    rating: 4.9,
    reviewsCount: 510,
    badge: '20% OFF',
    popular: true,
    description: 'Rich dark Belgian chocolate sponge frosted with choc truffle glaze and decorated with sugar snowflakes and holly berries.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'xmas-3',
    name: '🍓 Strawberry Christmas Cake',
    shortName: 'Strawberry Christmas Cake',
    originalPrice: 999,
    price: 799,
    rating: 4.8,
    reviewsCount: 370,
    badge: '20% OFF',
    popular: false,
    description: 'Fresh berry infused vanilla sponge with blush pink strawberry whipped cream and white chocolate festive ornaments.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'xmas-4',
    name: '🍰 Red Velvet Christmas Cake',
    shortName: 'Red Velvet Christmas Cake',
    originalPrice: 1299,
    price: 999,
    rating: 5.0,
    reviewsCount: 590,
    badge: 'Holiday Special',
    popular: true,
    description: 'Crimson cocoa velvet sponge with cream cheese frosting, topped with fondant Christmas trees and golden pearls.',
    image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'xmas-5',
    name: '🎁 Christmas Designer Cake',
    shortName: 'Christmas Designer Cake',
    originalPrice: 1799,
    price: 1449,
    rating: 5.0,
    reviewsCount: 780,
    badge: 'Bestseller',
    popular: true,
    description: 'Custom 2-tier Christmas masterpiece cake featuring handcrafted Santa Claus, reindeer, and snow-dusted pines.',
    image: 'https://images.unsplash.com/photo-1543872084-c7bd3822856f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'xmas-6',
    name: '🍪 Christmas Dessert Gift Box',
    shortName: 'Christmas Dessert Gift Box',
    originalPrice: 1499,
    price: 1199,
    rating: 4.9,
    reviewsCount: 440,
    badge: 'Festive Box',
    popular: false,
    description: 'Festive holiday hamper with 1 Mini Plum Cake, 4 Gingerbread Cookies, 2 Chocolate Snowballs & 4 Macarons.',
    image: 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?auto=format&fit=crop&w=900&q=80',
  },
];

const customerReviews = [
  {
    id: 1,
    name: 'Sarah & Mark Johnson',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    text: 'The Christmas Plum Cake from Akash Sweets brought back childhood memories! Deeply rich, loaded with fruits and perfect spices.',
  },
  {
    id: 2,
    name: 'David Miller',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: 'The Christmas Designer Cake was the showstopper at our Christmas Eve party. Loved the free gift wrapping and greeting card!',
  },
  {
    id: 3,
    name: 'Neha Sharma',
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    text: 'Great discounts and super fast delivery. The Red Velvet Christmas Cake was moist and heavenly.',
  },
];

const relatedFestivalOffers = [
  {
    title: '🪔 Diwali Offers',
    subtitle: 'Flat 20% to 50% OFF on festive dry fruit cakes.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    link: '/diwali-offers',
    badge: 'Diwali Sale',
  },
  {
    title: '🎆 New Year Offers',
    subtitle: 'Midnight party delivery & 40% OFF on sparkling cakes.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
    link: '/offers',
    badge: '40% OFF',
  },
  {
    title: '❤️ Valentine\'s Day Offers',
    subtitle: 'Buy 1 Get 1 Free on romantic heart dessert specials.',
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80',
    link: '/offers',
    badge: 'Buy 1 Get 1',
  },
  {
    title: '🌸 Pongal Offers',
    subtitle: 'Authentic festive sweet jaggery & nut desserts.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    link: '/offers',
    badge: 'Special Perk',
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

const ChristmasSpecialPage = () => {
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

  const filteredCakes = christmasCakesData.filter((cake) =>
    cake.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cake.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-16 py-2 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-emerald-700 px-6 py-3.5 text-sm font-bold text-white shadow-2xl backdrop-blur-md animate-bounce border border-amber-300/40">
          <FaCheck className="text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 🎄 Festive Background Snowfall & Ornaments */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-25">
        <div className="absolute top-12 left-12 text-white text-3xl animate-bounce">❄️</div>
        <div className="absolute top-36 right-16 text-emerald-400 text-4xl animate-pulse">🎄</div>
        <div className="absolute bottom-28 left-1/3 text-amber-300 text-3xl animate-pulse">✨</div>
        <div className="absolute top-2/3 right-12 text-rose-400 text-3xl animate-bounce">🎅</div>
        <div className="absolute bottom-12 right-1/3 text-white text-2xl animate-pulse">❄️</div>
      </div>

      {/* 🎄 Hero Section with Premium Christmas Image */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#0a2313] text-white shadow-[0_25px_70px_rgba(16,185,129,0.3)] min-h-[520px] lg:min-h-[560px] flex items-center border border-emerald-500/40 p-6 sm:p-10 lg:p-14">
        {/* Full-Width Background Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071a0e]/95 via-[#113a1f]/85 to-[#040e08]/80 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-600/20 via-emerald-500/15 to-transparent pointer-events-none" />

        {/* Ambient Floating Christmas Decorations (Snowflakes, Bells, Reindeer, Stars, Holly Leaves) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <span className="absolute top-8 left-10 text-3xl text-white animate-pulse drop-shadow-[0_0_15px_rgba(255,255,255,0.9)]">❄️</span>
          <span className="absolute top-1/4 left-1/3 text-2xl text-amber-300 animate-bounce duration-1000">⭐</span>
          <span className="absolute bottom-12 left-12 text-3xl text-rose-400 animate-pulse duration-700">🎅</span>
          <span className="absolute top-12 right-1/3 text-xl text-emerald-300 animate-pulse">🎄</span>
          <span className="absolute bottom-16 right-1/4 text-2xl text-amber-300 animate-bounce duration-1000">🔔</span>
          <span className="absolute top-1/2 left-8 text-2xl text-white animate-pulse">❄️</span>
          <span className="absolute bottom-10 right-12 text-3xl text-amber-400 animate-pulse">🦌</span>
        </div>

        {/* Hero Grid Container */}
        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column - Content (order-2 on mobile, order-1 on lg screens) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-emerald-950/60 px-5 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-amber-200 backdrop-blur-md shadow-lg">
              <GiSparkles className="text-amber-300 text-sm animate-spin duration-3000" /> 🎄 Season of Joy & Baking
            </span>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white font-serif leading-tight drop-shadow-xl">
              🎄 Christmas Special <span className="bg-gradient-to-r from-rose-300 via-amber-200 to-emerald-200 bg-clip-text text-transparent">Cake Collection</span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-emerald-100/90 font-light max-w-xl mx-auto lg:mx-0 drop-shadow-sm">
              Celebrate the magic of Christmas with our freshly baked festive cakes, handcrafted desserts, and exclusive holiday offers for your family and friends.
            </p>

            {/* Action Glassmorphism Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#christmas-collection-grid"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(225,29,72,0.5)] transition-all duration-300 hover:from-rose-500 hover:to-red-500 hover:scale-105 border border-rose-300/40"
              >
                🎂 Shop Christmas Cakes
              </a>
              <a
                href="#christmas-mega-sale"
                className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-7 py-3.5 text-sm font-extrabold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/30 hover:scale-105 border border-amber-200/40 shadow-lg"
              >
                🎁 Explore Holiday Offers
              </a>
            </div>
          </div>

          {/* Right Column - Large 4K Featured Christmas Hero Image (order-1 on mobile, order-2 on lg screens) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative order-1 lg:order-2">
            {/* Orbiting Ornaments & Sparkles around Main Image */}
            <span className="absolute -top-5 -left-5 z-20 text-3xl animate-bounce text-rose-400 drop-shadow-[0_0_15px_rgba(225,29,72,0.9)]">🎄</span>
            <span className="absolute -bottom-5 -right-5 z-20 text-3xl animate-pulse text-amber-300 drop-shadow-[0_0_15px_rgba(251,191,36,0.9)]">⭐</span>
            <span className="absolute top-1/2 -right-6 z-20 text-2xl animate-spin duration-3000 text-white">❄️</span>
            <span className="absolute -top-3 right-10 z-20 text-xl animate-pulse text-rose-300">🔔</span>

            <div className="relative group max-w-sm sm:max-w-md lg:max-w-md w-full">
              {/* Soft Red, Emerald & Gold Glowing Backdrop Aura */}
              <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-r from-rose-600 via-amber-400 to-emerald-500 opacity-80 blur-2xl group-hover:opacity-100 transition duration-700 animate-pulse" />

              <div className="relative overflow-hidden rounded-[24px] border-2 border-red-500/50 bg-emerald-950/50 p-2 shadow-[0_0_60px_rgba(239,68,68,0.5)] backdrop-blur-md transition-all duration-500 hover:shadow-rose-500/70 hover:shadow-2xl">
                <div className="relative overflow-hidden rounded-[20px] aspect-[4/3] sm:aspect-square">
                  <img
                    src="/images/christmas_special_hero.png"
                    alt="Christmas Tree, Santa, Gift Boxes and Christmas Special Cake"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />

                  {/* Festive Overlay Badge */}
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/80 backdrop-blur-md p-3 text-center border border-amber-400/50 shadow-xl">
                    <span className="text-xs font-extrabold text-amber-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
                      🎅 Christmas Tree & Festive Cake
                    </span>
                    <span className="block text-[11px] text-emerald-200/90 font-light mt-0.5">
                      Santa gifts, reindeer, fairy lights & snow magic
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🎅 Christmas Mega Sale Banner */}
      <div id="christmas-mega-sale" className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#7a1212] via-[#9e1c1c] to-[#360808] p-6 text-white shadow-[0_24px_80px_rgba(158,28,28,0.4)] sm:p-8 lg:p-10 border border-amber-400/30">
        {/* Floating Festive Sparkles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
          <span className="absolute top-4 left-6 text-2xl text-amber-300 animate-pulse">⭐</span>
          <span className="absolute bottom-4 right-10 text-2xl text-white animate-bounce">❄️</span>
          <span className="absolute top-1/2 left-1/3 text-xl text-amber-200 animate-spin duration-3000">✨</span>
          <span className="absolute bottom-8 left-10 text-2xl text-emerald-400 animate-pulse">🎄</span>
        </div>

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Column Content (order-2 on mobile, order-1 on lg screens) */}
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-lg animate-pulse">
                <FaGift className="text-amber-200" /> 🎅 Christmas Mega Sale
              </span>
              <span className="rounded-full bg-amber-400 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-black">
                Flat 25% to 50% OFF
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-amber-200 font-serif">
                Unwrap Holiday Sweetness! 🎁
              </h3>
              <p className="text-sm text-cream/90 font-light leading-relaxed">
                Handcrafted authentic Christmas plum cakes, dark chocolate truffle yule logs, and luxury holiday gift hampers baked fresh for your Christmas celebrations!
              </p>
              <ul className="space-y-2 text-sm text-cream/90 font-light">
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-300 text-xs" /> 💌 <strong>Free Custom Christmas Greeting Card</strong> included with every order.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-300 text-xs" /> 🎀 <strong>Free Festive Gift Ribbon & Luxury Wrapping</strong> included.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-300 text-xs" /> 🚚 <strong>Free Express Midnight Delivery</strong> on orders above <strong>₹999</strong>.
                </li>
              </ul>
            </div>

            {/* Countdown Box */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <FaClock /> Sale Ends In:
              </span>
              <div className="flex items-center gap-2 font-mono">
                <div className="flex flex-col items-center rounded-xl bg-black/50 px-3.5 py-1.5 border border-white/20 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-cream/70">Hours</span>
                </div>
                <span className="text-amber-300 font-bold">:</span>
                <div className="flex flex-col items-center rounded-xl bg-black/50 px-3.5 py-1.5 border border-white/20 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-cream/70">Mins</span>
                </div>
                <span className="text-amber-300 font-bold">:</span>
                <div className="flex flex-col items-center rounded-xl bg-black/50 px-3.5 py-1.5 border border-white/20 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-cream/70">Secs</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                showToast('Applied Christmas Mega Sale Coupon! 🎅');
              }}
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 px-8 py-3.5 text-xs font-extrabold text-black shadow-xl transition-all duration-300 hover:from-amber-300 hover:to-yellow-300 hover:scale-105"
            >
              Shop Now & Claim Offers 🎂
            </button>
          </div>

          {/* Right Column 4K Christmas Image (order-1 on mobile, order-2 on lg screens) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative group max-w-sm sm:max-w-md lg:max-w-md w-full">
              {/* Soft Red & Gold Glowing Backdrop */}
              <div className="absolute -inset-2 rounded-[24px] bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400 opacity-70 blur-xl group-hover:opacity-100 transition duration-500 animate-pulse" />

              <div className="relative overflow-hidden rounded-[20px] border-2 border-amber-300/50 bg-rose-950/40 p-2 shadow-[0_0_50px_rgba(239,68,68,0.5)] backdrop-blur-sm transition-all duration-500 hover:shadow-rose-400/70 hover:shadow-2xl">
                <div className="relative overflow-hidden rounded-[16px] aspect-[4/3] sm:aspect-square">
                  <img
                    src="/images/christmas_mega_sale_unwrap.png"
                    alt="Unwrap Holiday Sweetness - Christmas Cake & Gift Hamper"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                  
                  {/* Floating Overlay Badge */}
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/80 backdrop-blur-md p-3 text-center border border-amber-400/50 shadow-xl">
                    <span className="text-xs font-extrabold text-amber-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
                      🎁 Unwrap Holiday Sweetness
                    </span>
                    <span className="block text-[11px] text-emerald-200/90 font-light mt-0.5">
                      Free festive gift ribbon & greeting card above ₹999
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Title */}
      <div id="christmas-collection-grid" className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-emerald-700 dark:text-emerald-400">
              🎅 Holiday Baking Menu
            </span>
            <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif">Christmas Cake Collection</h2>
          </div>
        </div>

        {/* 🎂 Christmas Cake Collection Grid: Desktop 3 / Mobile 1 */}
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

                    {/* Discount Badge */}
                    {product.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-emerald-700 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                        🎄 {product.badge}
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
                      <h3 className="text-lg font-bold text-bakery dark:text-cream group-hover:text-rose-700 transition-colors">
                        {product.name}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 text-amber-500 font-bold">
                        <FaStar />
                        <span>{product.rating} ({product.reviewsCount})</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        Christmas Festive Bake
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
                                ? 'bg-rose-600 text-white shadow-md'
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
                        <span className="text-2xl font-extrabold text-rose-700 dark:text-rose-400">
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
                    className="rounded-full bg-rose-600 py-2.5 text-xs font-bold text-white text-center transition hover:bg-rose-500 shadow-md"
                  >
                    <FaBolt className="inline mr-1 text-[10px]" /> Buy Now
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Customer Reviews Section */}
      <div className="space-y-6 rounded-[2.5rem] bg-cream/60 p-6 shadow-soft dark:bg-[#2b1f1a]/80 sm:p-10 border border-rose-300/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-700 dark:text-rose-400">
            Christmas Joy & Testimonials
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

      {/* Related Festival Offers */}
      <div className="space-y-8 rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-[#1d1915] sm:p-10 border border-bakery/10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-700 dark:text-rose-400">
              Explore More Celebrations
            </span>
            <h3 className="text-3xl font-bold text-bakery dark:text-cream">Related Festival Offers</h3>
          </div>
          <Link to="/offers" className="text-xs font-bold text-rose-700 hover:underline dark:text-rose-400">
            View All Festival Offers →
          </Link>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {relatedFestivalOffers.map((rel) => (
            <Link
              key={rel.title}
              to={rel.link}
              className="group relative overflow-hidden rounded-[2rem] bg-cream/40 p-4 shadow-sm transition hover:-translate-y-1.5 hover:shadow-xl dark:bg-[#251f1a]"
            >
              <div className="relative h-48 overflow-hidden rounded-2xl">
                <img src={rel.image} alt={rel.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute top-3 left-3 rounded-full bg-rose-600 px-3 py-0.5 text-[10px] font-bold text-white shadow-sm">
                  {rel.badge}
                </span>
              </div>
              <div className="mt-4 space-y-1">
                <h4 className="text-base font-bold text-bakery dark:text-cream group-hover:text-rose-700 transition-colors">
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
      <div className="rounded-[2.5rem] bg-[#0f1f15] p-8 text-cream shadow-2xl space-y-8 border border-emerald-500/20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <GiCupcake className="text-emerald-400 text-xl" /> Akash Sweets Christmas Kitchen
            </h4>
            <p className="text-xs text-cream/70 leading-5">
              Baking traditional rum soaked Christmas plum cakes, gingerbread treats, and luxury holiday gift hampers daily.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-rose-600 hover:text-white transition">
                <FaInstagram />
              </a>
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-rose-600 hover:text-white transition">
                <FaFacebook />
              </a>
              <a href="#" className="rounded-full bg-white/10 p-2 text-cream hover:bg-rose-600 hover:text-white transition">
                <FaPinterest />
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Store Location</h4>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaMapMarkerAlt className="text-emerald-400" /> 130 Christmas Lane, Sweets Plaza, City Center
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaPhoneAlt className="text-emerald-400" /> +91 98765 22222
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaEnvelope className="text-emerald-400" /> christmas@akashsweets.com
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Opening Hours</h4>
            <p className="text-xs text-cream/70">Monday - Sunday: 7:30 AM – 11:30 PM</p>
            <p className="text-xs text-emerald-400 font-semibold">Christmas Eve & Christmas Day Midnight Bakes</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter Subscription</h4>
            <p className="text-xs text-cream/70">Subscribe for Christmas plum cake pre-order discounts & holiday coupon codes.</p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="w-full rounded-full bg-white/10 px-4 py-2 text-xs text-cream outline-none border border-white/20"
              />
              <button
                onClick={() => showToast('Subscribed to Christmas Newsletter! 🎄')}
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
                    <span className="rounded-full bg-emerald-600/20 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      🎄 Traditional Holiday Recipe
                    </span>
                    <span className="rounded-full bg-rose-600/10 px-3 py-1 text-[11px] font-bold text-rose-600 dark:text-rose-400">
                      ✨ Freshly Baked Guarantee
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-rose-700 dark:text-rose-400">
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

export default ChristmasSpecialPage;
