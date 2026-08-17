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

export const valentinesCakesData = [
  {
    id: 'val-1',
    name: '❤️ Heart Shape Red Velvet Cake',
    shortName: 'Heart Red Velvet Cake',
    originalPrice: 999,
    price: 799,
    rating: 5.0,
    reviewsCount: 740,
    badge: '20% OFF',
    popular: true,
    description: 'Classic heart-shaped crimson cocoa velvet cake with silky whipped cream cheese frosting and red rose petals.',
    image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=900&q=80',
    type: 'cake',
  },
  {
    id: 'val-2',
    name: '🍫 Chocolate Love Cake',
    shortName: 'Chocolate Love Cake',
    originalPrice: 1199,
    price: 949,
    rating: 4.9,
    reviewsCount: 580,
    badge: '21% OFF',
    popular: true,
    description: 'Decadent dark Belgian chocolate truffle cake decorated with ruby chocolate hearts and gold dust.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    type: 'cake',
  },
  {
    id: 'val-3',
    name: '🌹 Rose Theme Cake',
    shortName: 'Rose Theme Cake',
    originalPrice: 1499,
    price: 1199,
    rating: 5.0,
    reviewsCount: 620,
    badge: '20% OFF',
    popular: true,
    description: 'Hand-piped buttercream rose rosettes on wild berry sponge, infused with organic rose water essence.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=900&q=80',
    type: 'cake',
  },
  {
    id: 'val-4',
    name: '💕 Couple Special Cake',
    shortName: 'Couple Special Cake',
    originalPrice: 1799,
    price: 1399,
    rating: 5.0,
    reviewsCount: 810,
    badge: 'Romantic Special',
    popular: true,
    description: 'Double-heart dual flavor cake featuring Belgian Chocolate Fudge on one side and Strawberries & Cream on the other.',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80',
    type: 'cake',
  },
  {
    id: 'val-5',
    name: '🎁 Romantic Gift Cake Box',
    shortName: 'Romantic Gift Cake Box',
    originalPrice: 1999,
    price: 1599,
    rating: 5.0,
    reviewsCount: 890,
    badge: 'Bestseller',
    popular: true,
    description: 'Luxury Valentine gift hamper box featuring 1 Heart Red Velvet Cake, 2 Red Velvet Cupcakes, 4 Choc Macarons & 1 Rose Bouquet.',
    image: 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?auto=format&fit=crop&w=900&q=80',
    type: 'cake',
  },
  {
    id: 'val-6',
    name: '🍓 Strawberry Love Cake',
    shortName: 'Strawberry Love Cake',
    originalPrice: 1099,
    price: 879,
    rating: 4.8,
    reviewsCount: 420,
    badge: '20% OFF',
    popular: false,
    description: 'Fresh farm-picked strawberry whipped cream cake adorned with heart strawberry slices and white choc curls.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
    type: 'cake',
  },
];

export const valentinesGiftsData = [
  {
    id: 'gft-1',
    name: '🌹 Red Rose Bouquet',
    price: 499,
    originalPrice: 649,
    rating: 4.9,
    reviewsCount: 450,
    badge: 'Fresh & Romantic',
    description: 'Fresh velvet crimson red roses arranged beautifully in premium luxury paper wrapping with satin ribbon.',
    image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?auto=format&fit=crop&w=900&q=80',
    type: 'gift',
  },
  {
    id: 'gft-2',
    name: '🧸 Teddy Bear',
    price: 799,
    originalPrice: 999,
    rating: 4.8,
    reviewsCount: 380,
    badge: 'Ultra Soft',
    description: 'Ultra-soft plush cute teddy bear wearing a romantic red satin ribbon bow around its neck.',
    image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=900&q=80',
    type: 'gift',
  },
  {
    id: 'gft-3',
    name: '🍫 Premium Chocolate Gift Box',
    price: 999,
    originalPrice: 1299,
    rating: 5.0,
    reviewsCount: 520,
    badge: 'Artisan Chocolates',
    description: 'Handcrafted Belgian dark chocolate pralines & hazelnut truffles packed in an gold magnetic gift box.',
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=80',
    type: 'gift',
  },
  {
    id: 'gft-4',
    name: '💍 Couple Gift Hamper',
    price: 1499,
    originalPrice: 1899,
    rating: 4.9,
    reviewsCount: 410,
    badge: 'Couple Special',
    description: 'Exclusive romantic couple hamper containing scented soy candles, artisan chocolates & keepsake mugs.',
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80',
    type: 'gift',
  },
  {
    id: 'gft-5',
    name: '💖 Heart Gift Box',
    price: 1299,
    originalPrice: 1599,
    rating: 5.0,
    reviewsCount: 490,
    badge: 'Velvet Edition',
    description: 'Luxury red velvet heart-shaped gift box filled with fine truffles, dried roses & customized love message.',
    image: 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?auto=format&fit=crop&w=900&q=80',
    type: 'gift',
  },
  {
    id: 'gft-6',
    name: "🎁 Luxury Valentine's Gift Basket",
    price: 2499,
    originalPrice: 2999,
    rating: 5.0,
    reviewsCount: 630,
    badge: 'Grand Hamper',
    description: 'Ultimate grand luxury hamper: red roses bouquet, plush teddy bear, gourmet chocolates & scented candles.',
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80',
    type: 'gift',
  },
];

