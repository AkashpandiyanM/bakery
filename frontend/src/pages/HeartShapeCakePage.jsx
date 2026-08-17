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
  FaClock,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
  FaInstagram,
  FaFacebook,
  FaPinterest,
  FaShieldAlt,
} from 'react-icons/fa';
import { GiCupcake, GiSparkles } from 'react-icons/gi';

const heartCakeImages = [
  'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1200&q=80',
];

const customerReviews = [
  {
    id: 1,
    name: 'Aakash & Riya',
    rating: 5,
    date: 'February 14, 2026',
    image: 'https://randomuser.me/api/portraits/women/33.jpg',
    text: 'The Premium Heart Shape Red Velvet Cake was absolutely stunning! Soft, moist, and wonderfully romantic. The personalized message written on top made our anniversary date night extra special.',
  },
  {
    id: 2,
    name: 'Karan Sharma',
    rating: 5,
    date: 'February 12, 2026',
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
    text: 'Extremely fresh and delivered right on time at midnight! The fresh cream finish and Belgian chocolate roses were top tier quality.',
  },
  {
    id: 3,
    name: 'Meghna Kapoor',
    rating: 5,
    date: 'February 10, 2026',
    image: 'https://randomuser.me/api/portraits/women/55.jpg',
    text: 'Beautiful presentation! Ordered 1kg Red Velvet flavor with custom names. Taste was 10/10 and everyone loved the rose petal garnishing.',
  },
];

const relatedProducts = [
  {
    id: 'rel-1',
    name: '🌹 Red Rose Bouquet',
    price: 499,
    originalPrice: 649,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?auto=format&fit=crop&w=800&q=80',
    link: '/valentines-offers#gifts-section',
  },
  {
    id: 'rel-2',
    name: '🍫 Premium Chocolate Gift Box',
    price: 999,
    originalPrice: 1299,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80',
    link: '/valentines-offers#gifts-section',
  },
  {
    id: 'rel-3',
    name: '🧸 Soft Plush Teddy Bear',
    price: 799,
    originalPrice: 999,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=800&q=80',
    link: '/valentines-offers#gifts-section',
  },
  {
    id: 'rel-4',
    name: '💌 Valentine\'s Greeting Card',
    price: 149,
    originalPrice: 199,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    link: '/valentines-offers#cards-section',
  },
];

