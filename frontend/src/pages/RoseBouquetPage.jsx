import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaStar,
  FaHeart,
  FaShoppingBag,
  FaBolt,
  FaCheck,
  FaTruck,
  FaGift,
  FaLeaf,
  FaCalendarAlt,
  FaUser,
  FaCommentAlt,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
  FaInstagram,
  FaFacebook,
  FaPinterest,
  FaRibbon,
} from 'react-icons/fa';
import { GiCupcake, GiSparkles } from 'react-icons/gi';

export const roseBouquetsCollection = [
  {
    id: 'rb-1',
    name: '❤️ Classic Red Rose Bouquet',
    price: 499,
    originalPrice: 649,
    rating: 4.9,
    reviewsCount: 380,
    badge: 'Best Seller',
    description: '12 fresh velvety crimson red roses wrapped in luxury red paper with satin ribbon.',
    image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?auto=format&fit=crop&w=900&q=80',
    roseCount: '12 Roses',
  },
  {
    id: 'rb-2',
    name: '🌹 25 Red Roses Bouquet',
    price: 999,
    originalPrice: 1299,
    rating: 5.0,
    reviewsCount: 510,
    badge: 'Romantic Favorite',
    description: '25 hand-picked long-stem red roses arranged in an elegant spiral presentation.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80',
    roseCount: '25 Roses',
  },
  {
    id: 'rb-3',
    name: '💐 Mixed Rose Bouquet',
    price: 799,
    originalPrice: 999,
    rating: 4.8,
    reviewsCount: 290,
    badge: 'Vibrant Mix',
    description: 'Vibrant mixture of red, pink, white, and yellow roses with baby\'s breath greenery.',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80',
    roseCount: '18 Roses',
  },
  {
    id: 'rb-4',
    name: '🤍 White Rose Bouquet',
    price: 899,
    originalPrice: 1099,
    rating: 4.9,
    reviewsCount: 340,
    badge: 'Pure & Serene',
    description: 'Pure white avalanche roses crafted into a serene and sophisticated bouquet.',
    image: 'https://images.unsplash.com/photo-1533616688419-b7a585564566?auto=format&fit=crop&w=900&q=80',
    roseCount: '20 Roses',
  },
  {
    id: 'rb-5',
    name: '🌸 Pink Rose Bouquet',
    price: 899,
    originalPrice: 1099,
    rating: 4.9,
    reviewsCount: 410,
    badge: 'Sweet Elegance',
    description: 'Soft blush pink roses symbolising grace, gratitude, and sweet romance.',
    image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=900&q=80',
    roseCount: '20 Roses',
  },
  {
    id: 'rb-6',
    name: '👑 Luxury 100 Roses Bouquet',
    price: 3999,
    originalPrice: 4999,
    rating: 5.0,
    reviewsCount: 620,
    badge: 'Grand Luxury',
    description: 'Grand luxury arrangement of 100 premium Ecuadorian red roses wrapped in gold foil.',
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=80',
    roseCount: '100 Roses',
  },
];

const customerReviews = [
  {
    id: 1,
    name: 'Ananya & Rohan',
    rating: 5,
    date: 'February 14, 2026',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    text: 'The 25 Red Roses Bouquet was breathtakingly fresh and fragrant! Delivered right on time with the customized greeting message.',
  },
  {
    id: 2,
    name: 'Vikram Sengupta',
    rating: 5,
    date: 'February 13, 2026',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: 'Ordered the Luxury 100 Roses Bouquet for my wife. The velvet ribbon wrapping and quality of the long-stem roses exceeded all expectations!',
  },
  {
    id: 3,
    name: 'Neha Verma',
    rating: 4.9,
    date: 'February 11, 2026',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    text: 'The Pink Rose Bouquet was so delicate and pretty! Flower stems were kept fresh in moisture wrap. Highly recommended!',
  },
];