export const valentinesGreetingCardsData = [
  {
    id: 'crd-1',
    name: '❤️ Romantic Love Card',
    price: 99,
    originalPrice: 149,
    rating: 4.8,
    reviewsCount: 220,
    badge: 'Best Value',
    description: 'Elegant heart-embossed card with romantic metallic foil lettering and heartfelt printed quote.',
    image: 'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=900&q=80',
    type: 'card',
  },
  {
    id: 'crd-2',
    name: '🌹 Red Rose Greeting Card',
    price: 149,
    originalPrice: 199,
    rating: 4.9,
    reviewsCount: 310,
    badge: 'Floral Keepsake',
    description: 'Premium card featuring hand-illustrated red roses, gold foil accents & romantic poetry.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80',
    type: 'card',
  },
  {
    id: 'crd-3',
    name: '💕 Forever Love Card',
    price: 199,
    originalPrice: 249,
    rating: 4.9,
    reviewsCount: 280,
    badge: 'Forever Edition',
    description: 'Gold foil-stamped luxury greeting card crafted on heavy textured cotton cardstock paper.',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=80',
    type: 'card',
  },
  {
    id: 'crd-4',
    name: '💖 Heart Pop-Up Card',
    price: 249,
    originalPrice: 299,
    rating: 5.0,
    reviewsCount: 390,
    badge: '3D Pop-Up',
    description: 'Intricate 3D laser-cut pop-up card that unfolds into a stunning romantic heart rose garden.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
    type: 'card',
  },
  {
    id: 'crd-5',
    name: '✨ Luxury Handmade Card',
    price: 299,
    originalPrice: 399,
    rating: 5.0,
    reviewsCount: 340,
    badge: 'Artisan Handmade',
    description: 'Handcrafted artisan greeting card adorned with real pressed rose petals, delicate lace & wax seal.',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80',
    type: 'card',
  },
  {
    id: 'crd-6',
    name: "🎁 Personalized Valentine's Card",
    price: 399,
    originalPrice: 499,
    rating: 5.0,
    reviewsCount: 450,
    badge: 'Custom Photo Print',
    description: 'Personalized card printed with your custom message, couple names & romantic photo collage.',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=900&q=80',
    type: 'card',
  },
];

export const valentinesComboOffer = {
  id: 'combo-romantic',
  title: '💝 Romantic Combo',
  price: 2499,
  originalPrice: 3146,
  discount: 'Save 20%',
  badge: 'Ultimate Love Combo',
  description: 'Everything you need for an unforgettable Valentine date night! Handcrafted Heart Shape Cake, fresh Red Rose Bouquet, Belgian Chocolate Gift Box, and a personalized Greeting Card.',
  items: [
    { title: '❤️ Heart Shape Cake', desc: '500g Crimson Red Velvet' },
    { title: '🌹 Rose Bouquet', desc: '10 Fresh Red Roses' },
    { title: '🍫 Chocolate Gift Box', desc: 'Belgian Truffle Box' },
    { title: '💌 Greeting Card', desc: 'Personalized Greeting Card' },
  ],
  image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
};

const customerReviews = [
  {
    id: 1,
    name: 'Aakash & Riya Malhotra',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/33.jpg',
    text: 'Ordered the Romantic Combo for our date night. The Heart Cake, Rose Bouquet, and Chocolate Box made it truly magical!',
  },
  {
    id: 2,
    name: 'Karan Sharma',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
    text: 'The Luxury Gift Basket and 3D Pop-Up Card were top notch quality! My fiancée was completely surprised and happy.',
  },
  {
    id: 3,
    name: 'Meghna Kapoor',
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/women/55.jpg',
    text: 'Rose Theme Cake & Red Rose Bouquet matched perfectly. Fresh flowers, delicious cake, and fast midnight delivery!',
  },
];

