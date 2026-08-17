import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaBolt,
  FaTag,
  FaCalendarAlt,
  FaClock,
  FaArrowRight,
  FaGift,
  FaTimes,
  FaCheckCircle,
  FaCheck,
  FaCopy,
  FaShoppingBag,
  FaStar,
  FaPizzaSlice,
  FaFire,
  FaHeart,
} from 'react-icons/fa';

export const dailyOffersData = [
  {
    id: 'mon-special',
    day: 'Monday',
    title: 'Monday Special',
    offer: '15% OFF',
    validity: 'Monday Only',
    badge: 'Chef Pick',
    icon: '🎂',
    description: 'Silky rich chocolate cake baked fresh to start your week on a sweet note.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    code: 'MONDAY15',
  },
  {
    id: 'tue-treat',
    day: 'Tuesday',
    title: 'Tuesday Treat',
    offer: 'Buy 1 Pastry, Get 1 Free',
    validity: 'Tuesday Only',
    badge: 'Sweet Duo',
    icon: '🍓',
    description: 'Double the delight! Buy any artisanal pastry and get a second fresh pastry absolutely free.',
    image: 'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=900&q=80',
    code: 'TUESBOGO',
  },
  {
    id: 'wed-delight',
    day: 'Wednesday',
    title: 'Wednesday Delight',
    offer: '20% OFF',
    validity: 'Wednesday Only',
    badge: 'Midweek Glow',
    icon: '🍫',
    description: 'Beat the midweek slump with 20% off on our classic cherry-topped Black Forest cake.',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80',
    code: 'WED20OFF',
  },
  {
    id: 'thu-combo',
    day: 'Thursday',
    title: 'Thursday Combo',
    offer: 'Free Drink with Every Cake',
    validity: 'Thursday Only',
    badge: 'Pairing Deal',
    icon: '🧁',
    description: 'Order any celebration cake or cupcake set and get a complimentary cold brew or hot cocoa drink.',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80',
    code: 'THUDRINK',
  },
  {
    id: 'fri-special',
    day: 'Friday',
    title: 'Friday Special',
    offer: 'Flat 30% OFF',
    validity: 'Friday Only',
    badge: '🔥 Friday Mega Sale',
    icon: '🎉',
    description: 'Kickstart the weekend with flat 30% off our hand-crafted luxury designer cakes.',
    image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=900&q=80',
    code: 'FRIDAY30',
  },
  {
    id: 'sat-family',
    day: 'Saturday',
    title: 'Saturday Family Offer',
    offer: 'Buy 2 Cakes & Get 1 Pastry Free',
    validity: 'Saturday Only',
    badge: 'Family Joy',
    icon: '🍰',
    description: 'Family gathering bundle! Buy 2 full-sized cakes and receive a complimentary pastry box.',
    image: 'https://images.unsplash.com/photo-1542826438-bd32f43d6265?auto=format&fit=crop&w=900&q=80',
    code: 'SATFAMILY',
  },
  {
    id: 'sun-celebration',
    day: 'Sunday',
    title: 'Sunday Celebration',
    offer: '25% OFF on All Celebration Cakes',
    validity: 'Sunday Only',
    badge: 'Sunday Luxe',
    icon: '❤️',
    description: 'Make Sunday family dinners extra special with 25% off our premium Red Velvet celebration cakes.',
    image: 'https://images.unsplash.com/photo-1525957664553-bf8f5e3d2e86?auto=format&fit=crop&w=900&q=80',
    code: 'SUNRED25',
  },
];

