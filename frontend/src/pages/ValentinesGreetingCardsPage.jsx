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
  FaPenNib,
  FaPalette,
  FaEye,
  FaTimes,
  FaTag,
  FaPercent,
  FaCopy,
} from 'react-icons/fa';
import { GiCupcake, GiSparkles, GiLoveLetter, GiRose } from 'react-icons/gi';

export const greetingCardCollection = [
  {
    id: 'love-1',
    name: '❤️ Forever Love Greeting Card',
    price: 149,
    originalPrice: 199,
    rating: 5.0,
    reviewsCount: 420,
    badge: 'HD Handmade Card',
    description: 'A classic declaration of endless love printed on velvet-finish handmade cardstock with golden heart embossing.',
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=80',
    tags: ['HD Handmade', 'Gold Foil', 'Velvet Finish'],
  },
  {
    id: 'love-2',
    name: '🌹 Romantic Rose Love Card',
    price: 199,
    originalPrice: 249,
    rating: 4.9,
    reviewsCount: 512,
    badge: 'Floral Keepsake',
    description: 'Deep red velvet rose artwork paired with timeless romantic poetry and delicate gold foil edges.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80',
    tags: ['HD Handmade', 'Rose Petal Accent', 'Satin Envelope'],
  },
  {
    id: 'love-3',
    name: '💖 Heart Pop-Up Greeting Card',
    price: 249,
    originalPrice: 299,
    rating: 5.0,
    reviewsCount: 630,
    badge: '3D Pop-Up',
    description: 'Interactive 3D laser-cut pop-up card unfolding into an intricate heart cascade of blooming roses.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
    tags: ['HD Handmade', '3D Laser Cut', 'Hand-Assembled'],
  },
  {
    id: 'love-4',
    name: '💕 You & Me Forever Card',
    price: 299,
    originalPrice: 349,
    rating: 5.0,
    reviewsCount: 389,
    badge: 'Forever Edition',
    description: 'Celebrates your unique journey together with sweet minimalist calligraphy and metallic sheen.',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=80',
    tags: ['HD Handmade', 'Textured Cotton Paper', 'Couple Keepsake'],
  },
  {
    id: 'love-5',
    name: '💌 Love Letter Greeting Card',
    price: 349,
    originalPrice: 399,
    rating: 4.9,
    reviewsCount: 295,
    badge: 'Vintage Elegance',
    description: 'Vintage envelope-style card with satin ribbon seal and handwritten calligraphic love poem.',
    image: 'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=900&q=80',
    tags: ['HD Handmade', 'Wax Seal Ribbon', 'Calligraphy Print'],
  },
  {
    id: 'love-6',
    name: '💍 Soulmate Handmade Card',
    price: 399,
    originalPrice: 499,
    rating: 5.0,
    reviewsCount: 480,
    badge: 'Luxury Edition',
    description: 'Luxury card for your true soulmate, featuring crystal accent detailing and silk ribbon trim.',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80',
    tags: ['HD Handmade', 'Crystal Detailing', 'Silk Ribbon'],
  },
  {
    id: 'love-7',
    name: '🎁 Personalized Love Greeting Card',
    price: 499,
    originalPrice: 599,
    rating: 5.0,
    reviewsCount: 710,
    badge: 'Custom Photo Print',
    description: 'Custom photo collage card tailored with your favorite moments and custom laser-engraved initials.',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=900&q=80',
    tags: ['HD Handmade', 'Custom Photo Collage', 'Engraved Initials'],
  },
  {
    id: 'love-8',
    name: '✨ Luxury Handmade Love Card',
    price: 599,
    originalPrice: 699,
    rating: 5.0,
    reviewsCount: 540,
    badge: 'Artisan Masterpiece',
    description: 'Artisanal keepsake handcrafted with real dried red rose petals, parchment paper, and wax seal.',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80',
    tags: ['HD Handmade', 'Pressed Dried Petals', 'Royalty Wax Seal'],
  },
];

export const loveGreetingCardCollection = greetingCardCollection;