const relatedProducts = [
  {
    id: 'rel-cake',
    name: '❤️ Heart Shape Cake',
    price: 999,
    originalPrice: 1299,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=800&q=80',
    link: '/heart-shape-cake',
  },
  {
    id: 'rel-choc',
    name: '🍫 Chocolate Gift Box',
    price: 999,
    originalPrice: 1299,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80',
    link: '/valentines-offers#gifts-section',
  },
  {
    id: 'rel-teddy',
    name: '🧸 Teddy Bear',
    price: 799,
    originalPrice: 999,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=800&q=80',
    link: '/valentines-offers#gifts-section',
  },
  {
    id: 'rel-card',
    name: '💌 Valentine\'s Greeting Cards',
    price: 149,
    originalPrice: 199,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    link: '/valentines-offers#cards-section',
  },
];

const RoseBouquetPage = () => {
  const [recipientName, setRecipientName] = useState('');
  const [greetingMessage, setGreetingMessage] = useState('Happy Valentine\'s Day ❤️');
  const [deliveryDate, setDeliveryDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [selectedRoseCount, setSelectedRoseCount] = useState('25 Roses');
  const [selectedWrapping, setSelectedWrapping] = useState('Classic Red');

  const [quantities, setQuantities] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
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

  return (
    <div className="space-y-16 py-2 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-rose-600 px-6 py-3.5 text-sm font-bold text-white shadow-2xl backdrop-blur-md animate-bounce border border-rose-300/40">
          <FaCheck className="text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 🌹 Hero Section */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-[#2e0915] text-white shadow-2xl min-h-[480px] flex items-center justify-center border border-rose-500/30">
        <img
          src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80"
          alt="Rose Bouquet Hero Background"
          className="absolute inset-0 h-full w-full object-cover opacity-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2e0915]/95 via-[#541228]/80 to-black/50" />

        {/* Ambient Decorative Rose Petals */}
        <span className="absolute top-6 left-6 text-rose-400 text-3xl animate-pulse">🌹</span>
        <span className="absolute bottom-6 right-6 text-pink-300 text-3xl animate-pulse">❤️</span>
        <span className="absolute top-1/2 left-10 text-amber-300 text-2xl animate-bounce">✨</span>

        <div className="relative z-10 p-8 sm:p-14 max-w-4xl text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-400/50 bg-rose-600/30 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-pink-200 backdrop-blur-md">
            <GiSparkles className="text-pink-300 text-base" /> Hand-Picked Floral Elegance
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-pink-100 font-serif drop-shadow-lg">
            🌹 Premium Rose Bouquet
          </h1>

          <p className="text-base sm:text-lg leading-8 text-cream/90 font-light max-w-2xl mx-auto">
            Express your love with a beautiful bouquet of fresh, hand-picked roses crafted for every romantic occasion.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#bouquet-collection"
              className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-8 py-3.5 text-sm font-extrabold text-white shadow-xl transition-all duration-300 hover:bg-rose-500 hover:scale-105"
            >
              🌹 Order Now
            </a>
            <a
              href="#customize-bouquet"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105"
            >
              🎁 Customize Bouquet
            </a>
          </div>
        </div>
      </section>

      {/* 🌹 Rose Bouquet Collection Grid */}
      <section id="bouquet-collection" className="space-y-6 scroll-mt-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-rose-300/20 pb-4 dark:border-white/10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
              🌹 Fresh Floral Selection
            </span>
            <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif mt-1">
              Rose Bouquet Collection
            </h2>
            <p className="text-xs text-bakery/75 dark:text-slate-300">
              Hand-tied fresh roses wrapped in satin ribbon with complimentary greeting note.
            </p>
          </div>
          <span className="text-xs font-bold text-rose-600 dark:text-amber-300">
            Showing {roseBouquetsCollection.length} Bouquet Styles
          </span>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {roseBouquetsCollection.map((product) => {
            const currentQty = quantities[product.id] || 1;
            const isWishlisted = wishlist.includes(product.id);

            return (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-rose-300/30 bg-white/90 backdrop-blur-md shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915]/90 dark:border-white/10"
              >
                <div>
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                    {product.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-rose-600 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                        🌹 {product.badge}
                      </span>
                    )}

                    <div className="absolute right-3 bottom-3 flex flex-col gap-2">
                      <button
                        onClick={() => toggleWishlist(product.id, product.name)}
                        className={`rounded-full p-2.5 shadow-lg backdrop-blur-md transition ${
                          isWishlisted ? 'bg-rose-600 text-white' : 'bg-white/90 text-bakery hover:bg-white'
                        }`}
                        title="Add to Wishlist"
                      >
                        <FaHeart className="text-xs" />
                      </button>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-bakery dark:text-cream group-hover:text-rose-600 transition-colors font-serif">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-1 text-amber-500 text-xs font-bold shrink-0">
                        <FaStar />
                        <span>{product.rating}</span>
                      </div>
                    </div>

                    <p className="text-xs leading-5 text-bakery/75 dark:text-slate-300 line-clamp-2">
                      {product.description}
                    </p>

                    <div className="flex items-baseline justify-between pt-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">
                          ₹{product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-bakery/50 line-through dark:text-slate-400">
                            ₹{product.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-bold text-rose-600 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 px-2 py-0.5 rounded-md border border-rose-200/50">
                        {product.roseCount}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Quantity:
                      </span>
                      <div className="flex items-center rounded-full border border-bakery/15 bg-cream/50 p-1 dark:bg-[#2b2018]">
                        <button
                          onClick={() => handleQuantityChange(product.id, -1)}
                          className="rounded-full p-1.5 text-bakery hover:bg-white dark:text-cream"
                        >
                          -
                        </button>
                        <span className="px-3 text-xs font-bold text-bakery dark:text-cream">
                          {currentQty}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(product.id, 1)}
                          className="rounded-full p-1.5 text-bakery hover:bg-white dark:text-cream"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 flex flex-col gap-2 mt-3">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => toggleWishlist(product.id, product.name)}
                      className={`rounded-full py-2.5 text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                        isWishlisted
                          ? 'bg-rose-600 text-white shadow-md'
                          : 'border border-rose-300/40 bg-white text-rose-600 hover:bg-rose-50 dark:bg-[#251f1a] dark:text-rose-300'
                      }`}
                    >
                      <FaHeart className="text-[10px]" /> Wishlist
                    </button>
                    <button
                      onClick={() =>
                        showToast(`Added ${currentQty} x ${product.name} to Cart! 🛒`)
                      }
                      className="rounded-full bg-pink-600 py-2.5 text-xs font-bold text-white transition hover:bg-pink-500 shadow-md flex items-center justify-center gap-1"
                    >
                      <FaShoppingBag className="text-[10px]" /> Add to Cart
                    </button>
                  </div>
                  <button
                    onClick={() =>
                      showToast(`Redirecting to checkout for ${product.name} ⚡`)
                    }
                    className="w-full rounded-full bg-rose-600 py-2.5 text-xs font-bold text-white transition hover:bg-rose-500 shadow-md flex items-center justify-center gap-1"
                  >
                    <FaBolt className="text-[10px]" /> Buy Now
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 🌹 Customize Your Bouquet Section */}
      <section id="customize-bouquet" className="scroll-mt-6 rounded-[2.5rem] bg-gradient-to-br from-cream/90 via-blush/10 to-cream p-6 shadow-soft dark:bg-gradient-to-br dark:from-[#2b2018] dark:to-[#1e1713] sm:p-10 border border-rose-300/30 space-y-8">
        <div className="space-y-2 text-center max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
            Tailor Your Floral Gift
          </span>
          <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif">
            🎁 Customize Your Bouquet
          </h2>
          <p className="text-xs text-bakery/75 dark:text-slate-300">
            Personalize rose counts, wrapping paper, recipient name, and your greeting card message.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {/* Recipient Name */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-bakery dark:text-cream flex items-center gap-2">
              <FaUser className="text-rose-600" /> 💌 Recipient Name
            </label>
            <input
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="Enter Recipient Name"
              className="w-full rounded-2xl border border-rose-300/40 bg-white p-3.5 text-xs text-bakery outline-none transition focus:border-rose-600 dark:bg-[#15110e] dark:border-white/15 dark:text-cream"
            />
          </div>

          {/* Delivery Date */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-bakery dark:text-cream flex items-center gap-2">
              <FaCalendarAlt className="text-rose-600" /> 📅 Delivery Date
            </label>
            <input
              type="date"
              value={deliveryDate}
              onChange={(e) => setDeliveryDate(e.target.value)}
              className="w-full rounded-2xl border border-rose-300/40 bg-white p-3.5 text-xs text-bakery outline-none transition focus:border-rose-600 dark:bg-[#15110e] dark:border-white/15 dark:text-cream"
            />
          </div>

          {/* Number of Roses */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-bakery dark:text-cream block">
              🌹 Number of Roses
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['12 Roses', '25 Roses', '50 Roses', '100 Roses'].map((rc) => (
                <button
                  key={rc}
                  type="button"
                  onClick={() => setSelectedRoseCount(rc)}
                  className={`rounded-2xl py-2.5 px-2 text-xs font-bold transition-all ${
                    selectedRoseCount === rc
                      ? 'bg-rose-600 text-white shadow-md'
                      : 'bg-white text-bakery border border-rose-200/50 hover:bg-rose-50 dark:bg-[#15110e] dark:text-cream'
                  }`}
                >
                  {rc}
                </button>
              ))}
            </div>
          </div>

          {/* Wrapping Style */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-bakery dark:text-cream block">
              🎀 Wrapping Style
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['Classic Red', 'Luxury Gold', 'Premium Black', 'Transparent Wrap'].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setSelectedWrapping(w)}
                  className={`rounded-2xl py-2.5 px-3 text-xs font-bold transition-all ${
                    selectedWrapping === w
                      ? 'bg-pink-600 text-white shadow-md'
                      : 'bg-white text-bakery border border-pink-200/50 hover:bg-pink-50 dark:bg-[#15110e] dark:text-cream'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {/* Greeting Message */}
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-bakery dark:text-cream flex items-center gap-2">
              <FaCommentAlt className="text-rose-600" /> 💖 Greeting Message
            </label>
            <textarea
              rows={3}
              value={greetingMessage}
              onChange={(e) => setGreetingMessage(e.target.value)}
              placeholder="Happy Valentine's Day ❤️"
              className="w-full rounded-2xl border border-rose-300/40 bg-white p-3.5 text-xs text-bakery outline-none transition focus:border-rose-600 dark:bg-[#15110e] dark:border-white/15 dark:text-cream"
            />
          </div>
        </div>

        {/* Product Features Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 max-w-4xl mx-auto pt-2">
          <div className="flex items-center justify-center gap-1.5 rounded-2xl bg-rose-50 p-3 text-xs font-bold text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 text-center">
            🌹 Fresh Premium Roses
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-2xl bg-pink-50 p-3 text-xs font-bold text-pink-700 dark:bg-pink-950/40 dark:text-pink-300 text-center">
            🚚 Same-Day Delivery
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-2xl bg-amber-50 p-3 text-xs font-bold text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 text-center">
            🎁 Free Gift Wrapping
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-2xl bg-red-50 p-3 text-xs font-bold text-red-700 dark:bg-red-950/40 dark:text-red-300 text-center">
            💌 Free Greeting Card
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-50 p-3 text-xs font-bold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 text-center col-span-2 sm:col-span-1">
            ❄️ Freshness Guaranteed
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="max-w-4xl mx-auto pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => showToast('Added Customized Rose Bouquet to Wishlist ❤️')}
            className="rounded-full border border-rose-300/50 bg-white py-3.5 text-xs font-extrabold text-rose-600 transition hover:bg-rose-50 dark:bg-[#15110e] dark:text-rose-300 shadow-md flex items-center justify-center gap-2"
          >
            <FaHeart /> ❤️ Add to Wishlist
          </button>

          <button
            onClick={() =>
              showToast(
                `Added Customized ${selectedRoseCount} Bouquet (${selectedWrapping}) to Cart! 🛒`
              )
            }
            className="rounded-full bg-pink-600 py-3.5 text-xs font-extrabold text-white transition hover:bg-pink-500 shadow-xl flex items-center justify-center gap-2"
          >
            <FaShoppingBag /> 🛒 Add to Cart
          </button>

          <button
            onClick={() =>
              showToast(
                `Proceeding to checkout for ${selectedRoseCount} Bouquet (${selectedWrapping})! ⚡`
              )
            }
            className="rounded-full bg-rose-600 py-3.5 text-xs font-extrabold text-white transition hover:bg-rose-500 shadow-xl flex items-center justify-center gap-2"
          >
            <FaBolt /> ⚡ Buy Now
          </button>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="space-y-6 rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-[#1d1915] sm:p-10 border border-rose-300/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
            Real Customer Happiness
          </span>
          <h3 className="text-3xl font-bold text-bakery dark:text-cream font-serif">Customer Reviews</h3>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {customerReviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-rose-300/30 bg-cream/30 p-6 shadow-sm dark:bg-[#251f1a] dark:border-white/10 space-y-3"
            >
              <div className="flex items-center gap-3">
                <img src={rev.image} alt={rev.name} className="h-12 w-12 rounded-full object-cover shadow-sm ring-2 ring-rose-400/40" />
                <div>
                  <h4 className="text-sm font-bold text-bakery dark:text-cream">{rev.name}</h4>
                  <div className="flex text-amber-500 text-xs">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  <span className="text-[10px] text-bakery/50 dark:text-slate-400">{rev.date}</span>
                </div>
              </div>
              <p className="text-xs leading-5 text-bakery/75 dark:text-slate-300 italic">
                "{rev.text}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products Section */}
      <section className="space-y-8 rounded-[2.5rem] bg-cream/60 p-6 shadow-soft dark:bg-[#2b1f1a]/80 sm:p-10 border border-rose-300/20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
              Romantic Pairings
            </span>
            <h3 className="text-3xl font-bold text-bakery dark:text-cream font-serif">Related Products</h3>
          </div>
          <Link to="/valentines-offers" className="text-xs font-bold text-rose-600 hover:underline dark:text-rose-400">
            View All Valentine Offers →
          </Link>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((rel) => (
            <div
              key={rel.id}
              className="group relative overflow-hidden rounded-[2rem] bg-white p-4 shadow-sm transition hover:-translate-y-1.5 hover:shadow-xl dark:bg-[#1d1915] flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden rounded-2xl">
                  <img src={rel.image} alt={rel.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold text-amber-300 backdrop-blur-md">
                    <FaStar /> {rel.rating}
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <h4 className="text-sm font-bold text-bakery dark:text-cream group-hover:text-rose-600 transition-colors font-serif">
                    {rel.name}
                  </h4>
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-extrabold text-rose-600 dark:text-rose-400">₹{rel.price}</span>
                    <span className="text-xs text-bakery/50 line-through dark:text-slate-400">₹{rel.originalPrice}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to={rel.link}
                  className="w-full rounded-full bg-pink-600 py-2 text-center text-xs font-bold text-white transition hover:bg-pink-500 block shadow-sm"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bakery Footer Section */}
      <footer className="rounded-[2.5rem] bg-[#1a0810] p-8 text-cream shadow-2xl space-y-8 border border-pink-400/20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <GiCupcake className="text-pink-400 text-xl" /> Akash Sweets Floral Studio
            </h4>
            <p className="text-xs text-cream/70 leading-5">
              Handcrafting heart-shaped Red Velvet cakes, Belgian chocolate truffles, red rose bouquets & romantic gifts.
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
              <FaMapMarkerAlt className="text-pink-400" /> 131 Valentine Avenue, Romance Hub, City Center
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaPhoneAlt className="text-pink-400" /> +91 98765 11111
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaEnvelope className="text-pink-400" /> valentine@akashsweets.com
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Opening Hours</h4>
            <p className="text-xs text-cream/70">Monday - Sunday: 8:00 AM – 11:59 PM</p>
            <p className="text-xs text-pink-400 font-semibold">Special Express Midnight Delivery Available</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter Subscription</h4>
            <p className="text-xs text-cream/70">Subscribe for secret Valentine discount coupon codes & romantic hampers.</p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="w-full rounded-full bg-white/10 px-4 py-2 text-xs text-cream outline-none border border-white/20"
              />
              <button
                onClick={() => showToast('Subscribed to Rose Bouquet Newsletter! 🌹')}
                className="rounded-full bg-rose-600 p-2.5 text-white hover:bg-white hover:text-rose-700 transition"
              >
                <FaPaperPlane className="text-xs" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RoseBouquetPage;
