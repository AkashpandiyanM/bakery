import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaStar,
  FaHeart,
  FaShoppingBag,
  FaBolt,
  FaCheck,
  FaTag,
  FaClock,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaPaperPlane,
  FaInstagram,
  FaFacebook,
  FaPinterest,
  FaPercent,
  FaCopy,
} from 'react-icons/fa';
import { GiSparkles } from 'react-icons/gi';

export const discountCardsCollection = [
  {
    id: 'disc-1',
    name: '❤️ Forever Love Card',
    price: 159,
    originalPrice: 199,
    discountPercentage: 20,
    rating: 5.0,
    reviewsCount: 320,
    badge: 'FLAT 20% OFF',
    description: 'Classic red foil heart-embossed card crafted on heavy textured cardstock with printed romantic poem inside.',
    image: 'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'disc-2',
    name: '🌹 Romantic Rose Card',
    price: 199,
    originalPrice: 249,
    discountPercentage: 20,
    rating: 5.0,
    reviewsCount: 410,
    badge: 'FLAT 20% OFF',
    description: 'Floral keepsake greeting card adorned with metallic gold foil rose rosettes and luxury velvet envelope.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'disc-3',
    name: '💕 Couple Greeting Card',
    price: 239,
    originalPrice: 299,
    discountPercentage: 20,
    rating: 5.0,
    reviewsCount: 290,
    badge: 'FLAT 20% OFF',
    description: 'Dual-heart couples card with metallic rose-gold typography and blank space for custom hand-written message.',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'disc-4',
    name: '💖 Heart Pop-Up Card',
    price: 319,
    originalPrice: 399,
    discountPercentage: 20,
    rating: 5.0,
    reviewsCount: 540,
    badge: 'FLAT 20% OFF',
    description: 'Intricate 3D laser-cut pop-up card unfolding into a magical romantic rose garden with heart silhouettes.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'disc-5',
    name: '💌 Personalized Love Card',
    price: 399,
    originalPrice: 499,
    discountPercentage: 20,
    rating: 5.0,
    reviewsCount: 620,
    badge: 'FLAT 20% OFF',
    description: 'Custom photo-printed luxury card with gold foil calligraphic name embedding and scented envelope seal.',
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'disc-6',
    name: '✨ Luxury Handmade Card',
    price: 479,
    originalPrice: 599,
    discountPercentage: 20,
    rating: 5.0,
    reviewsCount: 480,
    badge: 'FLAT 20% OFF',
    description: 'Artisan handcrafted card with real pressed dried rose petals, delicate lace border, and royal wax seal stamp.',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80',
  },
];

const customerReviews = [
  {
    id: 1,
    name: 'Devika & Kabir',
    rating: 5,
    date: 'February 14, 2026',
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
    text: 'Claimed the 20% OFF discount on the Heart Pop-Up Card! Delivery was fast and quality is beyond expectation.',
  },
  {
    id: 2,
    name: 'Manish Rawat',
    rating: 5,
    date: 'February 11, 2026',
    image: 'https://randomuser.me/api/portraits/men/42.jpg',
    text: 'Great pricing with the 20% coupon code LOVE20. The cardstock is thick and high quality with gold metallic accents.',
  },
];