const customerReviews = [
  {
    id: 1,
    name: 'Tanya & Dev',
    rating: 5,
    date: 'February 14, 2026',
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
    text: 'The Heart Pop-Up Greeting Card was breathtaking! When opened, the 3D rose garden surprised my fiancé so much. Premium quality paper too.',
  },
  {
    id: 2,
    name: 'Manish Singhal',
    rating: 5,
    date: 'February 13, 2026',
    image: 'https://randomuser.me/api/portraits/men/82.jpg',
    text: 'The handwritten font style custom message print came out super crisp. Wax seal envelope added a royal touch to my gift.',
  },
  {
    id: 3,
    name: 'Rhea Sen',
    rating: 4.9,
    date: 'February 11, 2026',
    image: 'https://randomuser.me/api/portraits/women/29.jpg',
    text: 'Extremely sweet and romantic! Loved the real pressed petals on the Luxury Handmade Love Card. 10/10 purchase.',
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
    id: 'rel-choc',
    name: '🍫 Chocolate Gift Box',
    price: 999,
    originalPrice: 1299,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80',
    link: '/chocolate-gift-box',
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
];

const ValentinesGreetingCardsPage = () => {
  const [recipientName, setRecipientName] = useState('My Dearest Love');
  const [personalMessage, setPersonalMessage] = useState(
    'Every moment spent with you is like a beautiful dream come true. Happy Valentine\'s Day! ❤️'
  );
  const [deliveryDate, setDeliveryDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [selectedCardStyle, setSelectedCardStyle] = useState('❤️ Forever Love Greeting Card');
  const [selectedFontStyle, setSelectedFontStyle] = useState('Romantic Cursive');

  const [quantities, setQuantities] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [toastMessage, setToastMessage] = useState(null);
  const [quickViewCard, setQuickViewCard] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);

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

  const copyPromoCode = () => {
    navigator.clipboard.writeText('LOVE20');
    setCopiedCode(true);
    showToast('Promo code "LOVE20" copied to clipboard! 🎉');
    setTimeout(() => setCopiedCode(false), 3000);
  };

  // Find currently selected card object for live preview
  const activeSelectedCardObj =
    loveGreetingCardCollection.find((c) => c.name === selectedCardStyle) ||
    loveGreetingCardCollection[0];

  // Font styling class mapping
  const getFontClass = (font) => {
    switch (font) {
      case 'Classic Serif':
        return 'font-serif font-semibold tracking-normal text-rose-950 dark:text-pink-100';
      case 'Modern Sans':
        return 'font-sans font-medium tracking-wide text-slate-900 dark:text-pink-100';
      case 'Calligraphy Script':
        return 'font-mono tracking-wider italic text-rose-900 dark:text-pink-200';
      case 'Romantic Cursive':
        return 'font-serif italic font-bold tracking-wide text-rose-900 dark:text-rose-200';
      case 'Royal Elegance':
        return 'font-serif tracking-[0.15em] uppercase text-amber-900 dark:text-amber-200 font-extrabold';
      default:
        return 'font-serif italic text-rose-900 dark:text-pink-100';
    }
  };

  return (
    <div className="space-y-16 py-2 relative text-bakery dark:text-cream">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 px-6 py-3.5 text-sm font-bold text-white shadow-2xl backdrop-blur-md animate-bounce border border-rose-300/40">
          <FaCheck className="text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 👁️ Quick View Modal Dialog */}
      {quickViewCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-3xl overflow-hidden rounded-[2.5rem] bg-white shadow-2xl dark:bg-[#1a1417] border border-rose-400/40 flex flex-col md:flex-row max-h-[90vh]">
            <button
              onClick={() => setQuickViewCard(null)}
              className="absolute top-4 right-4 z-20 rounded-full bg-black/50 p-3 text-white hover:bg-rose-600 transition shadow-lg"
              title="Close Quick View"
            >
              <FaTimes />
            </button>

            {/* Modal Image */}
            <div className="relative md:w-1/2 h-64 md:h-auto overflow-hidden">
              <img
                src={quickViewCard.image}
                alt={quickViewCard.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {quickViewCard.badge && (
                <span className="absolute top-4 left-4 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-4 py-1 text-xs font-extrabold text-black shadow-md">
                  💌 {quickViewCard.badge}
                </span>
              )}
            </div>

            {/* Modal Content */}
            <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto space-y-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                  <GiSparkles className="text-amber-500" /> HD Handmade Greeting Card
                </span>
                <h3 className="text-2xl font-bold font-serif text-bakery dark:text-cream mt-1">
                  {quickViewCard.name}
                </h3>

                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-1 text-amber-500 text-sm font-bold">
                    <FaStar />
                    <span>{quickViewCard.rating}</span>
                  </div>
                  <span className="text-xs text-bakery/60 dark:text-slate-400">
                    ({quickViewCard.reviewsCount || 450} romantic reviews)
                  </span>
                </div>

                <div className="flex items-baseline gap-3 my-4">
                  <span className="text-3xl font-extrabold text-rose-600 dark:text-rose-400">
                    ₹{quickViewCard.price}
                  </span>
                  {quickViewCard.originalPrice && (
                    <span className="text-sm text-bakery/50 line-through dark:text-slate-400">
                      ₹{quickViewCard.originalPrice}
                    </span>
                  )}
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    Save ₹{quickViewCard.originalPrice - quickViewCard.price}
                  </span>
                </div>

                <p className="text-xs leading-6 text-bakery/80 dark:text-slate-300">
                  {quickViewCard.description}
                </p>

                {quickViewCard.tags && (
                  <div className="flex flex-wrap gap-2 pt-3">
                    {quickViewCard.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-rose-300/40 bg-rose-50 px-3 py-1 text-[10px] font-bold text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                      >
                        ✨ {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-4 border-t border-rose-200/40 dark:border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-bakery dark:text-cream">
                    Select Quantity:
                  </span>
                  <div className="flex items-center rounded-full border border-rose-300/40 bg-rose-50/50 p-1 dark:bg-[#281b22]">
                    <button
                      onClick={() => handleQuantityChange(quickViewCard.id, -1)}
                      className="rounded-full px-2.5 py-1 text-xs font-bold text-bakery hover:bg-white dark:text-cream"
                    >
                      -
                    </button>
                    <span className="px-3 text-xs font-bold text-bakery dark:text-cream">
                      {quantities[quickViewCard.id] || 1}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(quickViewCard.id, 1)}
                      className="rounded-full px-2.5 py-1 text-xs font-bold text-bakery hover:bg-white dark:text-cream"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      toggleWishlist(quickViewCard.id, quickViewCard.name);
                    }}
                    className={`rounded-full py-3 text-xs font-bold transition flex items-center justify-center gap-2 ${
                      wishlist.includes(quickViewCard.id)
                        ? 'bg-rose-600 text-white'
                        : 'border border-rose-300/60 bg-white text-rose-600 hover:bg-rose-50 dark:bg-[#251b21] dark:text-rose-300'
                    }`}
                  >
                    <FaHeart /> {wishlist.includes(quickViewCard.id) ? 'Wishlisted' : 'Wishlist'}
                  </button>

                  <button
                    onClick={() => {
                      showToast(
                        `Added ${quantities[quickViewCard.id] || 1} x ${quickViewCard.name} to Cart! 🛒`
                      );
                      setQuickViewCard(null);
                    }}
                    className="rounded-full bg-pink-600 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-pink-500 flex items-center justify-center gap-2"
                  >
                    <FaShoppingBag /> Add to Cart
                  </button>
                </div>

                <button
                  onClick={() => {
                    showToast(`Direct Checkout for ${quickViewCard.name} ⚡`);
                    setQuickViewCard(null);
                  }}
                  className="w-full rounded-full bg-gradient-to-r from-rose-600 to-pink-600 py-3 text-xs font-extrabold text-white shadow-xl transition hover:from-rose-500 hover:to-pink-500 flex items-center justify-center gap-2"
                >
                  <FaBolt /> Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 💌 Hero Section */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-[#2b0818] text-white shadow-2xl min-h-[480px] flex items-center justify-center border border-rose-500/30">
        <img
          src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=80"
          alt="Valentine's Greeting Cards Hero Background"
          className="absolute inset-0 h-full w-full object-cover opacity-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2b0818]/95 via-[#571233]/80 to-black/50" />

        {/* Ambient Decorative Cards & Hearts */}
        <span className="absolute top-6 left-6 text-rose-400 text-3xl animate-pulse">💌</span>
        <span className="absolute bottom-6 right-6 text-pink-300 text-3xl animate-pulse">💖</span>
        <span className="absolute top-1/2 left-10 text-amber-300 text-2xl animate-bounce">✨</span>

        <div className="relative z-10 p-8 sm:p-14 max-w-4xl text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-400/50 bg-rose-600/30 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-pink-200 backdrop-blur-md">
            <GiSparkles className="text-pink-300 text-base" /> Express Your True Heart
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-pink-100 font-serif drop-shadow-lg">
            💌 Valentine's Greeting Cards
          </h1>

          <p className="text-base sm:text-lg leading-8 text-cream/90 font-light max-w-2xl mx-auto">
            Express your love with beautifully designed handmade greeting cards that create unforgettable memories.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#handcrafted-prints"
              className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-8 py-3.5 text-sm font-extrabold text-white shadow-xl transition-all duration-300 hover:bg-rose-500 hover:scale-105"
            >
              💌 Handcrafted Prints
            </a>
            <a
              href="#personalize-card"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-bold text-cream backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105"
            >
              🎨 Personalize Card
            </a>
          </div>
        </div>
      </section>

      {/* 💌 Handcrafted Prints – Love Greeting Cards Grid */}
      <section id="handcrafted-prints" className="space-y-6 scroll-mt-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-rose-300/20 pb-4 dark:border-white/10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
              💌 Premium Collection
            </span>
            <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif mt-2">
              Handcrafted Prints – Love Greeting Cards
            </h2>
            <p className="text-xs text-bakery/75 dark:text-slate-300">
              High-gsm cotton cardstock, gold foil embossing, 3D laser pop-ups & real dried rose petals.
            </p>
          </div>
          <span className="text-xs font-bold text-rose-600 dark:text-amber-300">
            Showing {greetingCardCollection.length} Love Greeting Card Styles
          </span>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {greetingCardCollection.map((product) => {
            const currentQty = quantities[product.id] || 1;
            const isWishlisted = wishlist.includes(product.id);

            return (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2.2rem] border border-rose-300/40 bg-white/95 backdrop-blur-md shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:border-rose-400 dark:bg-[#1f171b]/95 dark:border-rose-900/40"
              >
                <div>
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity" />

                    {product.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md border border-rose-300/30">
                        {product.badge}
                      </span>
                    )}

                    <button
                      onClick={() => toggleWishlist(product.id, product.name)}
                      className={`absolute right-3 top-3 rounded-full p-2.5 shadow-xl backdrop-blur-md transition ${
                        isWishlisted
                          ? 'bg-rose-600 text-white'
                          : 'bg-white/90 text-rose-600 hover:bg-white dark:bg-[#2d1b22] dark:text-rose-300'
                      }`}
                      title="Add to Wishlist"
                    >
                      <FaHeart className="text-xs" />
                    </button>

                    <button
                      onClick={() => setQuickViewCard(product)}
                      className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-md hover:bg-rose-600 transition flex items-center gap-1.5"
                    >
                      <FaEye /> 👁️ Quick View
                    </button>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-bold text-bakery dark:text-cream group-hover:text-rose-600 transition-colors font-serif leading-snug">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-1 text-amber-500 text-xs font-bold shrink-0 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-200/50">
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
                      <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-200/50">
                        HD Image
                      </span>
                    </div>

                    {product.tags && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {product.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-rose-50/80 px-2 py-0.5 text-[9px] font-semibold text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t border-rose-100 dark:border-white/5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Qty:
                      </span>
                      <div className="flex items-center rounded-full border border-rose-200/60 bg-cream/60 p-1 dark:bg-[#2b1f24]">
                        <button
                          onClick={() => handleQuantityChange(product.id, -1)}
                          className="rounded-full px-2 py-0.5 text-xs text-bakery hover:bg-white dark:text-cream"
                        >
                          -
                        </button>
                        <span className="px-2.5 text-xs font-bold text-bakery dark:text-cream">
                          {currentQty}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(product.id, 1)}
                          className="rounded-full px-2 py-0.5 text-xs text-bakery hover:bg-white dark:text-cream"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 flex flex-col gap-2 mt-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => toggleWishlist(product.id, product.name)}
                      className={`rounded-full py-2 text-xs font-bold transition flex items-center justify-center gap-1 ${
                        isWishlisted
                          ? 'bg-rose-600 text-white shadow-md'
                          : 'border border-rose-300/50 bg-white text-rose-600 hover:bg-rose-50 dark:bg-[#281b21] dark:text-rose-300'
                      }`}
                    >
                      <FaHeart className="text-[10px]" /> ❤️ Wishlist
                    </button>

                    <button
                      onClick={() =>
                        showToast(`Added ${currentQty} x ${product.name} to Cart! 🛒`)
                      }
                      className="rounded-full bg-pink-600 py-2 text-xs font-bold text-white transition hover:bg-pink-500 shadow-md flex items-center justify-center gap-1"
                    >
                      <FaShoppingBag className="text-[10px]" /> 🛒 Cart
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setQuickViewCard(product)}
                      className="rounded-full border border-pink-300/60 bg-pink-50/80 py-2 text-xs font-bold text-pink-700 transition hover:bg-pink-100 dark:bg-[#2d1a24] dark:text-pink-300 flex items-center justify-center gap-1"
                    >
                      <FaEye className="text-[10px]" /> 👁️ Quick View
                    </button>

                    <button
                      onClick={() =>
                        showToast(`Redirecting to checkout for ${product.name} ⚡`)
                      }
                      className="rounded-full bg-rose-600 py-2 text-xs font-bold text-white transition hover:bg-rose-500 shadow-md flex items-center justify-center gap-1"
                    >
                      <FaBolt className="text-[10px]" /> ⚡ Buy Now
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ✍️ Personalize Your Card Section & Live Interactive Preview */}
      <section id="personalize-card" className="scroll-mt-6 rounded-[2.5rem] bg-gradient-to-br from-cream/90 via-blush/20 to-rose-50/80 p-6 shadow-xl dark:bg-gradient-to-br dark:from-[#2b1823] dark:to-[#1a0f16] sm:p-10 border border-rose-300/40 space-y-8">
        <div className="space-y-2 text-center max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400 flex items-center justify-center gap-1.5">
            <GiLoveLetter className="text-base" /> Write From The Heart
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-bakery dark:text-cream font-serif">
            ✍️ Personalize Your Card
          </h2>
          <p className="text-xs sm:text-sm text-bakery/75 dark:text-slate-300">
            Customize recipient name, custom message, card design, and calligraphic font style with an instant live preview.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 max-w-6xl mx-auto items-start">
          {/* Customization Form (Left Side - 7 Cols) */}
          <div className="lg:col-span-7 space-y-6 bg-white/80 dark:bg-[#1e151a]/80 p-6 rounded-3xl border border-rose-200/60 dark:border-rose-900/30 backdrop-blur-md shadow-sm">
            <h3 className="text-lg font-bold text-bakery dark:text-cream font-serif border-b border-rose-200/40 pb-3 flex items-center gap-2">
              <FaPenNib className="text-rose-600" /> Customization Controls
            </h3>

            {/* Recipient Name */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-bakery dark:text-cream flex items-center gap-2">
                <FaUser className="text-rose-600" /> 👤 Recipient Name
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Enter Recipient's Name (e.g. My Dearest Love)"
                className="w-full rounded-2xl border border-rose-300/50 bg-white p-3.5 text-xs text-bakery outline-none transition focus:border-rose-600 focus:ring-2 focus:ring-rose-200 dark:bg-[#151014] dark:border-white/15 dark:text-cream"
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
                className="w-full rounded-2xl border border-rose-300/50 bg-white p-3.5 text-xs text-bakery outline-none transition focus:border-rose-600 focus:ring-2 focus:ring-rose-200 dark:bg-[#151014] dark:border-white/15 dark:text-cream"
              />
            </div>

            {/* Card Design Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-bakery dark:text-cream flex items-center gap-1.5">
                <FaPalette className="text-rose-600" /> 🎨 Card Design Selection
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {greetingCardCollection.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setSelectedCardStyle(card.name)}
                    className={`rounded-2xl p-2.5 text-[11px] font-bold text-left transition-all flex flex-col gap-1 border ${
                      selectedCardStyle === card.name
                        ? 'bg-rose-600 text-white border-rose-600 shadow-md ring-2 ring-rose-300/50'
                        : 'bg-white text-bakery border-rose-200/60 hover:bg-rose-50 dark:bg-[#151014] dark:text-cream dark:border-rose-900/40'
                    }`}
                  >
                    <span className="truncate">{card.name}</span>
                    <span className="text-[10px] opacity-80">₹{card.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Font Style Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-bakery dark:text-cream flex items-center gap-1.5">
                <FaPenNib className="text-rose-600" /> ✍️ Font Style Selection
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  'Romantic Cursive',
                  'Classic Serif',
                  'Modern Sans',
                  'Calligraphy Script',
                  'Royal Elegance',
                ].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setSelectedFontStyle(f)}
                    className={`rounded-2xl py-2.5 px-3 text-xs font-bold transition-all ${
                      selectedFontStyle === f
                        ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-md ring-2 ring-pink-300/50'
                        : 'bg-white text-bakery border border-pink-200/60 hover:bg-pink-50 dark:bg-[#151014] dark:text-cream dark:border-rose-900/40'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Love Message */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-bakery dark:text-cream flex items-center gap-2">
                <FaCommentAlt className="text-rose-600" /> 💌 Custom Love Message
              </label>
              <textarea
                rows={4}
                value={personalMessage}
                onChange={(e) => setPersonalMessage(e.target.value)}
                placeholder="Write your custom romantic love message..."
                className="w-full rounded-2xl border border-rose-300/50 bg-white p-3.5 text-xs text-bakery outline-none transition focus:border-rose-600 focus:ring-2 focus:ring-rose-200 dark:bg-[#151014] dark:border-white/15 dark:text-cream"
              />
            </div>
          </div>

          {/* Live Card Preview (Right Side - 5 Cols) */}
          <div className="lg:col-span-5 space-y-4 sticky top-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                <GiSparkles className="text-amber-500" /> Live Preview
              </span>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-full border border-emerald-200/50">
                ● Live Updating
              </span>
            </div>

            {/* Physical Card Mockup Container */}
            <div className="relative overflow-hidden rounded-[2.5rem] border-4 border-amber-300/60 bg-gradient-to-b from-[#fffaf7] to-[#fff3ed] p-7 shadow-2xl dark:from-[#251720] dark:to-[#170e14] dark:border-amber-500/40 space-y-6">
              {/* Card Banner Image Header */}
              <div className="relative h-44 overflow-hidden rounded-2xl shadow-md">
                <img
                  src={activeSelectedCardObj.image}
                  alt={activeSelectedCardObj.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-amber-300 uppercase tracking-widest block">
                      Personalized Greeting Card
                    </span>
                    <h4 className="text-lg font-bold text-white font-serif drop-shadow-md">
                      {activeSelectedCardObj.name}
                    </h4>
                  </div>
                  <span className="text-xs font-extrabold text-amber-300 bg-black/60 px-3 py-1 rounded-full backdrop-blur-md border border-amber-300/40">
                    ₹{activeSelectedCardObj.price}
                  </span>
                </div>
              </div>

              {/* Inside Written Content Area */}
              <div className="space-y-4 rounded-2xl border border-rose-200/60 bg-white/90 p-5 backdrop-blur-md dark:bg-[#1a1117]/90 dark:border-rose-900/40 min-h-[160px] flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-rose-800 dark:text-rose-300 font-serif border-b border-rose-100 dark:border-rose-950 pb-2 mb-3">
                    To: {recipientName || 'My Dearest Love'}
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${getFontClass(
                      selectedFontStyle
                    )} min-h-[70px] whitespace-pre-wrap`}
                  >
                    "{personalMessage || 'Happy Valentine\'s Day ❤️'}"
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-rose-100 dark:border-rose-950/60 pt-3 text-[10px] text-bakery/70 dark:text-slate-300">
                  <span className="flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400">
                    <FaCalendarAlt /> Deliver by: {deliveryDate}
                  </span>
                  <span className="flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                    <GiRose className="text-rose-500" /> Akash Sweets Keepsake
                  </span>
                </div>
              </div>

              {/* Wax Seal Overlay Graphic */}
              <div className="absolute bottom-4 right-4 flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-red-600 via-rose-700 to-amber-700 text-amber-200 font-serif font-extrabold text-xs shadow-xl ring-4 ring-amber-400/40 border border-amber-200/50 transform rotate-12">
                ❤️
              </div>

              {/* Action Triggers for Personalization */}
              <div className="space-y-2 pt-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() =>
                      toggleWishlist(activeSelectedCardObj.id, activeSelectedCardObj.name)
                    }
                    className={`rounded-full py-3 text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                      wishlist.includes(activeSelectedCardObj.id)
                        ? 'bg-rose-600 text-white shadow-md'
                        : 'border border-rose-300/60 bg-white text-rose-600 hover:bg-rose-50 dark:bg-[#1a1117] dark:text-rose-300'
                    }`}
                  >
                    <FaHeart className="text-xs" /> ❤️ Wishlist
                  </button>

                  <button
                    onClick={() =>
                      showToast(
                        `Added Customized "${activeSelectedCardObj.name}" for ${recipientName} to Cart! 🛒`
                      )
                    }
                    className="rounded-full bg-pink-600 py-3 text-xs font-bold text-white transition hover:bg-pink-500 shadow-xl flex items-center justify-center gap-1.5"
                  >
                    <FaShoppingBag className="text-xs" /> 🛒 Add to Cart
                  </button>
                </div>

                <button
                  onClick={() =>
                    showToast(
                      `Proceeding to Checkout with Personalized "${activeSelectedCardObj.name}"! ⚡`
                    )
                  }
                  className="w-full rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-rose-700 py-3.5 text-xs font-extrabold text-white shadow-xl transition hover:from-rose-500 hover:to-pink-500 flex items-center justify-center gap-2"
                >
                  <FaBolt className="text-xs" /> ⚡ Buy Now (₹{activeSelectedCardObj.price})
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Pill Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 max-w-5xl mx-auto pt-4">
          <div className="flex items-center justify-center gap-2 rounded-2xl bg-white/80 p-3 text-xs font-bold text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 text-center border border-rose-200/50 shadow-sm">
            💌 Premium Cotton Paper
          </div>
          <div className="flex items-center justify-center gap-2 rounded-2xl bg-white/80 p-3 text-xs font-bold text-pink-700 dark:bg-pink-950/40 dark:text-pink-300 text-center border border-pink-200/50 shadow-sm">
            🎨 High-Res HD Print
          </div>
          <div className="flex items-center justify-center gap-2 rounded-2xl bg-white/80 p-3 text-xs font-bold text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 text-center border border-amber-200/50 shadow-sm">
            ✍️ Custom Calligraphy
          </div>
          <div className="flex items-center justify-center gap-2 rounded-2xl bg-white/80 p-3 text-xs font-bold text-red-700 dark:bg-red-950/40 dark:text-red-300 text-center border border-red-200/50 shadow-sm">
            🎁 Wax Seal Envelope Included
          </div>
          <div className="flex items-center justify-center gap-2 rounded-2xl bg-white/80 p-3 text-xs font-bold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 text-center border border-emerald-200/50 shadow-sm col-span-2 sm:col-span-1">
            🚚 Express Delivery
          </div>
        </div>
      </section>

      {/* ❤️ SPECIAL OFFER PROMOTIONAL BANNER */}
      <section id="special-offer" className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-rose-900 via-pink-900 to-red-950 text-white shadow-2xl p-8 sm:p-12 border border-rose-400/30 space-y-6">
        <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-pink-500/20 rounded-full blur-3xl" />
        <div className="absolute top-0 right-10 w-60 h-60 bg-amber-400/15 rounded-full blur-3xl" />

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-500/20 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-200 backdrop-blur-md">
              <FaTag /> Limited Time Valentine Special
            </span>

            <h2 className="text-3xl sm:text-5xl font-extrabold font-serif text-pink-100 tracking-tight">
              💝 Love Greeting Card Offer
            </h2>

            <p className="text-sm sm:text-base text-pink-100/90 leading-relaxed font-light">
              Make this Valentine's Day extra magical! Combine your greetings with our sweet bakery delights and enjoy special combo rewards.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <Link
                to="/love-greeting-card-offer"
                className="flex items-center gap-3 rounded-2xl bg-white/15 p-4 border border-amber-300/40 backdrop-blur-md transition-all duration-300 hover:bg-white/30 hover:scale-105 group cursor-pointer shadow-lg"
              >
                <span className="text-3xl animate-bounce">🎁</span>
                <div>
                  <h4 className="text-xs font-extrabold text-amber-300 group-hover:underline">Buy 2 Get 1 FREE</h4>
                  <p className="text-[10px] text-pink-100">Click to open special offer page ➔</p>
                </div>
              </Link>

              <Link
                to="/love-greeting-card-discount"
                className="flex items-center gap-3 rounded-2xl bg-white/15 p-4 border border-amber-300/40 backdrop-blur-md transition-all duration-300 hover:bg-white/30 hover:scale-105 group cursor-pointer shadow-lg"
              >
                <span className="text-3xl animate-bounce">⚡</span>
                <div>
                  <h4 className="text-xs font-extrabold text-amber-300 group-hover:underline">Flat 20% OFF</h4>
                  <p className="text-[10px] text-pink-100">Click to view 20% OFF page ➔</p>
                </div>
              </Link>

              <Link
                to="/free-premium-envelope"
                className="flex items-center gap-3 rounded-2xl bg-white/15 p-4 border border-amber-300/40 backdrop-blur-md transition-all duration-300 hover:bg-white/30 hover:scale-105 group cursor-pointer shadow-lg"
              >
                <span className="text-3xl animate-bounce">💌</span>
                <div>
                  <h4 className="text-xs font-extrabold text-amber-300 group-hover:underline">Free Premium Envelope</h4>
                  <p className="text-[10px] text-pink-100">Click to claim free envelope ➔</p>
                </div>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-4 bg-white/10 p-6 rounded-3xl border border-white/20 backdrop-blur-md text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-pink-200">
              Use Coupon Code:
            </span>
            <div className="flex items-center gap-2 rounded-2xl bg-black/40 px-6 py-3 border border-amber-300/40 font-mono text-xl font-extrabold text-amber-300 tracking-wider">
              <span>CARD2GET1FREE</span>
              <button
                onClick={copyPromoCode}
                className="ml-2 rounded-full p-2 hover:bg-white/20 transition text-white"
                title="Copy Promo Code"
              >
                {copiedCode ? <FaCheck className="text-emerald-400 text-sm" /> : <FaCopy className="text-sm" />}
              </button>
            </div>

            <Link
              to="/love-greeting-card-offer"
              className="w-full rounded-full bg-gradient-to-r from-rose-600 to-pink-600 py-3.5 text-xs font-extrabold text-white shadow-2xl transition hover:from-rose-500 hover:to-pink-500 hover:scale-105 block text-center uppercase tracking-wider border border-rose-300/30"
            >
              💝 Go To Buy 2 Get 1 FREE Offer Page
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="space-y-6 rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-[#1d1915] sm:p-10 border border-rose-300/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
            Real Customer Words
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
              <GiCupcake className="text-pink-400 text-xl" /> Akash Sweets Greetings Studio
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
                onClick={() => showToast('Subscribed to Greeting Cards Newsletter! 💌')}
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

export default ValentinesGreetingCardsPage;