const relatedFestivalOffers = [
  {
    title: '🎄 Christmas Offers',
    subtitle: 'Flat 22% OFF on traditional Plum & Chocolate cakes.',
    image: 'https://images.unsplash.com/photo-1512058564366-c9e7ba1862e7?auto=format&fit=crop&w=800&q=80',
    link: '/christmas-special',
    badge: 'Xmas Sale',
  },
  {
    title: '🪔 Diwali Offers',
    subtitle: 'Flat 20% to 50% OFF on festive dry fruit cakes.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    link: '/diwali-offers',
    badge: 'Diwali Sale',
  },
  {
    title: '🎆 New Year Offers',
    subtitle: 'Midnight party delivery & 40% OFF on champagne cakes.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
    link: '/new-year-offers',
    badge: '40% OFF',
  },
  {
    title: '🍕 Gourmet Pizzas & Fast Food',
    subtitle: 'Stone-baked pizzas, burgers & crispy fried chicken.',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80',
    link: '/gourmet-pizzas',
    badge: 'Hot Perks',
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

const ValentinesOffersPage = () => {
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

  const filterItems = (list) => {
    return list.filter((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const filteredCakes = filterItems(valentinesCakesData);
  const filteredGifts = filterItems(valentinesGiftsData);
  const filteredCards = filterItems(valentinesGreetingCardsData);

  return (
    <div className="space-y-16 py-2 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-rose-600 px-6 py-3.5 text-sm font-bold text-white shadow-2xl backdrop-blur-md animate-bounce border border-rose-300/40">
          <FaCheck className="text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ❤️ Romantic Background Ambient Hearts & Roses */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-25">
        <div className="absolute top-10 left-10 text-rose-500 text-3xl animate-bounce">❤️</div>
        <div className="absolute top-32 right-16 text-pink-400 text-4xl animate-pulse">🌹</div>
        <div className="absolute bottom-24 left-1/4 text-rose-400 text-3xl animate-pulse">💕</div>
        <div className="absolute top-1/2 right-10 text-amber-300 text-3xl animate-bounce">🎁</div>
        <div className="absolute bottom-10 right-1/4 text-pink-500 text-2xl animate-pulse">💌</div>
      </div>

      {/* ❤️ Hero Section with Romantic HD Red Rose Background */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#21020a] text-white shadow-[0_25px_70px_rgba(225,29,72,0.35)] min-h-[520px] lg:min-h-[560px] flex items-center border border-rose-400/40 p-6 sm:p-10 lg:p-14">
        {/* Full-Screen HD Romantic Red Rose Background */}
        <img
          src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=2000&q=80"
          alt="Romantic Red Roses Background"
          className="absolute inset-0 h-full w-full object-cover opacity-50 scale-105 transition-transform duration-1000 ease-out hover:scale-110 filter brightness-90 contrast-110"
        />

        {/* 40-50% Opacity Dark Romantic Overlay & Gradient Lighting */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#21020a]/95 via-[#4a0417]/80 to-[#180107]/75 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-pink-500/25 via-rose-600/10 to-transparent pointer-events-none" />

        {/* Decorative Floating Romantic Rose Petals, Hearts & Soft Sparkles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <span className="absolute top-8 left-10 text-2xl text-rose-400 animate-pulse drop-shadow-[0_0_12px_rgba(244,63,94,0.8)]">🌸</span>
          <span className="absolute top-1/4 left-1/3 text-xl text-pink-300 animate-bounce duration-1000 drop-shadow-md">💖</span>
          <span className="absolute bottom-12 left-12 text-3xl text-rose-500 animate-pulse duration-700">🌹</span>
          <span className="absolute top-12 right-1/3 text-lg text-amber-300 animate-pulse">✨</span>
          <span className="absolute bottom-16 right-1/4 text-2xl text-pink-400 animate-bounce duration-1000">❤️</span>
          <span className="absolute top-1/2 left-8 text-xl text-rose-300 animate-pulse">🌸</span>
        </div>

        {/* Hero Grid Container */}
        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column - Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-pink-300/40 bg-rose-950/60 px-5 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-pink-200 backdrop-blur-md shadow-lg">
              <GiSparkles className="text-amber-300 text-sm animate-spin duration-3000" /> 🌹 Luxury Valentine's Collection
            </span>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white font-serif leading-tight drop-shadow-xl">
              ❤️ Valentine's Day <span className="bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">Special Offers</span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-pink-100/90 font-light max-w-xl mx-auto lg:mx-0 drop-shadow-sm">
              Celebrate love with premium cakes, romantic gifts, fresh rose bouquets, chocolates, and exclusive Valentine's Day offers.
            </p>

            {/* Action Glassmorphism Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#cakes-section"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(225,29,72,0.5)] transition-all duration-300 hover:from-rose-500 hover:to-pink-500 hover:scale-105 border border-rose-300/40"
              >
                ❤️ Shop Now
              </a>
              <a
                href="#gifts-section"
                className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-7 py-3.5 text-sm font-extrabold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/30 hover:scale-105 border border-pink-200/40 shadow-lg"
              >
                🎁 Explore Romantic Gifts
              </a>
            </div>
          </div>

          {/* Right Column - Large HD Rose Bouquet Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group max-w-md w-full animate-pulse duration-1000">
              {/* Glowing Ambient Backdrop Aura */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-rose-600 via-pink-500 to-amber-400 opacity-60 blur-xl group-hover:opacity-90 transition duration-500" />

              <div className="relative overflow-hidden rounded-3xl border-2 border-pink-300/40 bg-rose-950/40 p-2 shadow-2xl backdrop-blur-sm transition-all duration-500 hover:shadow-rose-500/40 hover:shadow-2xl">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] sm:aspect-square">
                  <img
                    src="https://images.unsplash.com/photo-1562690868-60bbe7293e94?auto=format&fit=crop&w=1000&q=80"
                    alt="Fresh Red Rose Bouquet"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                  
                  {/* Floating Badge Overlay on Rose Bouquet */}
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/75 backdrop-blur-md p-3 text-center border border-pink-400/40 shadow-lg">
                    <span className="text-xs font-extrabold text-amber-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
                      🌹 Fresh Red Rose Bouquet
                    </span>
                    <span className="block text-[11px] text-pink-200 font-light mt-0.5">
                      Handcrafted with satin ribbon & luxury wrapping
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 💕 Valentine's Mega Sale Banner – Surprise Your Valentine! 🌹 */}
      <div id="valentines-mega-sale" className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#70102b] via-[#94193b] to-[#380614] p-6 text-white shadow-[0_24px_80px_rgba(148,25,59,0.4)] sm:p-8 lg:p-10 border border-pink-400/30">
        {/* Ambient Floating Love Decorations (Hearts, Rose Petals, Sparkles) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
          <span className="absolute top-4 left-6 text-2xl text-rose-300 animate-pulse">❤️</span>
          <span className="absolute bottom-4 right-10 text-2xl text-pink-400 animate-bounce">🌸</span>
          <span className="absolute top-1/2 left-1/3 text-xl text-amber-200 animate-spin duration-3000">✨</span>
          <span className="absolute bottom-8 left-10 text-2xl text-rose-400 animate-pulse">💌</span>
        </div>

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Column Content (order-2 on mobile, order-1 on lg screens) */}
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-pink-500 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-lg animate-pulse">
                <FaGift className="text-rose-200" /> 💕 Love Celebration Offer
              </span>
              <span className="rounded-full bg-amber-400 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-black">
                Flat 20% to 40% OFF
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-pink-200 font-serif">
                Surprise Your Valentine! 🌹
              </h3>
              <p className="text-sm text-pink-100/90 font-light leading-relaxed">
                Express your deepest feelings with fresh velvet red rose bouquets, handcrafted heart-shaped cakes, artisan chocolate gift boxes, and adorable teddy bears!
              </p>
              <ul className="space-y-2 text-sm text-cream/90 font-light">
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-300 text-xs" /> 💌 <strong>Free Romantic Greeting Card</strong> with custom love message.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-300 text-xs" /> 🎀 <strong>Free Premium Velvet Gift Ribbon & Rose Petals Wrapping</strong>.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheck className="text-amber-300 text-xs" /> 🚚 <strong>Free Express Midnight Delivery</strong> on orders above <strong>₹999</strong>.
                </li>
              </ul>
            </div>

            {/* Countdown Box */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-xs font-bold uppercase tracking-wider text-pink-200 flex items-center gap-1.5">
                <FaClock /> Offer Ends In:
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

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => {
                  showToast('Applied Valentine\'s Day Discount Coupon! 💕');
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-rose-700 px-8 py-3.5 text-xs font-extrabold text-white shadow-xl transition-all duration-300 hover:from-rose-500 hover:to-pink-500 hover:scale-105"
              >
                Order Now & Claim Offer ❤️
              </button>
              <a
                href="#valentines-catalogue"
                className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-8 py-3.5 text-xs font-extrabold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/30 hover:scale-105 border border-pink-200/40 shadow-lg"
              >
                🎁 Explore Hampers
              </a>
            </div>
          </div>

          {/* Right Column 4K Romantic Love Image (order-1 on mobile, order-2 on lg screens) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative group max-w-sm sm:max-w-md lg:max-w-md w-full">
              {/* Soft Red & Pink Glowing Backdrop Aura */}
              <div className="absolute -inset-2 rounded-[24px] bg-gradient-to-r from-rose-600 via-pink-500 to-amber-400 opacity-75 blur-xl group-hover:opacity-100 transition duration-500 animate-pulse" />

              <div className="relative overflow-hidden rounded-[20px] border-2 border-pink-400/50 bg-rose-950/40 p-2 shadow-[0_0_60px_rgba(225,29,72,0.5)] backdrop-blur-sm transition-all duration-500 hover:shadow-rose-400/70 hover:shadow-2xl">
                <div className="relative overflow-hidden rounded-[16px] aspect-[4/3] sm:aspect-square">
                  <img
                    src="/images/surprise_valentine_love.png"
                    alt="Surprise Your Valentine - Roses, Heart Cake, Teddy Bear and Gifts"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                  
                  {/* Floating Overlay Badge */}
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/80 backdrop-blur-md p-3 text-center border border-pink-400/50 shadow-xl">
                    <span className="text-xs font-extrabold text-pink-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
                      🌹 Romantic Roses & Heart Cake
                    </span>
                    <span className="block text-[11px] text-pink-100/90 font-light mt-0.5">
                      Teddy bear, chocolate box & heart bokeh lights
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-[2rem] border border-rose-300/30 bg-white p-6 shadow-soft dark:bg-[#1d1915] dark:border-white/10">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
            🌹 Valentine Catalogue
          </span>
          <h3 className="text-2xl font-bold text-bakery dark:text-cream font-serif">Explore All Valentine Delights</h3>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 🎂 SECTION 1: VALENTINE'S CAKE COLLECTION */}
      {/* ------------------------------------------------------------- */}
      <section id="cakes-section" className="space-y-6 scroll-mt-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-rose-300/20 pb-4 dark:border-white/10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
              🎂 Handcrafted Baking
            </span>
            <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif mt-1">
              Valentine's Cake Collection
            </h2>
            <p className="text-xs text-bakery/75 dark:text-slate-300">
              Crimson velvet sponges, Belgian chocolate truffles & hand-piped rose rosettes.
            </p>
          </div>
          <span className="text-xs font-bold text-rose-600 dark:text-amber-300">
            Showing {filteredCakes.length} Cakes
          </span>
        </div>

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
                        ❤️ {product.badge}
                      </span>
                    )}

                    <div className="absolute right-3 bottom-3 flex flex-col gap-2">
                      <button
                        onClick={() => toggleWishlist(product.id, product.shortName)}
                        className={`rounded-full p-2.5 shadow-lg backdrop-blur-md transition ${
                          isWishlisted ? 'bg-rose-600 text-white' : 'bg-white/90 text-bakery hover:bg-white'
                        }`}
                        title="Add to Wishlist"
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

                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-bakery dark:text-cream group-hover:text-rose-600 transition-colors font-serif">
                        {product.name}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 text-amber-500 font-bold">
                        <FaStar />
                        <span>{product.rating} ({product.reviewsCount})</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        Romantic Artisan Bake
                      </span>
                    </div>

                    <p className="text-xs leading-5 text-bakery/75 dark:text-slate-300 line-clamp-2">
                      {product.description}
                    </p>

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

                    <div className="flex items-baseline justify-between pt-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">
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

                <div className="p-5 pt-0 grid grid-cols-2 gap-2 mt-3">
                  <button
                    onClick={() =>
                      showToast(`Added ${currentQty} x ${product.shortName} (${currentWeight}) to Cart! 🛒`)
                    }
                    className="rounded-full border border-rose-300/40 bg-white py-2.5 text-xs font-bold text-bakery transition hover:bg-cream dark:bg-[#251f1a] dark:text-cream dark:hover:bg-cream/20"
                  >
                    🛒 Add to Cart
                  </button>
                  <button
                    onClick={() =>
                      showToast(`Redirecting to checkout for ${product.shortName} ⚡`)
                    }
                    className="rounded-full bg-rose-600 py-2.5 text-xs font-bold text-white text-center transition hover:bg-rose-500 shadow-md"
                  >
                    ⚡ Buy Now
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 🎁 SECTION 2: VALENTINE'S GIFTS COLLECTION */}
      {/* ------------------------------------------------------------- */}
      <section id="gifts-section" className="space-y-6 scroll-mt-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-rose-300/20 pb-4 dark:border-white/10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
              <FaGift /> Romantic Gifts
            </span>
            <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif mt-2">
              🎁 Valentine's Gifts
            </h2>
            <p className="text-xs text-bakery/75 dark:text-slate-300">
              Surprise your loved one with beautiful gifts and make this Valentine's Day unforgettable.
            </p>
          </div>
          <span className="text-xs font-bold text-rose-600 dark:text-amber-300">
            Showing {filteredGifts.length} Gift Items
          </span>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGifts.map((gift) => {
            const currentQty = quantities[gift.id] || 1;
            const isWishlisted = wishlist.includes(gift.id);

            return (
              <article
                key={gift.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-rose-300/30 bg-white/90 backdrop-blur-md shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915]/90 dark:border-white/10"
              >
                <div>
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={gift.image}
                      alt={gift.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                    {gift.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-pink-600 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                        🎁 {gift.badge}
                      </span>
                    )}

                    <div className="absolute right-3 bottom-3 flex flex-col gap-2">
                      <button
                        onClick={() => toggleWishlist(gift.id, gift.name)}
                        className={`rounded-full p-2.5 shadow-lg backdrop-blur-md transition ${
                          isWishlisted ? 'bg-rose-600 text-white' : 'bg-white/90 text-bakery hover:bg-white'
                        }`}
                        title="Add to Wishlist"
                      >
                        <FaHeart className="text-xs" />
                      </button>
                      <button
                        onClick={() => setQuickViewProduct({ ...gift, calculatedPrice: gift.price, calculatedOrigPrice: gift.originalPrice })}
                        className="rounded-full bg-white/90 p-2.5 text-bakery shadow-lg backdrop-blur-md transition hover:bg-white dark:bg-[#2c2018] dark:text-cream"
                        title="Quick View"
                      >
                        <FaEye className="text-xs" />
                      </button>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-bakery dark:text-cream group-hover:text-rose-600 transition-colors font-serif">
                        {gift.name}
                      </h3>
                      <div className="flex items-center gap-1 text-amber-500 text-xs font-bold shrink-0">
                        <FaStar />
                        <span>{gift.rating}</span>
                      </div>
                    </div>

                    <p className="text-xs leading-5 text-bakery/75 dark:text-slate-300 line-clamp-2">
                      {gift.description}
                    </p>

                    <div className="flex items-baseline justify-between pt-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">
                          ₹{gift.price}
                        </span>
                        {gift.originalPrice && (
                          <span className="text-xs text-bakery/50 line-through dark:text-slate-400">
                            ₹{gift.originalPrice}
                          </span>
                        )}
                      </div>
                      {gift.originalPrice && (
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md">
                          Save ₹{gift.originalPrice - gift.price}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Quantity:
                      </span>
                      <div className="flex items-center rounded-full border border-bakery/15 bg-cream/50 p-1 dark:bg-[#2b2018]">
                        <button
                          onClick={() => handleQuantityChange(gift.id, -1)}
                          className="rounded-full p-1.5 text-bakery hover:bg-white dark:text-cream"
                        >
                          <FaMinus className="text-[9px]" />
                        </button>
                        <span className="px-3 text-xs font-bold text-bakery dark:text-cream">
                          {currentQty}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(gift.id, 1)}
                          className="rounded-full p-1.5 text-bakery hover:bg-white dark:text-cream"
                        >
                          <FaPlus className="text-[9px]" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 flex flex-col gap-2 mt-3">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => toggleWishlist(gift.id, gift.name)}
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
                        showToast(`Added ${currentQty} x ${gift.name} to Cart! 🛒`)
                      }
                      className="rounded-full bg-pink-600 py-2.5 text-xs font-bold text-white transition hover:bg-pink-500 shadow-md flex items-center justify-center gap-1"
                    >
                      <FaShoppingBag className="text-[10px]" /> Add to Cart
                    </button>
                  </div>
                  <button
                    onClick={() =>
                      showToast(`Redirecting to checkout for ${gift.name} ⚡`)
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

      {/* ------------------------------------------------------------- */}
      {/* 💌 SECTION 3: VALENTINE'S GREETING CARDS */}
      {/* ------------------------------------------------------------- */}
      <section id="cards-section" className="space-y-6 scroll-mt-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-rose-300/20 pb-4 dark:border-white/10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
              💌 Greeting Cards
            </span>
            <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif mt-2">
              💌 Valentine's Greeting Cards
            </h2>
            <p className="text-xs text-bakery/75 dark:text-slate-300">
              Express your love with beautiful Valentine's greeting cards.
            </p>
          </div>
          <span className="text-xs font-bold text-amber-600 dark:text-amber-300">
            Showing {filteredCards.length} Greeting Cards
          </span>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCards.map((card) => {
            const currentQty = quantities[card.id] || 1;
            const isWishlisted = wishlist.includes(card.id);

            return (
              <article
                key={card.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-rose-300/30 bg-white/90 backdrop-blur-md shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915]/90 dark:border-white/10"
              >
                <div>
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                    {card.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-amber-500 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-black shadow-md">
                        💌 {card.badge}
                      </span>
                    )}

                    <div className="absolute right-3 bottom-3 flex flex-col gap-2">
                      <button
                        onClick={() => toggleWishlist(card.id, card.name)}
                        className={`rounded-full p-2.5 shadow-lg backdrop-blur-md transition ${
                          isWishlisted ? 'bg-rose-600 text-white' : 'bg-white/90 text-bakery hover:bg-white'
                        }`}
                        title="Add to Wishlist"
                      >
                        <FaHeart className="text-xs" />
                      </button>
                      <button
                        onClick={() => setQuickViewProduct({ ...card, calculatedPrice: card.price, calculatedOrigPrice: card.originalPrice })}
                        className="rounded-full bg-white/90 p-2.5 text-bakery shadow-lg backdrop-blur-md transition hover:bg-white dark:bg-[#2c2018] dark:text-cream"
                        title="Quick View"
                      >
                        <FaEye className="text-xs" />
                      </button>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-bakery dark:text-cream group-hover:text-rose-600 transition-colors font-serif">
                        {card.name}
                      </h3>
                    </div>

                    <p className="text-xs leading-5 text-bakery/75 dark:text-slate-300 line-clamp-2">
                      {card.description}
                    </p>

                    <div className="flex items-baseline justify-between pt-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">
                          ₹{card.price}
                        </span>
                        {card.originalPrice && (
                          <span className="text-xs text-bakery/50 line-through dark:text-slate-400">
                            ₹{card.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-md">
                        Handcrafted Print
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Quantity:
                      </span>
                      <div className="flex items-center rounded-full border border-bakery/15 bg-cream/50 p-1 dark:bg-[#2b2018]">
                        <button
                          onClick={() => handleQuantityChange(card.id, -1)}
                          className="rounded-full p-1.5 text-bakery hover:bg-white dark:text-cream"
                        >
                          <FaMinus className="text-[9px]" />
                        </button>
                        <span className="px-3 text-xs font-bold text-bakery dark:text-cream">
                          {currentQty}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(card.id, 1)}
                          className="rounded-full p-1.5 text-bakery hover:bg-white dark:text-cream"
                        >
                          <FaPlus className="text-[9px]" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 flex flex-col gap-2 mt-3">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => toggleWishlist(card.id, card.name)}
                      className={`rounded-full py-2 text-xs font-bold transition flex items-center justify-center gap-1 ${
                        isWishlisted
                          ? 'bg-rose-600 text-white'
                          : 'border border-rose-300/40 bg-white text-rose-600 hover:bg-rose-50 dark:bg-[#251f1a] dark:text-rose-300'
                      }`}
                    >
                      <FaHeart className="text-[10px]" /> Wishlist
                    </button>
                    <button
                      onClick={() =>
                        showToast(`Added ${currentQty} x ${card.name} to Cart! 🛒`)
                      }
                      className="rounded-full bg-pink-600 py-2 text-xs font-bold text-white transition hover:bg-pink-500 shadow-md flex items-center justify-center gap-1"
                    >
                      <FaShoppingBag className="text-[10px]" /> Add to Cart
                    </button>
                  </div>
                  <button
                    onClick={() =>
                      showToast(`Redirecting to checkout for ${card.name} ⚡`)
                    }
                    className="w-full rounded-full bg-rose-600 py-2 text-xs font-bold text-white transition hover:bg-rose-500 shadow-md flex items-center justify-center gap-1"
                  >
                    <FaBolt className="text-[10px]" /> Buy Now
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 💝 SECTION 4: VALENTINE'S COMBO OFFERS */}
      {/* ------------------------------------------------------------- */}
      <section id="combo-section" className="space-y-6 scroll-mt-6">
        <div className="flex flex-col gap-2 border-b border-rose-300/20 pb-4 dark:border-white/10">
          <span className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white w-fit shadow-md animate-pulse">
            <FaGift /> ❤️ Valentine's Combo Offers
          </span>
          <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif mt-2">
            💝 Romantic Combo Feast
          </h2>
          <p className="text-xs text-bakery/75 dark:text-slate-300">
            The complete luxury Valentine bundle featuring our top cake, rose bouquet, chocolate box, and greeting card.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#4d0c1c] via-[#73122c] to-[#2b050f] p-6 text-white shadow-[0_24px_80px_rgba(115,18,44,0.4)] sm:p-8 lg:p-10 border border-rose-400/30">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-rose-600 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-white shadow-md">
                  {valentinesComboOffer.badge}
                </span>
                <span className="rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-black shadow-md">
                  {valentinesComboOffer.discount}
                </span>
              </div>

              <h3 className="text-3xl font-extrabold sm:text-5xl font-serif text-pink-100">
                {valentinesComboOffer.title}
              </h3>

              <p className="text-xs sm:text-sm leading-6 text-cream/90 font-light">
                {valentinesComboOffer.description}
              </p>

              {/* Combo Items Included Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {valentinesComboOffer.items.map((item) => {
                  const isHeartCake = item.title.includes('Heart Shape Cake');
                  const isRoseBouquet = item.title.includes('Rose Bouquet');
                  const isChocolateBox = item.title.includes('Chocolate Gift Box');
                  const isGreetingCard = item.title.includes('Greeting Card');

                  if (isHeartCake) {
                    return (
                      <Link
                        key={item.title}
                        to="/heart-shape-cake"
                        className="flex flex-col rounded-2xl bg-rose-950/80 p-3.5 border border-amber-400/40 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-amber-300 hover:bg-rose-900 shadow-md group cursor-pointer"
                      >
                        <span className="text-sm font-bold text-amber-300 flex items-center gap-1.5 group-hover:text-white transition-colors">
                          {item.title} →
                        </span>
                        <span className="text-[11px] text-cream/80 mt-0.5">{item.desc} (Click to Customize)</span>
                      </Link>
                    );
                  }

                  if (isRoseBouquet) {
                    return (
                      <Link
                        key={item.title}
                        to="/rose-bouquet"
                        className="flex flex-col rounded-2xl bg-rose-950/80 p-3.5 border border-amber-400/40 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-amber-300 hover:bg-rose-900 shadow-md group cursor-pointer"
                      >
                        <span className="text-sm font-bold text-amber-300 flex items-center gap-1.5 group-hover:text-white transition-colors">
                          {item.title} →
                        </span>
                        <span className="text-[11px] text-cream/80 mt-0.5">{item.desc} (Click to Customize)</span>
                      </Link>
                    );
                  }

                  if (isChocolateBox) {
                    return (
                      <Link
                        key={item.title}
                        to="/chocolate-gift-box"
                        className="flex flex-col rounded-2xl bg-rose-950/80 p-3.5 border border-amber-400/40 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-amber-300 hover:bg-rose-900 shadow-md group cursor-pointer"
                      >
                        <span className="text-sm font-bold text-amber-300 flex items-center gap-1.5 group-hover:text-white transition-colors">
                          {item.title} →
                        </span>
                        <span className="text-[11px] text-cream/80 mt-0.5">{item.desc} (Click to Customize)</span>
                      </Link>
                    );
                  }

                  if (isGreetingCard) {
                    return (
                      <Link
                        key={item.title}
                        to="/valentines-greeting-cards"
                        className="flex flex-col rounded-2xl bg-rose-950/80 p-3.5 border border-amber-400/40 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-amber-300 hover:bg-rose-900 shadow-md group cursor-pointer"
                      >
                        <span className="text-sm font-bold text-amber-300 flex items-center gap-1.5 group-hover:text-white transition-colors">
                          {item.title} →
                        </span>
                        <span className="text-[11px] text-cream/80 mt-0.5">{item.desc} (Click to Personalize)</span>
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={item.title}
                      className="flex flex-col rounded-2xl bg-black/40 p-3.5 border border-white/15 backdrop-blur-md"
                    >
                      <span className="text-sm font-bold text-amber-300 flex items-center gap-1.5">
                        {item.title}
                      </span>
                      <span className="text-[11px] text-cream/70 mt-0.5">{item.desc}</span>
                    </div>
                  );
                })}
              </div>

              {/* Pricing & Buy Button */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/15">
                <div>
                  <span className="text-xs uppercase tracking-wider text-pink-200 block font-semibold">
                    Combo Price:
                  </span>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-amber-300">
                      ₹{valentinesComboOffer.price}
                    </span>
                    <span className="text-base text-cream/50 line-through">
                      ₹{valentinesComboOffer.originalPrice}
                    </span>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-500/30">
                      Save ₹{valentinesComboOffer.originalPrice - valentinesComboOffer.price}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() =>
                    showToast('Added 💝 Romantic Combo to Cart! Enjoy 20% Savings 🎁')
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-8 py-3.5 text-xs font-extrabold text-black shadow-xl transition-all duration-300 hover:bg-white hover:scale-105"
                >
                  <FaGift /> 🎁 Buy Combo
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl min-h-[320px] lg:min-h-[400px]">
              <img
                src={valentinesComboOffer.image}
                alt="Romantic Combo Hamper"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/70 backdrop-blur-md p-3.5 text-center border border-pink-400/30">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center justify-center gap-2">
                  🌹 All-In-One Valentine Celebration Box (Free Midnight Delivery)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <div className="space-y-6 rounded-[2.5rem] bg-cream/60 p-6 shadow-soft dark:bg-[#2b1f1a]/80 sm:p-10 border border-rose-300/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
            Customer Testimonials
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
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
              More Celebrations
            </span>
            <h3 className="text-3xl font-bold text-bakery dark:text-cream">Related Festival Offers</h3>
          </div>
          <Link to="/offers" className="text-xs font-bold text-rose-600 hover:underline dark:text-rose-400">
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
                <h4 className="text-base font-bold text-bakery dark:text-cream group-hover:text-rose-600 transition-colors">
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
      <div className="rounded-[2.5rem] bg-[#1a0810] p-8 text-cream shadow-2xl space-y-8 border border-pink-400/20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <GiCupcake className="text-pink-400 text-xl" /> Akash Sweets Valentine Store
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
                onClick={() => showToast('Subscribed to Valentine Newsletter! ❤️')}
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
          <div className="relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-2xl dark:bg-[#1f1a16] border border-pink-300/30 md:p-8">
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
                  {quickViewProduct.rating && (
                    <div className="flex items-center gap-2 text-sm text-amber-500 font-bold">
                      <FaStar />
                      <span>{quickViewProduct.rating} ({quickViewProduct.reviewsCount || 100} reviews)</span>
                    </div>
                  )}
                  <p className="text-xs leading-6 text-bakery/75 dark:text-slate-300">
                    {quickViewProduct.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="rounded-full bg-rose-500/20 px-3 py-1 text-[11px] font-bold text-rose-700 dark:text-rose-300">
                      ❤️ Valentine Special
                    </span>
                    <span className="rounded-full bg-pink-600/10 px-3 py-1 text-[11px] font-bold text-pink-600 dark:text-pink-400">
                      ✨ Express Delivery
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-rose-600 dark:text-rose-400">
                      ₹{quickViewProduct.calculatedPrice || quickViewProduct.price}
                    </span>
                    {quickViewProduct.calculatedOrigPrice && (
                      <span className="text-sm text-bakery/50 line-through dark:text-slate-400">
                        ₹{quickViewProduct.calculatedOrigPrice}
                      </span>
                    )}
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

export default ValentinesOffersPage;