export const pizzaOffersData = [
  {
    id: 'margherita',
    title: 'Margherita Pizza',
    offer: '20% OFF',
    originalPrice: '₹399',
    discountPrice: '₹319',
    badge: 'Best Seller',
    description: 'Classic mozzarella, San Marzano tomato sauce, and fresh basil leaves on a crispy hand-tossed crust.',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80',
    code: 'MARG20',
  },
  {
    id: 'farmhouse',
    title: 'Farmhouse Pizza',
    offer: 'Buy 1 Get 1 Free',
    originalPrice: '₹499',
    discountPrice: '₹499',
    badge: "Today's Offer",
    description: 'Loaded with crisp capsicum, juicy tomatoes, sweet corn, and farm-fresh mushrooms.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
    code: 'FARMBOGO',
  },
  {
    id: 'veg-supreme',
    title: 'Veg Supreme Pizza',
    offer: '25% OFF',
    originalPrice: '₹599',
    discountPrice: '₹449',
    badge: 'Limited Time',
    description: 'Loaded supreme feast topped with black olives, jalapeños, onions, bell peppers, and melted cheese.',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
    code: 'VEGSUP25',
  },
  {
    id: 'cheese-burst',
    title: 'Cheese Burst Pizza',
    offer: 'Free Garlic Bread',
    originalPrice: '₹699',
    discountPrice: '₹699',
    badge: "Chef's Choice",
    description: 'Molten liquid cheese oozing from double-crust edges. Served with complimentary butter garlic bread.',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=900&q=80',
    code: 'CHEESEGB',
  },
];

