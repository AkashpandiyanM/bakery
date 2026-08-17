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
} from 'react-icons/fa';
import { GiCupcake, GiSparkles, GiChocolateBar } from 'react-icons/gi';

export const chocolateGiftCollection = [
  {
    id: 'choc-1',
    name: '🍫 Milk Chocolate Gift Box',
    price: 599,
    originalPrice: 749,
    rating: 4.9,
    reviewsCount: 420,
    badge: 'Popular Choice',
    description: 'Smooth artisan milk chocolates infused with roasted hazelnut praline & Madagascar vanilla.',
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=80',
    pieces: '12 Pieces',
  },
  {
    id: 'choc-2',
    name: '🍫 Dark Chocolate Collection',
    price: 799,
    originalPrice: 999,
    rating: 5.0,
    reviewsCount: 560,
    badge: '70% Cocoa',
    description: 'Rich 70% dark Belgian cocoa truffles topped with sea salt flakes & roasted cocoa nibs.',
    image: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=900&q=80',
    pieces: '16 Pieces',
  },
  {
    id: 'choc-3',
    name: '🍓 Strawberry Chocolate Box',
    price: 899,
    originalPrice: 1099,
    rating: 4.8,
    reviewsCount: 310,
    badge: 'Fruity & Sweet',
    description: 'Real freeze-dried fresh strawberries dipped in velvety white and milk chocolate.',
    image: 'https://images.unsplash.com/photo-1575372143004-82d240d3b652?auto=format&fit=crop&w=900&q=80',
    pieces: '18 Pieces',
  },
  {
    id: 'choc-4',
    name: '🌰 Ferrero Style Chocolate Box',
    price: 1299,
    originalPrice: 1599,
    rating: 5.0,
    reviewsCount: 680,
    badge: 'Golden Luxury',
    description: 'Golden crunchy roasted hazelnut rosettes covered in milk chocolate & wafer crisps.',
    image: 'https://images.unsplash.com/photo-1526080652727-5b77f74eacd2?auto=format&fit=crop&w=900&q=80',
    pieces: '24 Pieces',
  },
  {
    id: 'choc-5',
    name: "💝 Valentine's Premium Chocolate Box",
    price: 1499,
    originalPrice: 1899,
    rating: 5.0,
    reviewsCount: 790,
    badge: 'Velvet Heart Edition',
    description: 'Heart-shaped red velvet luxury gift box filled with assorted artisan truffles & bonbons.',
    image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=80',
    pieces: '28 Pieces',
  },
  {
    id: 'choc-6',
    name: '👑 Luxury Chocolate Hamper',
    price: 2499,
    originalPrice: 2999,
    rating: 5.0,
    reviewsCount: 910,
    badge: 'Grand Gift Basket',
    description: 'Grand hamper box with gourmet chocolate bars, truffles, chocolate-coated nuts & scented candle.',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=900&q=80',
    pieces: 'Full Gift Basket',
  },
];

export const cadburyDairyMilkCollection = [
  {
    id: 'dm-1',
    name: '🍫 Cadbury Dairy Milk Silk',
    price: 199,
    originalPrice: 249,
    rating: 4.9,
    reviewsCount: 520,
    badge: 'Silk Signature',
    description: 'Pure melt-in-mouth smooth Belgian-style milk chocolate Silk bar.',
    image: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=900&q=80',
    weight: '150g Bar',
  },
  {
    id: 'dm-2',
    name: '🍫 Cadbury Dairy Milk Fruit & Nut',
    price: 149,
    originalPrice: 189,
    rating: 4.8,
    reviewsCount: 390,
    badge: 'Nutty Crunch',
    description: 'Classic milk chocolate packed with crunchy raisins and California almonds.',
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=80',
    weight: '137g Bar',
  },
  {
    id: 'dm-3',
    name: '🍫 Cadbury Dairy Milk Roast Almond',
    price: 169,
    originalPrice: 209,
    rating: 4.9,
    reviewsCount: 410,
    badge: 'Whole Almond',
    description: 'Rich milk chocolate embedded with whole slow-roasted golden almonds.',
    image: 'https://images.unsplash.com/photo-1526080652727-5b77f74eacd2?auto=format&fit=crop&w=900&q=80',
    weight: '143g Bar',
  },
  {
    id: 'dm-4',
    name: '🍫 Cadbury Dairy Milk Crackle',
    price: 129,
    originalPrice: 159,
    rating: 4.8,
    reviewsCount: 350,
    badge: 'Crispy Crackle',
    description: 'Creamy milk chocolate studded with crispy rice crackles for a delightful crunch.',
    image: 'https://images.unsplash.com/photo-1575372143004-82d240d3b652?auto=format&fit=crop&w=900&q=80',
    weight: '120g Bar',
  },
  {
    id: 'dm-5',
    name: '🍫 Cadbury Dairy Milk Silk Oreo',
    price: 249,
    originalPrice: 299,
    rating: 5.0,
    reviewsCount: 680,
    badge: 'Oreo Cream',
    description: 'Smooth Silk chocolate layered with crunchy Oreo cookie bites and vanilla cream.',
    image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=80',
    weight: '130g Bar',
  },
  {
    id: 'dm-6',
    name: '🍫 Cadbury Dairy Milk Silk Bubbly',
    price: 229,
    originalPrice: 279,
    rating: 4.9,
    reviewsCount: 610,
    badge: 'Bubbly Delights',
    description: 'Airy chocolate bubbles of pure Silk with a melt-in-mouth texture.',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=900&q=80',
    weight: '120g Bar',
  },
];