export default function LoveGreetingCardDiscountPage() {
  const [toastMessage, setToastMessage] = useState('');
  const [wishlist, setWishlist] = useState({});
  const [cartCount, setCartCount] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const toggleWishlist = (id, name) => {
    setWishlist((prev) => {
      const updated = { ...prev, [id]: !prev[id] };
      showToast(updated[id] ? `Added ${name} to Wishlist! ❤️` : `Removed ${name} from Wishlist`);
      return updated;
    });
  };

  const handleAddToCart = (name) => {
    setCartCount((prev) => prev + 1);
    showToast(`Added ${name} (20% OFF) to Cart! 🛒`);
  };

  const handleBuyNow = (name) => {
    showToast(`Redirecting to Checkout for ${name}... ⚡`);
  };

  const copyPromoCode = () => {
    navigator.clipboard.writeText('LOVE20');
    setCopiedCode(true);
    showToast('Copied promo coupon code LOVE20! 🏷️');
    setTimeout(() => setCopiedCode(false), 3000);
  };

  return (
    <div className="min-h-screen bg-cream/40 text-bakery dark:bg-[#120e0c] dark:text-cream space-y-16 pb-20">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-rose-600 px-6 py-3.5 text-sm font-bold text-white shadow-2xl backdrop-blur-md animate-bounce border border-rose-300/40">
          <FaCheck className="text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 🎉 HERO SECTION */}
      {/* ------------------------------------------------------------- */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-[#2a0410] text-white shadow-[0_25px_70px_rgba(225,29,72,0.35)] min-h-[520px] flex items-center border border-rose-400/40 p-6 sm:p-12 lg:p-16">
        {/* Full-Width HD Background */}
        <img
          src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=2000&q=80"
          alt="Flat 20% OFF Love Greeting Cards"
          className="absolute inset-0 h-full w-full object-cover opacity-45 filter brightness-90 contrast-110 scale-105"
        />

        {/* Romantic Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#21020a]/95 via-[#4a0417]/85 to-[#180107]/80 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-400/20 via-pink-600/10 to-transparent pointer-events-none" />

        {/* Heart Animations & Rose Petals */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <span className="absolute top-10 left-10 text-3xl text-rose-400 animate-pulse">🌸</span>
          <span className="absolute top-1/3 left-1/4 text-2xl text-pink-300 animate-bounce duration-1000">💖</span>
          <span className="absolute bottom-10 left-16 text-3xl text-rose-500 animate-pulse">🌹</span>
          <span className="absolute top-12 right-1/4 text-xl text-amber-300 animate-pulse">✨</span>
          <span className="absolute bottom-16 right-1/3 text-2xl text-pink-400 animate-bounce">❤️</span>
        </div>

        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-500/20 px-5 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-amber-200 backdrop-blur-md shadow-lg">
              <FaPercent className="text-amber-300 text-xs" /> Limited Time Valentine Discount
            </span>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white font-serif leading-tight drop-shadow-xl">
              🏷️ Flat 20% OFF on <span className="bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">Love Greeting Cards</span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-pink-100/90 font-light max-w-xl mx-auto lg:mx-0">
              Enjoy an exclusive <strong>20% discount</strong> on all premium Valentine's Greeting Cards for a limited time. Express your feelings with handcrafted perfection!
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#discount-collection"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 px-8 py-4 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(225,29,72,0.5)] transition-all duration-300 hover:from-rose-500 hover:to-pink-500 hover:scale-105 border border-rose-300/40"
              >
                🏷️ Shop 20% OFF Collection
              </a>
              <button
                onClick={copyPromoCode}
                className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-8 py-4 text-sm font-extrabold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/30 hover:scale-105 border border-pink-200/40 shadow-lg"
              >
                {copiedCode ? <FaCheck className="text-emerald-400" /> : <FaCopy />}
                <span>Use Coupon: LOVE20</span>
              </button>
            </div>
          </div>

          {/* Right Column Featured Banner */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group max-w-md w-full">
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-amber-400 via-rose-500 to-pink-500 opacity-70 blur-xl group-hover:opacity-100 transition duration-500 animate-pulse" />
              <div className="relative overflow-hidden rounded-3xl border-2 border-pink-300/40 bg-rose-950/50 p-3 shadow-2xl backdrop-blur-md">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] sm:aspect-square">
                  <img
                    src="https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=1000&q=80"
                    alt="Flat 20% OFF Greeting Cards"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-black uppercase text-black shadow-lg">
                    FLAT 20% OFF
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/80 backdrop-blur-md p-3 text-center border border-pink-400/40">
                    <span className="text-xs font-extrabold text-amber-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
                      💖 Automatic 20% Savings Applied
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 🏷️ DISCOUNT PRODUCTS GRID */}
      {/* ------------------------------------------------------------- */}
      <section id="discount-collection" className="space-y-8 scroll-mt-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-rose-300/20 pb-4 dark:border-white/10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
              🏷️ 20% Discounted Collection
            </span>
            <h2 className="text-3xl font-extrabold text-bakery dark:text-cream font-serif mt-1">
              Love Greeting Cards (Flat 20% OFF)
            </h2>
            <p className="text-xs sm:text-sm text-bakery/75 dark:text-slate-300">
              Handcrafted romantic cards with instant 20% discount applied.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-4 py-1.5 text-xs font-extrabold text-amber-800 dark:text-amber-300 border border-amber-400/40">
            🏷️ Use Coupon Code: <strong>LOVE20</strong>
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {discountCardsCollection.map((card) => {
            const isWish = !!wishlist[card.id];
            return (
              <div
                key={card.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-rose-300/30 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
              >
                <div className="space-y-4">
                  {/* Card Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-rose-100 dark:bg-rose-950/40">
                    <img
                      src={card.image}
                      alt={card.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                    {/* 20% OFF Badge */}
                    <span className="absolute top-3 left-3 rounded-full bg-gradient-to-r from-amber-500 to-rose-600 px-3.5 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow-lg">
                      {card.badge}
                    </span>

                    {/* Wishlist Toggle Button */}
                    <button
                      onClick={() => toggleWishlist(card.id, card.name)}
                      className={`absolute top-3 right-3 rounded-full p-2.5 backdrop-blur-md transition-all ${
                        isWish
                          ? 'bg-rose-600 text-white shadow-lg'
                          : 'bg-white/70 text-bakery hover:bg-white dark:bg-black/60 dark:text-cream'
                      }`}
                      title="Add to Wishlist"
                    >
                      <FaHeart className={`text-xs ${isWish ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Card Details */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1 text-amber-400 text-xs">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                      <span className="ml-1 text-[11px] font-bold text-bakery/60 dark:text-slate-400">
                        ({card.reviewsCount})
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-bakery dark:text-cream font-serif">
                      {card.name}
                    </h3>

                    <p className="text-xs text-bakery/70 dark:text-slate-300 font-light line-clamp-2">
                      {card.description}
                    </p>

                    <div className="flex items-baseline gap-2.5 pt-1">
                      <span className="text-xl font-extrabold text-rose-600 dark:text-rose-400">
                        ₹{card.price}
                      </span>
                      <span className="text-xs text-bakery/50 dark:text-slate-500 line-through">
                        ₹{card.originalPrice}
                      </span>
                      <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400">
                        Save ₹{card.originalPrice - card.price} (20% OFF)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-4 border-t border-rose-100 dark:border-white/10 mt-4">
                  <button
                    onClick={() => handleAddToCart(card.name)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 transition hover:bg-rose-600 hover:text-white dark:bg-rose-950/40 dark:border-rose-800 dark:text-pink-300 dark:hover:bg-rose-600 dark:hover:text-white"
                  >
                    <FaShoppingBag className="text-[10px]" /> Cart
                  </button>
                  <button
                    onClick={() => handleBuyNow(card.name)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-rose-600 px-3 py-2 text-xs font-extrabold text-white shadow-md transition hover:bg-rose-500 hover:scale-105"
                  >
                    <FaBolt className="text-[10px]" /> Buy Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* CUSTOMER REVIEWS */}
      {/* ------------------------------------------------------------- */}
      <section className="space-y-6 rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-[#1d1915] sm:p-10 border border-rose-300/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
            Verified Discount Buyers
          </span>
          <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif">Customer Reviews</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {customerReviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-rose-300/30 bg-cream/30 p-6 shadow-sm dark:bg-[#251f1a] dark:border-white/10 space-y-3"
            >
              <div className="flex items-center gap-3">
                <img src={rev.image} alt={rev.name} className="h-12 w-12 rounded-full object-cover shadow-sm ring-2 ring-rose-400/40" />
                <div>
                  <h4 className="text-sm font-bold text-bakery dark:text-cream font-serif">{rev.name}</h4>
                  <span className="text-[10px] text-bakery/60 dark:text-slate-400">{rev.date}</span>
                </div>
              </div>
              <div className="flex text-amber-400 text-xs">
                {[...Array(rev.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="text-xs text-bakery/80 dark:text-slate-300 leading-relaxed font-light">
                "{rev.text}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-16 rounded-[2.5rem] bg-[#1a040b] text-pink-100 p-8 sm:p-12 border border-rose-900/50 shadow-2xl space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-extrabold font-serif text-white">🌹 Akash Sweets & Bakery</h3>
            <p className="text-xs text-pink-200/80 font-light mt-1">125 Grand Royal Boulevard, Bakery Square | +91 98765 43210</p>
          </div>
          <Link
            to="/valentines-greeting-cards"
            className="rounded-full bg-rose-600 px-6 py-2.5 text-xs font-bold text-white shadow-lg hover:bg-rose-500"
          >
            ← Back to Greeting Cards
          </Link>
        </div>
      </footer>
    </div>
  );
}