export const festivalOffersData = [
  { name: 'Diwali Offer', offer: '35% OFF', code: 'DIWALI35', icon: '🪔', color: 'from-amber-500/20 to-orange-500/20' },
  { name: 'Christmas Special', offer: '30% OFF', code: 'XMAS30', icon: '🎄', color: 'from-red-500/20 to-emerald-500/20' },
  { name: 'Valentine’s Day', offer: 'Buy 1 Get 1 Free', code: 'LOVEBOGO', icon: '💖', color: 'from-pink-500/20 to-rose-500/20' },
  { name: 'New Year Offer', offer: '40% OFF', code: 'NY2026', icon: '🎆', color: 'from-purple-500/20 to-indigo-500/20' },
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

const SpecialOffersSection = () => {
  const [timeLeft, setTimeLeft] = useState(getMidnightCountdown);
  const [selectedOfferModal, setSelectedOfferModal] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getMidnightCountdown());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <section id="special-offers" className="space-y-14 py-4">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-bakery/15 pb-6 dark:border-white/15">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.25em] text-white shadow-md">
            <FaTag className="text-amber-300" /> Exclusive Savings
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-amber-600 dark:text-amber-400 drop-shadow-sm font-serif">
            Special Offers & Premium Deals
          </h2>
          <p className="mt-2 text-base font-extrabold text-amber-600 dark:text-amber-400 leading-relaxed">
            Handcrafted luxury bakery packages, freshly baked pizzas, daily savings, and seasonal perks.
          </p>
        </div>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 rounded-full bg-bakery px-6 py-3 text-sm font-extrabold text-cream shadow-lg transition-all duration-300 hover:bg-cocoa hover:scale-105 dark:bg-amber-500 dark:text-black dark:hover:bg-amber-400"
        >
          Explore All Products <FaArrowRight />
        </Link>
      </div>

      {/* 🌹 Valentine's Day Special Offer Card */}
      <section id="valentines-special-offer" className="scroll-mt-6">
        <div className="group relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#4a0d1b] via-[#6e1329] to-[#2b0811] p-6 text-white shadow-[0_24px_80px_rgba(110,19,41,0.35)] transition-all duration-300 hover:shadow-2xl hover:shadow-rose-600/30 border border-rose-500/40 sm:p-8 lg:p-10">
          {/* Ambient Glows */}
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-rose-500/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-pink-500/20 blur-3xl pointer-events-none" />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Rose Bouquet Image - Mobile: Top, Desktop: Right */}
            <div className="lg:col-span-5 order-1 lg:order-2">
              <Link
                to="/valentines-offers"
                className="relative block overflow-hidden rounded-[2.2rem] shadow-2xl border border-rose-400/40 bg-black/40 cursor-pointer"
                title="Click to view Valentine's Day Offers"
              >
                <img
                  src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80"
                  alt="Red Rose Bouquet - Valentine's Day Special Offer"
                  className="h-64 sm:h-80 lg:h-96 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-gradient-to-r from-rose-600 to-pink-600 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg border border-rose-300/40">
                    🌹 Fresh Red Roses
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-300 block">
                    Fresh Velvet Bouquet & Gift Box
                  </span>
                  <h4 className="text-lg font-extrabold text-white font-serif drop-shadow-md">
                    Rose Bouquet & Romantic Hampers
                  </h4>
                </div>
              </Link>
            </div>

            {/* Offer Content */}
            <div className="lg:col-span-7 order-2 lg:order-1 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-pink-300/60 bg-rose-600/60 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-white backdrop-blur-md shadow-md">
                  <FaHeart className="text-pink-300 animate-pulse" /> ❤️ Valentine's Day Special
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-black shadow-lg">
                  <FaClock className="text-black" /> Limited Time Offer
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl text-white font-serif leading-tight drop-shadow-md">
                  Celebrate Love With Exclusive Valentine's Day Offers!
                </h3>
                <p className="text-xs sm:text-sm text-pink-100 leading-relaxed font-medium drop-shadow-sm">
                  Surprise your special someone with hand-crafted heart cakes, fresh red rose bouquets, artisan chocolates, and personalized greeting cards.
                </p>
              </div>

              {/* Offer Content Bullets */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-semibold text-pink-100">
                <li className="flex items-center gap-2.5 rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-md">
                  <span className="text-base">💝</span> Up to <strong className="text-amber-300 font-extrabold">30% OFF</strong> on Heart Shape Cakes
                </li>
                <li className="flex items-center gap-2.5 rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-md">
                  <span className="text-base">🌹</span> <strong className="text-amber-300 font-extrabold">Free Rose Bouquet</strong> on selected combo orders
                </li>
                <li className="flex items-center gap-2.5 rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-md">
                  <span className="text-base">🍫</span> <strong className="text-amber-300 font-extrabold">Free Chocolate Gift Box</strong> on orders above ₹1,999
                </li>
                <li className="flex items-center gap-2.5 rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-md">
                  <span className="text-base">🚚</span> <strong className="text-amber-300 font-extrabold">Free Delivery</strong> included
                </li>
                <li className="flex items-center gap-2.5 rounded-2xl bg-white/10 p-3 border border-white/15 backdrop-blur-md sm:col-span-2">
                  <span className="text-base">⏰</span> <strong className="text-amber-300 font-extrabold">Limited Time Offer</strong> — Reserve midnight slot early!
                </li>
              </ul>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/valentines-offers"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 px-8 py-3.5 text-sm font-extrabold text-white shadow-xl transition-all duration-300 hover:from-rose-500 hover:to-pink-500 hover:scale-105"
                >
                  ❤️ Shop Now
                </Link>
                <Link
                  to="/valentines-offers"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105"
                >
                  🎁 View Offers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🍕 Friday Pizza Mega Sale Banner */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#3d1208] via-[#5c1b0c] to-[#1e0602] p-6 text-white shadow-[0_24px_80px_rgba(92,27,12,0.35)] sm:p-8 lg:p-10">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-red-600/20 blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/25 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-orange-200 backdrop-blur-md">
                <FaPizzaSlice className="text-orange-400 animate-spin-slow" /> 🍕 Pizza Festival
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-lg animate-pulse">
                <FaFire className="text-amber-300" /> Friday Mega Sale
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-amber-100">
                Friday Pizza Mega Sale
              </h3>
              <p className="text-2xl font-bold text-orange-300 sm:text-3xl">
                Flat 40% OFF on All Pizzas
              </p>
              <p className="max-w-xl text-base leading-7 text-white font-semibold drop-shadow-sm">
                Indulge in oven-fresh gourmet pizzas with extra cheese, organic toppings, and handcrafted crusts at flat 40% off every Friday!
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-white">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm border border-white/20 text-white font-extrabold shadow-md">
                <FaTag className="text-amber-300" /> Flat 40% OFF
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm border border-white/20 text-white font-extrabold shadow-md">
                <FaCalendarAlt className="text-orange-300" /> Friday Only
              </span>
            </div>

            {/* Countdown Box */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300 w-full sm:w-auto drop-shadow-sm">
                Offer ends in:
              </span>
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-center rounded-2xl border border-white/25 bg-black/60 px-4 py-2.5 backdrop-blur-md min-w-[70px]">
                  <span className="text-2xl font-bold font-mono text-amber-300 sm:text-3xl">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-200">Hours</span>
                </div>
                <span className="text-2xl font-bold text-amber-300 animate-pulse">:</span>
                <div className="flex flex-col items-center rounded-2xl border border-white/25 bg-black/60 px-4 py-2.5 backdrop-blur-md min-w-[70px]">
                  <span className="text-2xl font-bold font-mono text-amber-300 sm:text-3xl">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-200">Mins</span>
                </div>
                <span className="text-2xl font-bold text-amber-300 animate-pulse">:</span>
                <div className="flex flex-col items-center rounded-2xl border border-white/25 bg-black/60 px-4 py-2.5 backdrop-blur-md min-w-[70px]">
                  <span className="text-2xl font-bold font-mono text-amber-300 sm:text-3xl">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-200">Secs</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-sm font-bold text-black shadow-xl transition-all duration-300 hover:bg-white hover:scale-105"
              >
                Order Now <FaShoppingBag />
              </Link>
              <button
                onClick={() =>
                  setSelectedOfferModal({
                    title: 'Friday Pizza Mega Sale',
                    offer: 'Flat 40% OFF',
                    code: 'PIZZAFRI40',
                    validity: 'Friday Only',
                    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80',
                    description: 'Valid on all medium & large fresh oven-baked pizzas.',
                  })
                }
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105"
              >
                Claim Offer
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl group min-h-[320px] lg:min-h-[400px]">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80"
              alt="Friday Pizza Mega Sale"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-md">
                🔥 Mega Deal
              </span>
              <p className="text-xl font-bold text-white drop-shadow-md sm:text-2xl">
                Oven-Fresh Gourmet Pizzas at 40% OFF
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 🍕 Pizza Special Offers Grid */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-bakery/15 pb-3 dark:border-white/15">
          <h3 className="text-2xl font-extrabold text-[#3F2B24] dark:text-amber-300 flex items-center gap-2 font-serif">
            <span>🍕</span> Pizza Special Offers
          </h3>
          <span className="text-xs font-extrabold text-bakery dark:text-amber-300 uppercase tracking-widest bg-bakery/10 px-3 py-1 rounded-full border border-bakery/20 dark:bg-amber-500/15 dark:border-amber-500/30">
            Freshly baked gourmet pizzas
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pizzaOffersData.map((pizza) => (
            <article
              key={pizza.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-bakery/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
            >
              <div>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={pizza.image}
                    alt={pizza.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Badge */}
                  <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
                    {pizza.badge}
                  </span>

                  {/* Offer tag */}
                  <span className="absolute right-3 top-3 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-black shadow-md">
                    {pizza.offer}
                  </span>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <div className="flex items-baseline gap-2 rounded-full bg-black/60 px-3 py-1 backdrop-blur-md">
                      <span className="text-sm font-extrabold text-amber-300">{pizza.discountPrice}</span>
                      {pizza.originalPrice !== pizza.discountPrice && (
                        <span className="text-xs text-slate-300 line-through">{pizza.originalPrice}</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <h4 className="text-xl font-extrabold text-amber-900 dark:text-amber-100 group-hover:text-amber-600 transition-colors">
                    {pizza.title}
                  </h4>
                  <p className="text-xs leading-5 font-semibold text-amber-950/90 dark:text-amber-100/90 line-clamp-2">
                    {pizza.description}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 grid grid-cols-2 gap-2 mt-2">
                <button
                  onClick={() => setSelectedOfferModal(pizza)}
                  className="rounded-full bg-amber-500 px-3 py-2.5 text-xs font-bold text-black transition-all duration-300 hover:bg-amber-400 hover:shadow-md"
                >
                  Claim Offer
                </button>
                <Link
                  to="/products"
                  className="rounded-full bg-bakery px-3 py-2.5 text-xs font-bold text-cream text-center transition-all duration-300 hover:bg-cocoa dark:bg-[#251f1a] dark:text-cream dark:hover:bg-cream dark:hover:text-bakery"
                >
                  Order Now
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 🍕 ⚡ One Day Flash Sale Pizza Banner (Up to 50% OFF) */}
      <div id="pizza-flash-sale" className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#2c1209] via-[#471b0c] to-[#1a0804] p-6 text-white shadow-[0_24px_80px_rgba(249,115,22,0.35)] sm:p-8 lg:p-10 border border-orange-500/30">
        {/* Floating Festive Sparkles & Pizza Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
          <span className="absolute top-4 left-6 text-2xl text-amber-300 animate-pulse">🔥</span>
          <span className="absolute bottom-4 right-10 text-2xl text-orange-400 animate-bounce">🍕</span>
          <span className="absolute top-1/2 left-1/3 text-xl text-yellow-300 animate-spin duration-3000">✨</span>
          <span className="absolute bottom-8 left-10 text-2xl text-red-500 animate-pulse">🌶️</span>
        </div>

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Column Content (order-2 on mobile, order-1 on lg screens) */}
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/25 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-orange-200 backdrop-blur-md">
                <FaBolt className="text-amber-400 animate-pulse" /> ⚡ One Day Flash Sale
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-white shadow-lg animate-bounce">
                <FaFire className="text-amber-300" /> Up to 50% OFF
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-amber-200 font-serif">
                Up to 50% OFF 🍕
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-white font-semibold drop-shadow-sm">
                Enjoy delicious gourmet pizzas at unbeatable prices for <strong>Today Only!</strong> Handcrafted crusts, double cheese burst, fresh basil, mushrooms, and farmhouse toppings baked fresh in wood-fired ovens.
              </p>

              {/* Featured Pizza Menu Badges */}
              <div className="flex flex-wrap gap-2 pt-1">
                {['🍕 Margherita', '🧀 Cheese Burst', '🌶️ Veg Supreme', '🍄 Mushroom', '🫑 Farmhouse'].map((pz) => (
                  <span key={pz} className="rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold text-amber-200 border border-white/25 shadow-sm">
                    {pz}
                  </span>
                ))}
              </div>

              {/* Flash Sale Offers List */}
              <ul className="space-y-2 text-sm text-white font-medium drop-shadow-sm pt-2">
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-300 text-xs" /> 🔥 <strong className="text-amber-300 font-extrabold">Up to 50% OFF</strong> on all gourmet pizza orders.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-300 text-xs" /> 🍕 <strong className="text-amber-300 font-extrabold">Buy 1 Pizza & Get 1 Pizza at 50% OFF</strong>.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-300 text-xs" /> 🚚 <strong className="text-amber-300 font-extrabold">Free Delivery</strong> on orders above <strong>₹799</strong>.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-300 text-xs" /> ⏰ <strong className="text-amber-300 font-extrabold">Offer Valid for Today Only</strong> — order before flash deal expires!
                </li>
              </ul>
            </div>

            {/* Countdown Box */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <FaClock /> Flash Sale Ends In:
              </span>
              <div className="flex items-center gap-2 font-mono">
                <div className="flex flex-col items-center rounded-xl bg-black/60 px-3.5 py-1.5 border border-orange-400/50 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-amber-200 font-bold">Hours</span>
                </div>
                <span className="text-amber-300 font-bold">:</span>
                <div className="flex flex-col items-center rounded-xl bg-black/60 px-3.5 py-1.5 border border-orange-400/50 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-amber-200 font-bold">Mins</span>
                </div>
                <span className="text-amber-300 font-bold">:</span>
                <div className="flex flex-col items-center rounded-xl bg-black/60 px-3.5 py-1.5 border border-orange-400/50 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-amber-200 font-bold">Secs</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 px-8 py-3.5 text-xs font-extrabold text-black shadow-xl transition-all duration-300 hover:from-amber-300 hover:to-orange-400 hover:scale-105"
              >
                🍕 Order Now <FaShoppingBag />
              </Link>
              <button
                onClick={() =>
                  setSelectedOfferModal({
                    title: '⚡ One Day Flash Sale - Gourmet Pizzas',
                    offer: 'Up to 50% OFF',
                    code: 'PIZZA50FLASH',
                    validity: 'Today Only',
                    image: '/images/flash_sale_gourmet_pizza.png',
                    description: 'Get up to 50% OFF or Buy 1 Pizza Get 2nd at 50% OFF on Margherita, Cheese Burst, Veg Supreme & Farmhouse pizzas!',
                  })
                }
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-xs font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105"
              >
                ⚡ View Flash Sale
              </button>
            </div>
          </div>

          {/* Right Column 4K Pizza Image (order-1 on mobile, order-2 on lg screens) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative group max-w-sm sm:max-w-md lg:max-w-md w-full">
              {/* Soft Warm Orange Glow Backdrop */}
              <div className="absolute -inset-2 rounded-[24px] bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 opacity-80 blur-xl group-hover:opacity-100 transition duration-500 animate-pulse" />

              <div className="relative overflow-hidden rounded-[20px] border-2 border-orange-400/50 bg-[#1c0803] p-2 shadow-[0_0_60px_rgba(249,115,22,0.5)] backdrop-blur-sm transition-all duration-500 hover:shadow-orange-400/70 hover:shadow-2xl">
                <div className="relative overflow-hidden rounded-[16px] aspect-[4/3] sm:aspect-square">
                  <img
                    src="/images/flash_sale_gourmet_pizza.png"
                    alt="One Day Flash Sale - Gourmet Cheese Burst & Wood Fired Pizza"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                  
                  {/* Floating Overlay Badge */}
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/80 backdrop-blur-md p-3 text-center border border-amber-400/50 shadow-xl">
                    <span className="text-xs font-extrabold text-amber-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
                      🍕 Hot & Fresh Wood-Fired Pizza
                    </span>
                    <span className="block text-[11px] text-amber-200/90 font-light mt-0.5">
                      Cheese burst, Margherita, Veg Supreme & Farmhouse
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🎂 Daily Offer Cards (Monday through Sunday) */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-bakery/15 pb-3 dark:border-white/15">
          <h3 className="text-2xl font-extrabold text-[#3F2B24] dark:text-amber-300 flex items-center gap-2 font-serif">
            <span>📅</span> Weekly Special Offers
          </h3>
          <span className="text-xs font-extrabold text-bakery dark:text-amber-300 uppercase tracking-widest bg-bakery/10 px-3 py-1 rounded-full border border-bakery/20 dark:bg-amber-500/15 dark:border-amber-500/30">
            Different discount every day
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {dailyOffersData.map((offer) => (
            <article
              key={offer.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-bakery/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
            >
              <div>
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Badges */}
                  <span className="absolute left-3 top-3 rounded-full bg-bakery/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-cream backdrop-blur-md shadow-md">
                    {offer.badge}
                  </span>

                  <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-bakery shadow-md dark:bg-[#2c2018] dark:text-cream">
                    {offer.icon} {offer.day}
                  </span>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="rounded-full bg-rose-600 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg">
                      {offer.offer}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xl font-extrabold text-amber-900 dark:text-amber-100 group-hover:text-amber-600 transition-colors">
                      {offer.title}
                    </h4>
                  </div>
                  <p className="text-xs leading-5 font-semibold text-amber-950/90 dark:text-amber-100/90 line-clamp-2">
                    {offer.description}
                  </p>

                  <div className="flex items-center gap-2 pt-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 text-amber-900 dark:text-amber-200">
                      <FaCalendarAlt /> Valid: {offer.validity}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 grid grid-cols-2 gap-2 mt-2">
                <button
                  onClick={() => setSelectedOfferModal(offer)}
                  className="rounded-full bg-bakery px-3 py-2.5 text-xs font-bold text-cream transition-all duration-300 hover:bg-cocoa hover:shadow-md dark:bg-amber-600 dark:hover:bg-amber-500"
                >
                  Claim Offer
                </button>
                <Link
                  to="/products"
                  className="rounded-full border border-bakery/20 bg-white px-3 py-2.5 text-xs font-bold text-bakery text-center transition-all duration-300 hover:bg-cream dark:bg-[#251f1a] dark:text-cream dark:hover:bg-cream/20"
                >
                  Order Now
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 🎁 Festival Offers Section */}
      <div className="rounded-[2.5rem] border border-dashed border-bakery/20 bg-gradient-to-br from-cream/90 via-blush/10 to-cream p-6 shadow-soft dark:bg-gradient-to-br dark:from-[#2b2018] dark:to-[#1e1713] dark:border-white/15 sm:p-8">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.25em] text-bakery dark:text-amber-300">
              <FaGift /> Seasonal Delights
            </span>
            <h3 className="mt-1 text-2xl font-extrabold text-[#3F2B24] dark:text-cream font-serif">
              Festival & Holiday Offers
            </h3>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-bakery px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-cream shadow-md dark:bg-amber-500 dark:text-black">
            <FaStar className="text-amber-400 dark:text-black" /> Limited Seasonal Perks
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {festivalOffersData.map((fest) => {
            const isDiwali = fest.name.toLowerCase().includes('diwali');
            const isChristmas = fest.name.toLowerCase().includes('christmas') || fest.name.toLowerCase().includes('xmas');
            const isValentine = fest.name.toLowerCase().includes('valentine');
            const isNewYear = fest.name.toLowerCase().includes('new year') || fest.name.toLowerCase().includes('ny');

            if (isDiwali) {
              return (
                <Link
                  key={fest.name}
                  to="/diwali-offers"
                  className="group flex items-center justify-between rounded-2xl border border-amber-400/40 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#1d1915] dark:border-amber-400/30"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl animate-pulse">{fest.icon}</span>
                    <div>
                      <h4 className="text-sm font-extrabold text-amber-950 dark:text-amber-100 group-hover:text-amber-600 transition-colors">
                        {fest.name}
                      </h4>
                      <p className="text-xs font-black text-amber-600 dark:text-amber-300">{fest.offer}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-amber-500 px-3.5 py-1.5 text-[11px] font-extrabold text-black transition group-hover:bg-amber-400 shadow-md">
                    Explore 🪔
                  </span>
                </Link>
              );
            }

            if (isChristmas) {
              return (
                <Link
                  key={fest.name}
                  to="/christmas-special"
                  className="group flex items-center justify-between rounded-2xl border border-emerald-400/40 bg-gradient-to-r from-rose-500/10 via-emerald-500/10 to-rose-500/10 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#1d1915] dark:border-emerald-400/30"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl animate-bounce">{fest.icon}</span>
                    <div>
                      <h4 className="text-sm font-extrabold text-amber-950 dark:text-amber-100 group-hover:text-rose-600 transition-colors">
                        {fest.name}
                      </h4>
                      <p className="text-xs font-black text-rose-600 dark:text-rose-300">{fest.offer}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-rose-600 px-3.5 py-1.5 text-[11px] font-extrabold text-white transition group-hover:bg-rose-500 shadow-md">
                    Explore 🎄
                  </span>
                </Link>
              );
            }

            if (isValentine) {
              return (
                <Link
                  key={fest.name}
                  to="/valentines-offers"
                  className="group flex items-center justify-between rounded-2xl border border-rose-400/40 bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-pink-500/10 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#1d1915] dark:border-pink-400/30"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl animate-pulse">{fest.icon}</span>
                    <div>
                      <h4 className="text-sm font-extrabold text-amber-950 dark:text-amber-100 group-hover:text-rose-600 transition-colors">
                        {fest.name}
                      </h4>
                      <p className="text-xs font-black text-rose-600 dark:text-pink-300">{fest.offer}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-rose-600 px-3.5 py-1.5 text-[11px] font-extrabold text-white transition group-hover:bg-pink-500 shadow-md">
                    Explore ❤️
                  </span>
                </Link>
              );
            }

            if (isNewYear) {
              return (
                <Link
                  key={fest.name}
                  to="/new-year-offers"
                  className="group flex items-center justify-between rounded-2xl border border-amber-400/40 bg-gradient-to-r from-amber-500/10 via-yellow-500/10 to-amber-500/10 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#1d1915] dark:border-amber-400/30"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl animate-bounce">{fest.icon}</span>
                    <div>
                      <h4 className="text-sm font-extrabold text-amber-950 dark:text-amber-100 group-hover:text-amber-600 transition-colors">
                        {fest.name}
                      </h4>
                      <p className="text-xs font-black text-amber-600 dark:text-amber-300">{fest.offer}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-amber-400 px-3.5 py-1.5 text-[11px] font-extrabold text-black transition group-hover:bg-amber-300 shadow-md">
                    Explore 🎆
                  </span>
                </Link>
              );
            }

            return (
              <div
                key={fest.name}
                className={`group flex items-center justify-between rounded-2xl border border-bakery/10 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:bg-[#1d1915] dark:border-white/10`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{fest.icon}</span>
                  <div>
                    <h4 className="text-sm font-extrabold text-amber-950 dark:text-amber-100">{fest.name}</h4>
                    <p className="text-xs font-black text-rose-600 dark:text-rose-300">{fest.offer}</p>
                  </div>
                </div>
                <button
                  onClick={() =>
                    setSelectedOfferModal({
                      title: `${fest.name} - ${fest.offer}`,
                      offer: fest.offer,
                      code: fest.code,
                      validity: 'Festival Special',
                      image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=900&q=80',
                      description: `Special holiday discount code for ${fest.name}. Use code ${fest.code} at checkout.`,
                    })
                  }
                  className="rounded-full bg-cream/80 px-3 py-1.5 text-[11px] font-bold text-bakery transition hover:bg-bakery hover:text-cream dark:bg-[#2b2018] dark:text-cream dark:hover:bg-cream dark:hover:text-bakery"
                >
                  Claim
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Claim Offer Modal */}
      {selectedOfferModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-2xl dark:bg-[#1f1a16] border border-bakery/10 dark:border-white/10">
            <button
              onClick={() => setSelectedOfferModal(null)}
              className="absolute right-5 top-5 z-10 rounded-full bg-black/10 p-2 text-bakery transition hover:bg-black/20 dark:bg-white/10 dark:text-cream"
            >
              <FaTimes />
            </button>

            <div className="relative h-44 overflow-hidden rounded-2xl mb-4">
              <img
                src={selectedOfferModal.image}
                alt={selectedOfferModal.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white uppercase tracking-wider">
                {selectedOfferModal.offer}
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-extrabold text-amber-900 dark:text-amber-100">
                  {selectedOfferModal.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-amber-950 dark:text-amber-200">
                  {selectedOfferModal.description || 'Enjoy this luxury deal on your next order!'}
                </p>
              </div>

              <div className="rounded-2xl border border-dashed border-cocoa/40 bg-cream/50 p-4 dark:bg-[#2d221b]">
                <p className="text-[11px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                  Your Promo Coupon Code
                </p>
                <div className="mt-2 flex items-center justify-between rounded-xl bg-white px-4 py-2.5 shadow-inner dark:bg-[#15110e]">
                  <span className="font-mono text-lg font-extrabold tracking-wider text-bakery dark:text-cream">
                    {selectedOfferModal.code}
                  </span>
                  <button
                    onClick={() => handleCopyCode(selectedOfferModal.code)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-bakery px-3 py-1.5 text-xs font-bold text-cream transition hover:bg-cocoa"
                  >
                    {copiedCode ? <FaCheckCircle className="text-emerald-400" /> : <FaCopy />}
                    {copiedCode ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Link
                  to="/products"
                  onClick={() => setSelectedOfferModal(null)}
                  className="w-full rounded-full bg-bakery py-3 text-center text-xs font-bold uppercase tracking-wider text-cream transition hover:bg-cocoa shadow-lg"
                >
                  Order Now & Apply Code
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SpecialOffersSection;