const customerReviews = [
  {
    id: 1,
    name: 'Aditya & Snigdha',
    rating: 5,
    date: 'February 14, 2026',
    image: 'https://randomuser.me/api/portraits/men/52.jpg',
    text: 'The Valentine\'s Premium Chocolate Box was heavenly! Melt-in-your-mouth Belgian truffles and the golden ribbon wrapping was super luxurious.',
  },
  {
    id: 2,
    name: 'Pooja Kashyap',
    rating: 5,
    date: 'February 12, 2026',
    image: 'https://randomuser.me/api/portraits/women/62.jpg',
    text: 'Ordered the Dark Chocolate Collection. The quality of cocoa and sea salt flakes combination is unmatched. Perfect Valentine surprise!',
  },
  {
    id: 3,
    name: 'Sameer Patel',
    rating: 4.9,
    date: 'February 10, 2026',
    image: 'https://randomuser.me/api/portraits/men/76.jpg',
    text: 'Fast same-day delivery and fresh packaging! The Ferrero style chocolates were crisp and delicious.',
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
    id: 'rel-rose',
    name: '🌹 Rose Bouquet',
    price: 999,
    originalPrice: 1299,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    link: '/rose-bouquet',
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

const ChocolateGiftBoxPage = () => {
  const [recipientName, setRecipientName] = useState('');
  const [giftMessage, setGiftMessage] = useState('Happy Valentine\'s Day ❤️');
  const [deliveryDate, setDeliveryDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [selectedBoxSize, setSelectedBoxSize] = useState('Medium');
  const [selectedGiftWrap, setSelectedGiftWrap] = useState('Gold Ribbon');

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
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-amber-600 px-6 py-3.5 text-sm font-bold text-white shadow-2xl backdrop-blur-md animate-bounce border border-amber-300/40">
          <FaCheck className="text-amber-200" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 🍫 Hero Section */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-[#240f09] text-white shadow-2xl min-h-[480px] flex items-center justify-center border border-amber-600/30">
        <img
          src="https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1600&q=80"
          alt="Chocolate Gift Box Hero Background"
          className="absolute inset-0 h-full w-full object-cover opacity-45 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#240f09]/95 via-[#4a1c12]/80 to-black/60" />

        {/* Ambient Decorative Hearts & Cocoa Icons */}
        <span className="absolute top-6 left-6 text-amber-400 text-3xl animate-pulse">🍫</span>
        <span className="absolute bottom-6 right-6 text-pink-400 text-3xl animate-pulse">💝</span>
        <span className="absolute top-1/2 left-10 text-amber-300 text-2xl animate-bounce">✨</span>

        <div className="relative z-10 p-8 sm:p-14 max-w-4xl text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-950/60 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-amber-200 backdrop-blur-md">
            <GiSparkles className="text-amber-300 text-base" /> Gourmet Belgian Chocolaterie
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-amber-100 font-serif drop-shadow-lg">
            🍫 Premium Chocolate Gift Box
          </h1>

          <p className="text-base sm:text-lg leading-8 text-cream/90 font-light max-w-2xl mx-auto">
            Surprise your loved one with handcrafted premium chocolates beautifully packed in an elegant gift box with gold ribbon trimming.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#chocolate-collection"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-8 py-3.5 text-sm font-extrabold text-black shadow-xl transition-all duration-300 hover:bg-amber-400 hover:scale-105"
            >
              🍫 Shop Now
            </a>
            <a
              href="#customize-giftbox"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105"
            >
              🎁 Customize Gift Box
            </a>
          </div>
        </div>
      </section>

      {/* 🍫 Chocolate Gift Collection Grid */}
      <section id="chocolate-collection" className="space-y-6 scroll-mt-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-rose-300/20 pb-4 dark:border-white/10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-700 dark:text-amber-400">
              🍫 Handcrafted Artisan Cocoa
            </span>
            <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif mt-1">
              Chocolate Gift Collection
            </h2>
            <p className="text-xs text-bakery/75 dark:text-slate-300">
              Belgian chocolate bonbons, dark cocoa truffles & hazelnut pralines in luxury gift boxes.
            </p>
          </div>
          <span className="text-xs font-bold text-amber-700 dark:text-amber-300">
            Showing {chocolateGiftCollection.length} Gift Box Varieties
          </span>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {chocolateGiftCollection.map((product) => {
            const currentQty = quantities[product.id] || 1;
            const isWishlisted = wishlist.includes(product.id);

            return (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-amber-300/30 bg-white/90 backdrop-blur-md shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915]/90 dark:border-white/10"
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
                      <span className="absolute left-3 top-3 rounded-full bg-amber-600 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                        🍫 {product.badge}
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
                      <h3 className="text-lg font-bold text-bakery dark:text-cream group-hover:text-amber-600 transition-colors font-serif">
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
                        <span className="text-2xl font-extrabold text-amber-700 dark:text-amber-400">
                          ₹{product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-bakery/50 line-through dark:text-slate-400">
                            ₹{product.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-md border border-amber-200/50">
                        {product.pieces}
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
                    className="w-full rounded-full bg-amber-600 py-2.5 text-xs font-bold text-white transition hover:bg-amber-500 shadow-md flex items-center justify-center gap-1"
                  >
                    <FaBolt className="text-[10px]" /> Buy Now
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 🎁 Dairy Milk Special Offer Banner */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#2c0e37] via-[#48185b] to-[#1e0827] p-8 text-white shadow-2xl border border-purple-400/30">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-black shadow-md">
              🎁 Dairy Milk Special Offer
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-amber-200">
              Buy 2 Dairy Milk Chocolates & Get 1 FREE!
            </h3>
            <p className="text-xs sm:text-sm text-purple-100 font-light leading-6">
              ✨ Flat <strong>15% OFF</strong> on purchases above ₹999 + Free Premium Ribbon Gift Wrapping on all orders.
            </p>
          </div>

          <button
            onClick={() => showToast('Applied 15% OFF & Buy 2 Get 1 FREE Dairy Milk Coupon! 🎁')}
            className="inline-flex items-center gap-2 shrink-0 rounded-full bg-amber-400 px-8 py-3.5 text-xs font-extrabold text-black shadow-xl transition-all duration-300 hover:bg-white hover:scale-105"
          >
            Shop Now ⚡
          </button>
        </div>
      </section>

      {/* 🍫 Cadbury Dairy Milk Collection Section */}
      <section id="dairy-milk-section" className="space-y-6 scroll-mt-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-purple-300/30 pb-4 dark:border-white/10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-purple-800 dark:bg-purple-950/60 dark:text-purple-300">
              🍫 Cadbury Delights
            </span>
            <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif mt-2">
              Cadbury Dairy Milk Collection
            </h2>
            <p className="text-xs text-bakery/75 dark:text-slate-300">
              Indulge in rich, velvety Cadbury Dairy Milk chocolates & Silk delights.
            </p>
          </div>
          <span className="text-xs font-bold text-purple-600 dark:text-purple-300">
            Showing {cadburyDairyMilkCollection.length} Dairy Milk Varieties
          </span>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {cadburyDairyMilkCollection.map((product) => {
            const currentQty = quantities[product.id] || 1;
            const isWishlisted = wishlist.includes(product.id);

            return (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-purple-300/30 bg-white/90 backdrop-blur-md shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915]/90 dark:border-white/10"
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
                      <span className="absolute left-3 top-3 rounded-full bg-purple-700 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                        🍫 {product.badge}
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
                      <h3 className="text-lg font-bold text-bakery dark:text-cream group-hover:text-purple-600 transition-colors font-serif">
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
                        <span className="text-2xl font-extrabold text-purple-700 dark:text-purple-400">
                          ₹{product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-bakery/50 line-through dark:text-slate-400">
                            ₹{product.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-bold text-purple-800 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/40 px-2 py-0.5 rounded-md border border-purple-200/50">
                        {product.weight}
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
                      className="rounded-full bg-purple-600 py-2.5 text-xs font-bold text-white transition hover:bg-purple-500 shadow-md flex items-center justify-center gap-1"
                    >
                      <FaShoppingBag className="text-[10px]" /> Add to Cart
                    </button>
                  </div>
                  <button
                    onClick={() =>
                      showToast(`Redirecting to checkout for ${product.name} ⚡`)
                    }
                    className="w-full rounded-full bg-amber-600 py-2.5 text-xs font-bold text-white transition hover:bg-amber-500 shadow-md flex items-center justify-center gap-1"
                  >
                    <FaBolt className="text-[10px]" /> Buy Now
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 🍫 Customize Your Gift Box Section */}
      <section id="customize-giftbox" className="scroll-mt-6 rounded-[2.5rem] bg-gradient-to-br from-cream/90 via-blush/10 to-cream p-6 shadow-soft dark:bg-gradient-to-br dark:from-[#2b2018] dark:to-[#1e1713] sm:p-10 border border-amber-300/30 space-y-8">
        <div className="space-y-2 text-center max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-700 dark:text-amber-400">
            Design Your Signature Box
          </span>
          <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif">
            🎁 Customize Your Gift Box
          </h2>
          <p className="text-xs text-bakery/75 dark:text-slate-300">
            Select box sizes, ribbon colors, recipient name, and your personal greeting note.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {/* Recipient Name */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-bakery dark:text-cream flex items-center gap-2">
              <FaUser className="text-amber-600" /> 💖 Recipient Name
            </label>
            <input
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="Enter Recipient Name"
              className="w-full rounded-2xl border border-amber-300/40 bg-white p-3.5 text-xs text-bakery outline-none transition focus:border-amber-600 dark:bg-[#15110e] dark:border-white/15 dark:text-cream"
            />
          </div>

          {/* Delivery Date */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-bakery dark:text-cream flex items-center gap-2">
              <FaCalendarAlt className="text-amber-600" /> 📅 Delivery Date
            </label>
            <input
              type="date"
              value={deliveryDate}
              onChange={(e) => setDeliveryDate(e.target.value)}
              className="w-full rounded-2xl border border-amber-300/40 bg-white p-3.5 text-xs text-bakery outline-none transition focus:border-amber-600 dark:bg-[#15110e] dark:border-white/15 dark:text-cream"
            />
          </div>

          {/* Box Size */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-bakery dark:text-cream block">
              📦 Box Size
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['Small', 'Medium', 'Large', 'Premium Deluxe'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedBoxSize(s)}
                  className={`rounded-2xl py-2.5 px-2 text-xs font-bold transition-all ${
                    selectedBoxSize === s
                      ? 'bg-amber-600 text-white shadow-md'
                      : 'bg-white text-bakery border border-amber-200/50 hover:bg-amber-50 dark:bg-[#15110e] dark:text-cream'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Gift Wrap */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-bakery dark:text-cream block">
              🎀 Gift Wrap
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['Red Ribbon', 'Gold Ribbon', 'Pink Ribbon', 'Luxury Premium Wrap'].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setSelectedGiftWrap(w)}
                  className={`rounded-2xl py-2.5 px-3 text-xs font-bold transition-all ${
                    selectedGiftWrap === w
                      ? 'bg-pink-600 text-white shadow-md'
                      : 'bg-white text-bakery border border-pink-200/50 hover:bg-pink-50 dark:bg-[#15110e] dark:text-cream'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {/* Gift Message */}
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-bakery dark:text-cream flex items-center gap-2">
              <FaCommentAlt className="text-amber-600" /> 💌 Gift Message
            </label>
            <textarea
              rows={3}
              value={giftMessage}
              onChange={(e) => setGiftMessage(e.target.value)}
              placeholder="Happy Valentine's Day ❤️"
              className="w-full rounded-2xl border border-amber-300/40 bg-white p-3.5 text-xs text-bakery outline-none transition focus:border-amber-600 dark:bg-[#15110e] dark:border-white/15 dark:text-cream"
            />
          </div>
        </div>

        {/* Product Features Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 max-w-4xl mx-auto pt-2">
          <div className="flex items-center justify-center gap-1.5 rounded-2xl bg-amber-50 p-3 text-xs font-bold text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 text-center">
            🍫 Premium Imported Chocolates
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-2xl bg-rose-50 p-3 text-xs font-bold text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 text-center">
            🎁 Luxury Gift Packaging
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-2xl bg-pink-50 p-3 text-xs font-bold text-pink-700 dark:bg-pink-950/40 dark:text-pink-300 text-center">
            🚚 Same-Day Delivery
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
            onClick={() => showToast('Added Customized Chocolate Gift Box to Wishlist ❤️')}
            className="rounded-full border border-amber-300/50 bg-white py-3.5 text-xs font-extrabold text-amber-700 transition hover:bg-amber-50 dark:bg-[#15110e] dark:text-amber-300 shadow-md flex items-center justify-center gap-2"
          >
            <FaHeart /> ❤️ Add to Wishlist
          </button>

          <button
            onClick={() =>
              showToast(
                `Added Customized ${selectedBoxSize} Chocolate Box (${selectedGiftWrap}) to Cart! 🛒`
              )
            }
            className="rounded-full bg-pink-600 py-3.5 text-xs font-extrabold text-white transition hover:bg-pink-500 shadow-xl flex items-center justify-center gap-2"
          >
            <FaShoppingBag /> 🛒 Add to Cart
          </button>

          <button
            onClick={() =>
              showToast(
                `Proceeding to checkout for ${selectedBoxSize} Chocolate Box (${selectedGiftWrap})! ⚡`
              )
            }
            className="rounded-full bg-amber-600 py-3.5 text-xs font-extrabold text-white transition hover:bg-amber-500 shadow-xl flex items-center justify-center gap-2"
          >
            <FaBolt /> ⚡ Buy Now
          </button>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="space-y-6 rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-[#1d1915] sm:p-10 border border-amber-300/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-700 dark:text-amber-400">
            Real Customer Delight
          </span>
          <h3 className="text-3xl font-bold text-bakery dark:text-cream font-serif">Customer Reviews</h3>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {customerReviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-amber-300/30 bg-cream/30 p-6 shadow-sm dark:bg-[#251f1a] dark:border-white/10 space-y-3"
            >
              <div className="flex items-center gap-3">
                <img src={rev.image} alt={rev.name} className="h-12 w-12 rounded-full object-cover shadow-sm ring-2 ring-amber-400/40" />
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
      <section className="space-y-8 rounded-[2.5rem] bg-cream/60 p-6 shadow-soft dark:bg-[#2b1f1a]/80 sm:p-10 border border-amber-300/20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-700 dark:text-amber-400">
              Romantic Pairings
            </span>
            <h3 className="text-3xl font-bold text-bakery dark:text-cream font-serif">Related Products</h3>
          </div>
          <Link to="/valentines-offers" className="text-xs font-bold text-amber-700 hover:underline dark:text-amber-400">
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
                  <h4 className="text-sm font-bold text-bakery dark:text-cream group-hover:text-amber-600 transition-colors font-serif">
                    {rel.name}
                  </h4>
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-extrabold text-amber-700 dark:text-amber-400">₹{rel.price}</span>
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
              <GiChocolateBar className="text-amber-400 text-xl" /> Akash Sweets Chocolaterie
            </h4>
            <p className="text-xs text-cream/70 leading-5">
              Handcrafting heart-shaped Red Velvet cakes, Belgian chocolate truffles, red rose bouquets & romantic gifts.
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
              <FaMapMarkerAlt className="text-amber-400" /> 131 Valentine Avenue, Romance Hub, City Center
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaPhoneAlt className="text-amber-400" /> +91 98765 11111
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaEnvelope className="text-amber-400" /> valentine@akashsweets.com
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Opening Hours</h4>
            <p className="text-xs text-cream/70">Monday - Sunday: 8:00 AM – 11:59 PM</p>
            <p className="text-xs text-amber-400 font-semibold">Special Express Midnight Delivery Available</p>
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
                onClick={() => showToast('Subscribed to Chocolate Gift Box Newsletter! 🍫')}
                className="rounded-full bg-amber-500 p-2.5 text-black hover:bg-white transition"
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

export default ChocolateGiftBoxPage;