const HeartShapeCakePage = () => {
  const [selectedImage, setSelectedImage] = useState(heartCakeImages[0]);
  const [selectedWeight, setSelectedWeight] = useState('500g');
  const [selectedFlavor, setSelectedFlavor] = useState('Red Velvet');
  const [coupleName, setCoupleName] = useState('');
  const [cakeMessage, setCakeMessage] = useState('Happy Valentine\'s Day ❤️');
  const [deliveryDate, setDeliveryDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const getWeightMultiplier = (w) => {
    if (w === '1kg') return 1.8;
    if (w === '2kg') return 3.3;
    return 1;
  };

  const basePrice = 999;
  const currentPrice = Math.round(basePrice * getWeightMultiplier(selectedWeight));
  const originalPrice = Math.round(1299 * getWeightMultiplier(selectedWeight));

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleWishlistToggle = () => {
    setIsWishlisted(!isWishlisted);
    showToast(
      !isWishlisted
        ? 'Added Heart Shape Cake to Wishlist ❤️'
        : 'Removed Heart Shape Cake from Wishlist'
    );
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

      {/* ❤️ Hero Section */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-[#2e0915] text-white shadow-2xl min-h-[480px] flex items-center justify-center border border-rose-500/30">
        <img
          src="https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=1600&q=80"
          alt="Heart Shape Cake Hero Background"
          className="absolute inset-0 h-full w-full object-cover opacity-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2e0915]/95 via-[#541228]/80 to-black/50" />

        {/* Ambient Decorative Hearts & Flowers */}
        <span className="absolute top-6 left-6 text-rose-400 text-3xl animate-pulse">❤️</span>
        <span className="absolute bottom-6 right-6 text-pink-300 text-3xl animate-pulse">🌹</span>
        <span className="absolute top-1/2 left-10 text-amber-300 text-2xl animate-bounce">✨</span>

        <div className="relative z-10 p-8 sm:p-14 max-w-4xl text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-400/50 bg-rose-600/30 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-pink-200 backdrop-blur-md">
            <GiSparkles className="text-pink-300 text-base" /> Handcrafted Romantic Collection
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-pink-100 font-serif drop-shadow-lg">
            ❤️ Heart Shape Cake
          </h1>

          <p className="text-base sm:text-lg leading-8 text-cream/90 font-light max-w-2xl mx-auto">
            Celebrate love with our handcrafted heart-shaped cake, baked fresh with premium ingredients, rich cream, and organic rose petals.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#product-details"
              className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-8 py-3.5 text-sm font-extrabold text-white shadow-xl transition-all duration-300 hover:bg-rose-500 hover:scale-105"
            >
              🛒 Order Now
            </a>
            <a
              href="#customize-section"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105"
            >
              ❤️ Customize Cake
            </a>
          </div>
        </div>
      </section>

      {/* ❤️ Product Details & Gallery Section */}
      <section id="product-details" className="scroll-mt-6 rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-[#1d1915] sm:p-10 border border-rose-300/30">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          {/* Gallery View */}
          <div className="space-y-4">
            <div className="relative h-96 sm:h-[450px] overflow-hidden rounded-[2rem] shadow-lg border border-rose-200/50">
              <img
                src={selectedImage}
                alt="Heart Shape Cake Preview"
                className="h-full w-full object-cover transition-all duration-500 hover:scale-105"
              />
              <span className="absolute top-4 left-4 rounded-full bg-rose-600 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-md">
                ❤️ 100% Freshly Baked
              </span>
            </div>

            {/* Thumbnail Selection */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {heartCakeImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                    selectedImage === img
                      ? 'border-rose-600 scale-105 shadow-md'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Header & Pricing */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
                🌹 Romantic Signature Recipe
              </span>
              <h2 className="text-3xl font-bold text-bakery dark:text-cream sm:text-4xl font-serif">
                ❤️ Premium Heart Shape Red Velvet Cake
              </h2>

              <div className="flex items-center gap-3 pt-1">
                <div className="flex items-center gap-1 text-amber-500 text-sm font-bold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                  <span className="text-bakery dark:text-cream ml-1">(5.0)</span>
                </div>
                <span className="text-xs text-bakery/50 dark:text-slate-400">|</span>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-md">
                  In Stock & Ready for Delivery
                </span>
              </div>
            </div>

            {/* Pricing Box */}
            <div className="flex items-baseline gap-4 rounded-2xl bg-cream/60 p-4 dark:bg-[#251f1a] border border-rose-200/40">
              <span className="text-4xl font-extrabold text-rose-600 dark:text-rose-400">
                ₹{currentPrice}
              </span>
              <span className="text-base text-bakery/50 line-through dark:text-slate-400">
                ₹{originalPrice}
              </span>
              <span className="text-xs font-bold text-rose-700 bg-rose-100 px-3 py-1 rounded-full dark:bg-rose-950 dark:text-rose-300">
                Save ₹{originalPrice - currentPrice}
              </span>
            </div>

            <p className="text-sm leading-7 text-bakery/80 dark:text-slate-300 font-light">
              A delicious heart-shaped cake made with fresh cream, rich red velvet sponge, and premium decorations. Perfect for Valentine's Day, anniversaries, and romantic celebrations.
            </p>

            {/* Product Features Pill Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 rounded-xl bg-rose-50 p-2.5 text-xs font-bold text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
                <FaHeart className="text-rose-600 shrink-0" /> Freshly Baked
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-pink-50 p-2.5 text-xs font-bold text-pink-700 dark:bg-pink-950/40 dark:text-pink-300">
                <FaTruck className="text-pink-600 shrink-0" /> Same Day Delivery
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-amber-50 p-2.5 text-xs font-bold text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                <FaGift className="text-amber-600 shrink-0" /> Free Gift Wrapping
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-red-50 p-2.5 text-xs font-bold text-red-700 dark:bg-red-950/40 dark:text-red-300">
                <GiSparkles className="text-red-600 shrink-0" /> Premium Decoration
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-2.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                <FaLeaf className="text-emerald-600 shrink-0" /> Fresh Cream Finish
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-purple-50 p-2.5 text-xs font-bold text-purple-800 dark:bg-purple-950/40 dark:text-purple-300">
                <FaShieldAlt className="text-purple-600 shrink-0" /> 100% Quality Assurance
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🎂 Customize Your Cake Form */}
      <section id="customize-section" className="scroll-mt-6 rounded-[2.5rem] bg-gradient-to-br from-cream/90 via-blush/10 to-cream p-6 shadow-soft dark:bg-gradient-to-br dark:from-[#2b2018] dark:to-[#1e1713] sm:p-10 border border-rose-300/30 space-y-8">
        <div className="space-y-2 text-center max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
            Personalize Your Celebration
          </span>
          <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif">
            🎂 Customize Your Cake
          </h2>
          <p className="text-xs text-bakery/75 dark:text-slate-300">
            Choose your preferred flavor, weight, custom message, and delivery date for a tailored experience.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {/* Couple Name */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-bakery dark:text-cream flex items-center gap-2">
              <FaUser className="text-rose-600" /> ❤️ Couple Name
            </label>
            <input
              type="text"
              value={coupleName}
              onChange={(e) => setCoupleName(e.target.value)}
              placeholder="Enter Couple Names"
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

          {/* Weight Options */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-bakery dark:text-cream block">
              ⚖️ Weight Options
            </label>
            <div className="flex gap-3">
              {['500g', '1kg', '2kg'].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setSelectedWeight(w)}
                  className={`flex-1 rounded-2xl py-3 text-xs font-bold transition-all ${
                    selectedWeight === w
                      ? 'bg-rose-600 text-white shadow-md scale-105'
                      : 'bg-white text-bakery border border-rose-200/50 hover:bg-rose-50 dark:bg-[#15110e] dark:text-cream'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {/* Flavor Options */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-bakery dark:text-cream block">
              🍰 Flavor Options
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['Red Velvet', 'Chocolate', 'Strawberry', 'Vanilla'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setSelectedFlavor(f)}
                  className={`rounded-2xl py-2.5 px-3 text-xs font-bold transition-all ${
                    selectedFlavor === f
                      ? 'bg-pink-600 text-white shadow-md'
                      : 'bg-white text-bakery border border-pink-200/50 hover:bg-pink-50 dark:bg-[#15110e] dark:text-cream'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Cake Message */}
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-bakery dark:text-cream flex items-center gap-2">
              <FaCommentAlt className="text-rose-600" /> 💌 Cake Message
            </label>
            <textarea
              rows={3}
              value={cakeMessage}
              onChange={(e) => setCakeMessage(e.target.value)}
              placeholder="Happy Valentine's Day ❤️"
              className="w-full rounded-2xl border border-rose-300/40 bg-white p-3.5 text-xs text-bakery outline-none transition focus:border-rose-600 dark:bg-[#15110e] dark:border-white/15 dark:text-cream"
            />
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="max-w-4xl mx-auto pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={handleWishlistToggle}
            className={`rounded-full py-3.5 text-xs font-extrabold transition flex items-center justify-center gap-2 shadow-md ${
              isWishlisted
                ? 'bg-rose-600 text-white'
                : 'border border-rose-300/50 bg-white text-rose-600 hover:bg-rose-50 dark:bg-[#15110e] dark:text-rose-300'
            }`}
          >
            <FaHeart /> ❤️ {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
          </button>

          <button
            onClick={() =>
              showToast(
                `Added ${selectedWeight} ${selectedFlavor} Heart Cake to Cart! 🛒`
              )
            }
            className="rounded-full bg-pink-600 py-3.5 text-xs font-extrabold text-white transition hover:bg-pink-500 shadow-xl flex items-center justify-center gap-2"
          >
            <FaShoppingBag /> 🛒 Add to Cart
          </button>

          <button
            onClick={() =>
              showToast(
                `Proceeding to checkout for ${selectedWeight} ${selectedFlavor} Heart Cake! ⚡`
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
            Real Customer Love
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
              <GiCupcake className="text-pink-400 text-xl" /> Akash Sweets Heart Cakes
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
                onClick={() => showToast('Subscribed to Heart Cake Newsletter! ❤️')}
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

export default HeartShapeCakePage;
