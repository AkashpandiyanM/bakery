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
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
  FaInstagram,
  FaFacebook,
  FaPinterest,
} from 'react-icons/fa';
import { GiCupcake, GiSparkles } from 'react-icons/gi';

export const newYearCakesData = [
  {
    id: 'ny-1',
    name: '🎆 New Year Celebration Cake',
    shortName: 'New Year Celebration Cake',
    originalPrice: 999,
    price: 799,
    rating: 5.0,
    reviewsCount: 820,
    badge: '20% OFF',
    popular: true,
    description: 'Festive midnight celebration cake with gold leaf frosting, sparkling sugar confetti, and vanilla mousse layers.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ny-2',
    name: '🍫 Chocolate Party Cake',
    shortName: 'Chocolate Party Cake',
    originalPrice: 1199,
    price: 959,
    rating: 4.9,
    reviewsCount: 640,
    badge: '20% OFF',
    popular: true,
    description: 'Rich dark Belgian chocolate fudge party cake decorated with edible silver stars and chocolate champagne truffles.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ny-3',
    name: '✨ Gold Theme Designer Cake',
    shortName: 'Gold Theme Designer Cake',
    originalPrice: 1499,
    price: 1199,
    rating: 5.0,
    reviewsCount: 710,
    badge: '20% OFF',
    popular: true,
    description: 'Luxury 2-tier metallic gold buttercream cake crowned with handcrafted sugar countdown clock and fondant pearls.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ny-4',
    name: '🎇 Fireworks Theme Cake',
    shortName: 'Fireworks Theme Cake',
    originalPrice: 1799,
    price: 1449,
    rating: 5.0,
    reviewsCount: 530,
    badge: 'Party Special',
    popular: true,
    description: 'Vibrant multi-color festive explosion cake with sparkler toppings, pop rocks caramel, and blueberry reduction.',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ny-5',
    name: '🍓 Strawberry Celebration Cake',
    shortName: 'Strawberry Party Cake',
    originalPrice: 1099,
    price: 899,
    rating: 4.8,
    reviewsCount: 490,
    badge: '18% OFF',
    popular: false,
    description: 'Fresh berry infused vanilla sponge with blush pink strawberry frosting and white chocolate party sequins.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ny-6',
    name: '🎁 Premium Party Cake Box',
    shortName: 'Premium Party Box',
    originalPrice: 2199,
    price: 1799,
    rating: 5.0,
    reviewsCount: 930,
    badge: 'Bestseller',
    popular: true,
    description: 'Grand New Year party hamper featuring 1 Celebration Cake, 6 Midnight Cupcakes, 4 Choc Brownies & Party Props.',
    image: 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?auto=format&fit=crop&w=900&q=80',
  },
];

