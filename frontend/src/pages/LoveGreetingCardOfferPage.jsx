import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaStar,
  FaHeart,
  FaShoppingBag,
  FaBolt,
  FaCheck,
  FaGift,
  FaTag,
  FaClock,
  FaTruck,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaPaperPlane,
  FaInstagram,
  FaFacebook,
  FaPinterest,
  FaTimes,
  FaCopy,
} from 'react-icons/fa';
import { GiSparkles, GiLoveLetter } from 'react-icons/gi';

export const loveGreetingCardsOfferCollection = [
  {
    id: 'lgc-1',
    name: '❤️ Forever Love Card',
    price: 149,
    originalPrice: 199,
    rating: 5.0,
    reviewsCount: 320,
    badge: 'Buy 2 Get 1 FREE',
    description: 'Classic red foil heart-embossed card crafted on heavy textured cardstock with printed romantic poem inside.',
    image: 'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'lgc-2',
    name: '🌹 Romantic Rose Card',
    price: 199,
    originalPrice: 249,
    rating: 5.0,
    reviewsCount: 410,
    badge: 'Buy 2 Get 1 FREE',
    description: 'Floral keepsake greeting card adorned with metallic gold foil rose rosettes and luxury velvet envelope.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'lgc-3',
    name: '💕 You & Me Forever Card',
    price: 249,
    originalPrice: 299,
    rating: 5.0,
    reviewsCount: 290,
    badge: 'Buy 2 Get 1 FREE',
    description: 'Dual-heart couples card with metallic rose-gold typography and blank space for custom hand-written message.',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'lgc-4',
    name: '💖 Heart Pop-Up Card',
    price: 299,
    originalPrice: 399,
    rating: 5.0,
    reviewsCount: 540,
    badge: 'Buy 2 Get 1 FREE',
    description: 'Intricate 3D laser-cut pop-up card unfolding into a magical romantic rose garden with heart silhouettes.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'lgc-5',
    name: '✨ Luxury Handmade Card',
    price: 399,
    originalPrice: 499,
    rating: 5.0,
    reviewsCount: 480,
    badge: 'Buy 2 Get 1 FREE',
    description: 'Artisan handcrafted card with real pressed dried rose petals, delicate lace border, and royal wax seal stamp.',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'lgc-6',
    name: '🎁 Personalized Love Card',
    price: 499,
    originalPrice: 599,
    rating: 5.0,
    reviewsCount: 620,
    badge: 'Buy 2 Get 1 FREE',
    description: 'Custom photo-printed luxury card with gold foil calligraphic name embedding and scented envelope seal.',
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80',
  },
];

const customerReviews = [
  {
    id: 1,
    name: 'Priya & Siddharth',
    rating: 5,
    date: 'February 14, 2026',
    image: 'https://randomuser.me/api/portraits/women/45.jpg',
    text: 'The Buy 2 Get 1 FREE offer was incredible! The 3D Heart Pop-Up card was stunning and my partner loved the hand-written note option.',
  },
  {
    id: 2,
    name: 'Aarav Malhotra',
    rating: 5,
    date: 'February 12, 2026',
    image: 'https://randomuser.me/api/portraits/men/36.jpg',
    text: 'Luxury Handmade card quality is top notch. Real rose petals pressed on thick textured paper with a wax seal stamp. Highly recommended!',
  },
  {
    id: 3,
    name: 'Riya Sharma',
    rating: 5,
    date: 'February 10, 2026',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    text: 'Fast express delivery and beautiful gift envelope included for free. Amazing deal for Valentine’s Day shopping.',
  },
];