const customerReviews = [
  {
    id: 1,
    name: 'Siddharth & Priya Singhal',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/58.jpg',
    text: 'Ordered the Gold Theme Designer Cake for our 2026 New Year countdown party! It arrived right at 11:30 PM, fresh, stunning, and delicious.',
  },
  {
    id: 2,
    name: 'Natasha Oberoi',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/62.jpg',
    text: 'The Premium Party Cake Box was incredible value! Loved the free party hats and greeting card included.',
  },
  {
    id: 3,
    name: 'Vikram Chaudhry',
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/men/72.jpg',
    text: 'Awesome discounts and midnight express delivery. The Fireworks Theme Cake was a huge hit with everyone!',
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
    title: '🎄 Christmas Special',
    subtitle: 'Flat 22% OFF on traditional Plum & Chocolate cakes.',
    image: 'https://images.unsplash.com/photo-1512058564366-c9e7ba1862e7?auto=format&fit=crop&w=800&q=80',
    link: '/christmas-special',
    badge: 'Xmas Sale',
  },
  {
    title: '❤️ Valentine\'s Day Offers',
    subtitle: 'Flat 20% to 40% OFF on romantic heart cakes.',
    image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=800&q=80',
    link: '/valentines-offers',
    badge: 'Love Special',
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

const NewYearOffersPage = () => {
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
    if (w === '3kg') return 4.8;
    return 1;
  };

  const filteredCakes = newYearCakesData.filter((cake) =>
    cake.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cake.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-16 py-2 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-amber-500 px-6 py-3.5 text-sm font-extrabold text-black shadow-2xl backdrop-blur-md animate-bounce border border-amber-300/40">
          <FaCheck className="text-black" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 🎆 Ambient Fireworks & Confetti Decorations */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-25">
        <div className="absolute top-10 left-10 text-amber-300 text-3xl animate-bounce">🎆</div>
        <div className="absolute top-36 right-16 text-slate-200 text-4xl animate-pulse">🎈</div>
        <div className="absolute bottom-28 left-1/4 text-amber-400 text-3xl animate-pulse">🎉</div>
        <div className="absolute top-2/3 right-12 text-yellow-300 text-3xl animate-bounce">✨</div>
        <div className="absolute bottom-12 right-1/3 text-[#FFD700] text-3xl animate-pulse">🕛</div>
      </div>

      {/* 🎆 Hero Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#110d07] text-white shadow-2xl min-h-[480px] flex items-center justify-center border border-amber-400/30">
        <img
          src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1600&q=80"
          alt="New Year Special Cakes Banner"
          className="absolute inset-0 h-full w-full object-cover opacity-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#110d07]/95 via-[#292014]/80 to-black/50" />

        {/* Floating New Year Icons */}
        <span className="absolute top-6 left-6 text-amber-300 text-3xl animate-pulse">🎆</span>
        <span className="absolute bottom-6 right-6 text-amber-300 text-3xl animate-pulse">✨</span>

        <div className="relative z-10 p-8 sm:p-14 max-w-3xl text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-500/20 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-amber-200 backdrop-blur-md">
            <GiSparkles className="text-amber-300 text-base" /> Welcome 2026 In Luxury
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-amber-100 font-serif drop-shadow-lg">
            🎆 New Year Special Cake Offers
          </h1>
          <p className="text-base sm:text-lg leading-8 text-cream/90 font-light max-w-2xl mx-auto">
            Welcome the New Year with delicious cakes, exciting discounts, and unforgettable celebrations.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row pt-2">
            <a
              href="#new-year-collection-grid"
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-8 py-3.5 text-sm font-extrabold text-black shadow-xl transition-all duration-300 hover:bg-white hover:scale-105"
            >
              🎂 Shop Now <FaShoppingBag />
            </a>
            <a
              href="#new-year-mega-sale"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105"
            >
              🎁 Explore New Year Deals
            </a>
          </div>
        </div>
      </div>

      {/* 🎉 Happy New Year Sale Banner */}
      <div id="new-year-mega-sale" className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#241a0d] via-[#47341b] to-[#120d06] p-6 text-white shadow-[0_24px_80px_rgba(71,52,27,0.4)] sm:p-8 lg:p-10 border border-amber-400/40">
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-lg animate-pulse">
                <FaGift className="text-amber-950" /> 🎉 Happy New Year Sale
              </span>
              <span className="rounded-full bg-rose-600 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                Flat 25% to 50% OFF
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-amber-200 font-serif">
                Midnight Countdown Special! 🕛
              </h3>
              <ul className="space-y-2 text-sm text-cream/90 font-light">
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-300 text-xs" /> 🥳 <strong>Free Party Hat & New Year Greeting Card</strong> with every order.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-300 text-xs" /> 🚚 <strong>Free Express Midnight Party Delivery</strong> on orders above <strong>₹999</strong>.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-300 text-xs" /> 🎇 <strong>Free Sparkling Party Candle Pack</strong> included.
                </li>
              </ul>
            </div>

            {/* Countdown Box */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <FaClock /> Party Countdown:
              </span>
              <div className="flex items-center gap-2 font-mono">
                <div className="flex flex-col items-center rounded-xl bg-black/60 px-3.5 py-1.5 border border-amber-400/30 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-cream/70">Hours</span>
                </div>
                <span className="text-amber-300 font-bold">:</span>
                <div className="flex flex-col items-center rounded-xl bg-black/60 px-3.5 py-1.5 border border-amber-400/30 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-cream/70">Mins</span>
                </div>
                <span className="text-amber-300 font-bold">:</span>
                <div className="flex flex-col items-center rounded-xl bg-black/60 px-3.5 py-1.5 border border-amber-400/30 min-w-[55px]">
                  <span className="text-xl font-extrabold text-amber-300">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-cream/70">Secs</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                showToast('Applied Happy New Year Sale Coupon! 🎆');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-8 py-3.5 text-xs font-bold text-black shadow-xl transition-all duration-300 hover:bg-white hover:scale-105"
            >
              Shop Now & Claim Offers
            </button>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl min-h-[270px]">
            <img
              src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80"
              alt="Happy New Year Sale Banner"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/70 backdrop-blur-md p-3 text-center border border-amber-400/30">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center justify-center gap-2">
                🎆 Express Midnight Delivery Guaranteed
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Title */}
      <div id="new-year-collection-grid" className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-600 dark:text-amber-400">
              🎆 Midnight Party Menu
            </span>
            <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif">New Year Cake Collection</h2>
          </div>
        </div>

        {/* 🎂 New Year Cake Collection Grid: Desktop 3 / Mobile 1 */}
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

                    {/* Discount Badge */}
                    {product.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-amber-500 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-black shadow-md">
                        🎆 {product.badge}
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
                        New Year Party Bake
                      </span>
                    </div>

                    <p className="text-xs leading-5 text-bakery/75 dark:text-slate-300 line-clamp-2">
                      {product.description}
                    </p>

                    {/* Weight Selection Controls (500g, 1kg, 2kg, 3kg) */}
                    <div className="space-y-1 pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Select Weight:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {['500g', '1kg', '2kg', '3kg'].map((w) => (
                          <button
                            key={w}
                            onClick={() => handleWeightChange(product.id, w)}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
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

      {/* Customer Reviews Section */}
      <div className="space-y-6 rounded-[2.5rem] bg-cream/60 p-6 shadow-soft dark:bg-[#2b1f1a]/80 sm:p-10 border border-amber-300/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-600 dark:text-amber-400">
            Midnight Party Testimonials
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

      {/* Related Festival Offers */}
      <div className="space-y-8 rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-[#1d1915] sm:p-10 border border-bakery/10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-600 dark:text-amber-400">
              More Seasonal Perks
            </span>
            <h3 className="text-3xl font-bold text-bakery dark:text-cream">Related Festival Offers</h3>
          </div>
          <Link to="/offers" className="text-xs font-bold text-amber-600 hover:underline dark:text-amber-300">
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
                <span className="absolute top-3 left-3 rounded-full bg-[#120d0a] px-3 py-0.5 text-[10px] font-bold text-[#FFD700] shadow-sm">
                  {rel.badge}
                </span>
              </div>
              <div className="mt-4 space-y-1">
                <h4 className="text-base font-bold text-bakery dark:text-cream group-hover:text-amber-600 transition-colors">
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
      <div className="rounded-[2.5rem] bg-[#120d06] p-8 text-cream shadow-2xl space-y-8 border border-amber-400/20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <GiCupcake className="text-amber-400 text-xl" /> Akash Sweets New Year Bakery
            </h4>
            <p className="text-xs text-cream/70 leading-5">
              Baking midnight celebration cakes, gold leaf designer bakes, and luxury party hampers for unforgettable New Year celebrations.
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
              <FaMapMarkerAlt className="text-amber-400" /> 132 Countdown Plaza, Midnight District, City Center
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaPhoneAlt className="text-amber-400" /> +91 98765 00000
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaEnvelope className="text-amber-400" /> newyear@akashsweets.com
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Opening Hours</h4>
            <p className="text-xs text-cream/70">Monday - Sunday: 7:00 AM – 1:00 AM</p>
            <p className="text-xs text-amber-400 font-semibold">Special Express Midnight Delivery on Dec 31st</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter Subscription</h4>
            <p className="text-xs text-cream/70">Subscribe for early access party coupons & New Year cake pre-orders.</p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="w-full rounded-full bg-white/10 px-4 py-2 text-xs text-cream outline-none border border-white/20"
              />
              <button
                onClick={() => showToast('Subscribed to New Year Newsletter! 🎆')}
                className="rounded-full bg-amber-400 p-2.5 text-black hover:bg-white transition"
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
                      🎆 New Year Edition
                    </span>
                    <span className="rounded-full bg-emerald-600/10 px-3 py-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      ✨ Freshly Baked Guarantee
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
                    className="w-full rounded-full bg-amber-400 py-3 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-amber-300 shadow-lg"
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

export default NewYearOffersPage;