const relatedProducts = [
  {
    id: 'rel-1',
    name: '❤️ Heart Shape Red Velvet Cake',
    price: 799,
    originalPrice: 999,
    rating: 5.0,
    reviewsCount: 740,
    image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=800&q=80',
    link: '/heart-shape-cake',
    category: 'Cake',
  },
  {
    id: 'rel-2',
    name: '🌹 Red Rose Bouquet',
    price: 499,
    originalPrice: 649,
    rating: 4.9,
    reviewsCount: 450,
    image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?auto=format&fit=crop&w=800&q=80',
    link: '/rose-bouquet',
    category: 'Roses',
  },
  {
    id: 'rel-3',
    name: '🍫 Chocolate Gift Box',
    price: 999,
    originalPrice: 1299,
    rating: 5.0,
    reviewsCount: 520,
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80',
    link: '/chocolate-gift-box',
    category: 'Chocolates',
  },
  {
    id: 'rel-4',
    name: '🧸 Plush Teddy Bear',
    price: 799,
    originalPrice: 999,
    rating: 4.8,
    reviewsCount: 380,
    image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=800&q=80',
    link: '/valentines-offers',
    category: 'Gifts',
  },
];

export default function LoveGreetingCardOfferPage() {
  const [toastMessage, setToastMessage] = useState('');
  const [wishlist, setWishlist] = useState({});
  const [cartCount, setCartCount] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [selectedCards, setSelectedCards] = useState([
    loveGreetingCardsOfferCollection[0],
    loveGreetingCardsOfferCollection[1],
  ]);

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
    showToast(`Added ${name} to Cart! 🛒`);
  };

  const handleBuyNow = (name) => {
    showToast(`Redirecting to Checkout for ${name}... ⚡`);
  };

  const copyPromoCode = () => {
    navigator.clipboard.writeText('CARD2GET1FREE');
    setCopiedCode(true);
    showToast('Copied promo coupon code CARD2GET1FREE! 🎁');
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
      {/* 💝 HERO SECTION */}
      {/* ------------------------------------------------------------- */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-[#2a0410] text-white shadow-[0_25px_70px_rgba(225,29,72,0.35)] min-h-[540px] flex items-center border border-rose-400/40 p-6 sm:p-12 lg:p-16">
        {/* Full-Width HD Background */}
        <img
          src="https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=2000&q=80"
          alt="Love Greeting Cards Background"
          className="absolute inset-0 h-full w-full object-cover opacity-40 filter brightness-90 contrast-110 scale-105"
        />

        {/* Romantic Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#21020a]/95 via-[#4a0417]/85 to-[#180107]/80 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-400/20 via-pink-600/10 to-transparent pointer-events-none" />

        {/* Ambient Decorative Floating Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <span className="absolute top-10 left-10 text-3xl text-rose-400 animate-pulse">🌸</span>
          <span className="absolute top-1/3 left-1/4 text-2xl text-pink-300 animate-bounce duration-1000">💖</span>
          <span className="absolute bottom-10 left-16 text-3xl text-rose-500 animate-pulse">🌹</span>
          <span className="absolute top-12 right-1/4 text-xl text-amber-300 animate-pulse">✨</span>
          <span className="absolute bottom-16 right-1/3 text-2xl text-pink-400 animate-bounce">❤️</span>
        </div>

        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Content Left */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-500/20 px-5 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-amber-200 backdrop-blur-md shadow-lg">
              <GiSparkles className="text-amber-300 text-sm animate-spin duration-3000" /> 💝 Valentine Exclusive Offer
            </span>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white font-serif leading-tight drop-shadow-xl">
              💝 Buy 2 Greeting Cards & <span className="bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">Get 1 FREE</span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-pink-100/90 font-light max-w-xl mx-auto lg:mx-0">
              Celebrate love with our exclusive Valentine's Greeting Card Offer. Buy any 2 premium greeting cards and receive 1 greeting card absolutely FREE!
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#offer-collection"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 px-8 py-4 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(225,29,72,0.5)] transition-all duration-300 hover:from-rose-500 hover:to-pink-500 hover:scale-105 border border-rose-300/40"
              >
                💌 Shop Offer
              </a>
              <a
                href="#combo-preview"
                className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-8 py-4 text-sm font-extrabold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/30 hover:scale-105 border border-pink-200/40 shadow-lg"
              >
                🎁 Claim Free Card
              </a>
            </div>
          </div>

          {/* Featured Right Card Showcase */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group max-w-md w-full">
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-amber-400 via-pink-500 to-rose-600 opacity-70 blur-xl group-hover:opacity-100 transition duration-500 animate-pulse" />
              <div className="relative overflow-hidden rounded-3xl border-2 border-pink-300/40 bg-rose-950/50 p-3 shadow-2xl backdrop-blur-md">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] sm:aspect-square">
                  <img
                    src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80"
                    alt="Love Greeting Cards Preview"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 rounded-full bg-amber-400 px-3 py-1 text-xs font-black uppercase text-black shadow-lg">
                    Buy 2 Get 1 FREE
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/80 backdrop-blur-md p-3 text-center border border-pink-400/40">
                    <span className="text-xs font-extrabold text-amber-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
                      💌 3D Heart Pop-Up & Handmade Cards
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 💌 OFFER COLLECTION */}
      {/* ------------------------------------------------------------- */}
      <section id="offer-collection" className="space-y-8 scroll-mt-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-rose-300/20 pb-4 dark:border-white/10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
              💌 Premium Selection
            </span>
            <h2 className="text-3xl font-extrabold text-bakery dark:text-cream font-serif mt-1">
              Love Greeting Cards Collection
            </h2>
            <p className="text-xs sm:text-sm text-bakery/75 dark:text-slate-300">
              Pick any 3 cards — automatically get the lowest priced card 100% FREE at checkout!
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600/10 px-4 py-1.5 text-xs font-extrabold text-rose-700 dark:bg-rose-950/60 dark:text-pink-300 border border-rose-400/30">
            🎁 Offer Applied: Buy 2 Get 1 FREE
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loveGreetingCardsOfferCollection.map((card) => {
            const isWish = !!wishlist[card.id];
            return (
              <div
                key={card.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-rose-300/30 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
              >
                <div className="space-y-4">
                  {/* Card Image Container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-rose-100 dark:bg-rose-950/40">
                    <img
                      src={card.image}
                      alt={card.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                    {/* Offer Badge */}
                    <span className="absolute top-3 left-3 rounded-full bg-rose-600 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md">
                      {card.badge}
                    </span>

                    {/* Wishlist Button */}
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

                  {/* Card Info */}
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
                      <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                        Save ₹{card.originalPrice - card.price}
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
      {/* 🎉 OFFER DETAILS */}
      {/* ------------------------------------------------------------- */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-rose-900 via-pink-900 to-red-950 text-white p-8 sm:p-12 shadow-2xl border border-pink-400/30">
        <div className="relative z-10 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-black shadow-md">
              <FaTag /> Special Offer Terms
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-pink-100">
              🎉 Valentine's Special Offer Details
            </h2>

            <ul className="space-y-3.5 text-sm sm:text-base text-pink-100/90 font-light">
              <li className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs text-black font-extrabold">✓</span>
                Buy any <strong>2 Greeting Cards</strong> from our offer collection.
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs text-black font-extrabold">✓</span>
                Get <strong>1 Greeting Card FREE</strong> of equal or lesser value.
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs text-black font-extrabold">✓</span>
                Includes <Link to="/free-premium-envelope" className="underline font-bold text-amber-300 hover:text-white">Free Premium Velvet Gift Envelope</Link> with wax seal.
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs text-black font-extrabold">✓</span>
                Includes <strong>Free Personalized Message Printing</strong> inside every card.
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs text-black font-extrabold">✓</span>
                Or get <Link to="/love-greeting-card-discount" className="underline font-bold text-amber-300 hover:text-white">Flat 20% OFF</Link> on single card purchases!
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-3xl bg-white/10 p-6 border border-white/20 backdrop-blur-md text-center space-y-4">
            <GiLoveLetter className="text-5xl text-amber-300 animate-bounce" />
            <h3 className="text-xl font-bold font-serif text-pink-100">Claim Offer Coupon</h3>
            <div className="flex items-center gap-2 rounded-2xl bg-black/40 px-5 py-3 border border-amber-300/40 font-mono text-lg font-extrabold text-amber-300">
              <span>CARD2GET1FREE</span>
              <button
                onClick={copyPromoCode}
                className="ml-2 rounded-full p-2 hover:bg-white/20 transition text-white"
              >
                {copiedCode ? <FaCheck className="text-emerald-400" /> : <FaCopy />}
              </button>
            </div>
            <p className="text-xs text-pink-200 font-light">
              Apply code at cart or checkout to get 3rd card free automatically!
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 🎁 COMBO PREVIEW */}
      {/* ------------------------------------------------------------- */}
      <section id="combo-preview" className="space-y-6 rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-[#1d1915] sm:p-10 border border-rose-300/20 scroll-mt-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-rose-300/20 pb-4 dark:border-white/10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
              🎁 Popular Combo Example
            </span>
            <h2 className="text-3xl font-extrabold text-bakery dark:text-cream font-serif mt-1">
              Example 3-Card Valentine Combo
            </h2>
          </div>
          <span className="text-xs font-bold text-amber-600 dark:text-amber-300">
            Total Savings: ₹299 (FREE 3rd Card!)
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Item 1 */}
          <div className="flex items-center gap-4 rounded-2xl border border-rose-300/30 bg-cream/30 p-4 dark:bg-[#251f1a]">
            <img
              src="https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=300&q=80"
              alt="Forever Love Card"
              className="h-20 w-20 rounded-xl object-cover shadow-md"
            />
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">Card 1</span>
              <h4 className="text-sm font-bold text-bakery dark:text-cream font-serif">❤️ Forever Love Card</h4>
              <span className="text-sm font-extrabold text-rose-600 dark:text-rose-400">₹149</span>
            </div>
          </div>

          {/* Item 2 */}
          <div className="flex items-center gap-4 rounded-2xl border border-rose-300/30 bg-cream/30 p-4 dark:bg-[#251f1a]">
            <img
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80"
              alt="Romantic Rose Card"
              className="h-20 w-20 rounded-xl object-cover shadow-md"
            />
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">Card 2</span>
              <h4 className="text-sm font-bold text-bakery dark:text-cream font-serif">🌹 Romantic Rose Card</h4>
              <span className="text-sm font-extrabold text-rose-600 dark:text-rose-400">₹199</span>
            </div>
          </div>

          {/* Free Item 3 */}
          <div className="relative flex items-center gap-4 rounded-2xl border-2 border-dashed border-amber-400 bg-amber-500/10 p-4 dark:bg-amber-400/5">
            <span className="absolute -top-3 right-3 rounded-full bg-amber-400 px-3 py-0.5 text-[10px] font-black uppercase text-black shadow-md">
              100% FREE
            </span>
            <img
              src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=300&q=80"
              alt="Heart Pop-Up Card"
              className="h-20 w-20 rounded-xl object-cover shadow-md ring-2 ring-amber-400"
            />
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-300">Free Card 3</span>
              <h4 className="text-sm font-bold text-bakery dark:text-cream font-serif">💖 Heart Pop-Up Card</h4>
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">FREE</span>
                <span className="text-xs line-through text-bakery/50 dark:text-slate-500">₹299</span>
              </div>
            </div>
          </div>
        </div>

        {/* Combo Total Summary */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-rose-50 p-6 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-pink-300">
              Combo Summary
            </span>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-bakery dark:text-cream font-serif">Total: ₹348</span>
              <span className="text-sm line-through text-bakery/50 dark:text-slate-400">Value ₹647</span>
              <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-extrabold text-white">Save ₹299!</span>
            </div>
          </div>
          <button
            onClick={() => {
              setCartCount((prev) => prev + 3);
              showToast('Added 3-Card Combo (Buy 2 Get 1 FREE) to Cart! 🛒');
            }}
            className="w-full sm:w-auto rounded-full bg-rose-600 px-8 py-3.5 text-xs font-extrabold text-white shadow-xl transition hover:bg-rose-500 hover:scale-105"
          >
            🛒 Add 3-Card Combo to Cart
          </button>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* CUSTOMER REVIEWS */}
      {/* ------------------------------------------------------------- */}
      <section className="space-y-6 rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-[#1d1915] sm:p-10 border border-rose-300/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
            Happy Couples & Buyers
          </span>
          <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif">Customer Reviews</h2>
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

      {/* ------------------------------------------------------------- */}
      {/* RELATED PRODUCTS */}
      {/* ------------------------------------------------------------- */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-rose-300/20 pb-4 dark:border-white/10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
              🌹 Complete Your Gift
            </span>
            <h2 className="text-3xl font-extrabold text-bakery dark:text-cream font-serif mt-1">
              Related Valentine Products
            </h2>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((prod) => (
            <div
              key={prod.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-rose-300/30 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#1d1915] dark:border-white/10"
            >
              <div className="space-y-3">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-rose-600 px-2.5 py-0.5 text-[9px] font-extrabold uppercase text-white">
                    {prod.category}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-amber-400 text-[10px]">
                    <FaStar />
                    <span className="font-bold text-bakery/60 dark:text-slate-400">
                      {prod.rating} ({prod.reviewsCount})
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-bakery dark:text-cream font-serif line-clamp-1">
                    {prod.name}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-extrabold text-rose-600 dark:text-rose-400">
                      ₹{prod.price}
                    </span>
                    <span className="text-xs text-bakery/50 line-through">₹{prod.originalPrice}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-rose-100 dark:border-white/10 mt-3">
                <Link
                  to={prod.link}
                  className="inline-flex items-center justify-center rounded-full border border-rose-300 bg-rose-50 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-600 hover:text-white dark:bg-rose-950/40 dark:text-pink-300"
                >
                  View
                </Link>
                <button
                  onClick={() => handleAddToCart(prod.name)}
                  className="inline-flex items-center justify-center rounded-full bg-rose-600 py-1.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-rose-500"
                >
                  Add Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* FOOTER */}
      {/* ------------------------------------------------------------- */}
      <footer className="mt-16 rounded-[2.5rem] bg-[#1a040b] text-pink-100 p-8 sm:p-12 border border-rose-900/50 shadow-2xl space-y-10">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Store Info */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-2xl font-extrabold font-serif text-white flex items-center gap-2">
              🌹 Akash Sweets & Bakery
            </h3>
            <p className="text-xs text-pink-200/80 leading-relaxed font-light">
              Crafting artisan sweets, luxury cakes, romantic rose hampers & handcrafted Valentine greeting cards since 1998.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="rounded-full bg-white/10 p-3 hover:bg-rose-600 transition text-white">
                <FaInstagram />
              </a>
              <a href="#" className="rounded-full bg-white/10 p-3 hover:bg-rose-600 transition text-white">
                <FaFacebook />
              </a>
              <a href="#" className="rounded-full bg-white/10 p-3 hover:bg-rose-600 transition text-white">
                <FaPinterest />
              </a>
            </div>
          </div>

          {/* Quick Contact & Address */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-extrabold uppercase tracking-widest text-amber-300">
              Contact & Store Location
            </h4>
            <ul className="space-y-2.5 text-xs font-light text-pink-100/90">
              <li className="flex items-center gap-2.5">
                <FaMapMarkerAlt className="text-rose-400" />
                125 Grand Royal Boulevard, Bakery Square, City Center
              </li>
              <li className="flex items-center gap-2.5">
                <FaPhoneAlt className="text-rose-400" />
                +91 98765 43210 / +91 98765 99999
              </li>
              <li className="flex items-center gap-2.5">
                <FaEnvelope className="text-rose-400" />
                support@akashsweets.com / cards@akashsweets.com
              </li>
              <li className="flex items-center gap-2.5">
                <FaClock className="text-amber-300" />
                Mon - Sun: 8:00 AM - 10:30 PM (Express Delivery 24/7)
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-sm font-extrabold uppercase tracking-widest text-amber-300">
              Subscribe For Exclusive Offers
            </h4>
            <p className="text-xs text-pink-200/80 font-light">
              Get secret Valentine discounts, promo codes & new card releases delivered to your inbox.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                showToast('Subscribed to Newsletter! Check your inbox for secret coupons. 💌');
              }}
              className="flex items-center gap-2"
            >
              <input
                type="email"
                required
                placeholder="Enter your email..."
                className="w-full rounded-full border border-pink-500/30 bg-black/40 px-4 py-2.5 text-xs text-white outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="rounded-full bg-rose-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg hover:bg-rose-500"
              >
                <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-pink-900/60 pt-6 text-center text-xs text-pink-300/60 font-light">
          © 2026 Akash Sweets & Bakery. All Rights Reserved. Made with ❤️ for Valentine's Day.
        </div>
      </footer>
    </div>
  );
}
