import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaSearch,
  FaStar,
  FaHeart,
  FaEye,
  FaShoppingBag,
  FaBolt,
  FaTimes,
  FaFilter,
  FaCheck,
  FaPlus,
  FaMinus,
  FaClock,
  FaPizzaSlice,
  FaHamburger,
  FaDrumstickBite,
  FaFire,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
  FaUtensils,
  FaGift,
} from 'react-icons/fa';

import { useAuth } from '../context/AuthContext';
import { executeBuyNow } from '../utils/buyNowHelper';

export const gourmetPizzasData = [
  {
    id: 'pz-1',
    name: 'Margherita Pizza',
    price: 399,
    originalPrice: 499,
    rating: 4.8,
    reviewsCount: 180,
    badge: 'Classic Best Seller',
    stock: 30,
    description: 'San Marzano tomato sauce, fresh buffalo mozzarella, and aromatic basil leaves.',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80',
    type: 'pizza',
    isVeg: true,
  },
  {
    id: 'pz-2',
    name: 'Cheese Burst Pizza',
    price: 499,
    originalPrice: 599,
    rating: 4.9,
    reviewsCount: 210,
    badge: 'Cheese Burst',
    stock: 25,
    description: 'Double crust stuffed with liquid cheddar cheese. Served with complimentary garlic dip.',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=900&q=80',
    type: 'pizza',
    isVeg: true,
  },
  {
    id: 'pz-3',
    name: 'Veg Supreme Pizza',
    price: 549,
    originalPrice: 649,
    rating: 4.8,
    reviewsCount: 140,
    badge: 'Loaded Veggies',
    stock: 20,
    description: 'Loaded with crisp bell peppers, black olives, red onions, and melted mozzarella.',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
    type: 'pizza',
    isVeg: true,
  },
  {
    id: 'pz-4',
    name: 'Farmhouse Pizza',
    price: 599,
    originalPrice: 699,
    rating: 4.9,
    reviewsCount: 125,
    badge: 'Popular',
    stock: 18,
    description: 'Topped with fresh forest mushrooms, onions, crisp capsicum, and juicy tomatoes.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
    type: 'pizza',
    isVeg: true,
  },
  {
    id: 'pz-5',
    name: 'Mexican Green Wave',
    price: 649,
    originalPrice: 749,
    rating: 4.7,
    reviewsCount: 160,
    badge: 'Spicy Delight',
    stock: 22,
    description: 'Loaded with sweet corn, sliced jalapeños, red onions, bell peppers, and melted cheese.',
    image: 'https://images.unsplash.com/photo-1548365328-8f8c8f298d81?auto=format&fit=crop&w=900&q=80',
    type: 'pizza',
    isVeg: true,
  },
  {
    id: 'pz-6',
    name: 'Spicy Paneer Pizza',
    price: 699,
    originalPrice: 799,
    rating: 4.9,
    reviewsCount: 175,
    badge: 'Desi Special',
    stock: 16,
    description: 'Tandoori marinated spicy paneer cubes, red paprika, capsicum, and mint mayo.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80',
    type: 'pizza',
    isVeg: true,
  },
  {
    id: 'pz-7',
    name: 'Mediterranean Pizza',
    price: 749,
    originalPrice: 849,
    rating: 4.8,
    reviewsCount: 110,
    badge: 'Exotic',
    stock: 15,
    description: 'Black olives, crumbled feta cheese, sundried tomatoes, and fresh oregano.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
    type: 'pizza',
    isVeg: true,
  },
  {
    id: 'pz-8',
    name: "Chef's Special Pizza",
    price: 899,
    originalPrice: 999,
    rating: 5.0,
    reviewsCount: 195,
    badge: "Chef's Special",
    stock: 12,
    description: 'Premium gourmet pizza with mixed exotic vegetables, artisan toppings, and truffle glaze.',
    image: 'https://images.unsplash.com/photo-1548946526-f69e2424cf45?auto=format&fit=crop&w=900&q=80',
    type: 'pizza',
    isVeg: true,
  },
];

export const premiumBurgersData = [
  {
    id: 'bg-1',
    name: 'Classic Veg Burger',
    price: 199,
    originalPrice: 249,
    rating: 4.8,
    reviewsCount: 150,
    badge: 'Fresh & Crisp',
    stock: 35,
    description: 'Crispy veggie patty layered with garden lettuce, vine tomatoes, creamy mayonnaise, and toasted sesame bun.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
    type: 'burger',
    isVeg: true,
    options: ['Single Patty', 'Double Patty (+₹50)', 'Meal Combo (+₹99)'],
  },
  {
    id: 'bg-2',
    name: 'Cheese Burger',
    price: 249,
    originalPrice: 299,
    rating: 4.9,
    reviewsCount: 185,
    badge: 'Cheesy Melt',
    stock: 30,
    description: 'Golden grilled patty topped with melted cheddar cheese slice, crunchy pickles, caramelized onions & house sauce.',
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=900&q=80',
    type: 'burger',
    isVeg: true,
    options: ['Classic Cheese', 'Double Cheese (+₹40)', 'Loaded Bacon Veg (+₹70)'],
  },
  {
    id: 'bg-3',
    name: 'Spicy Paneer Burger',
    price: 279,
    originalPrice: 329,
    rating: 4.8,
    reviewsCount: 165,
    badge: 'Fiery & Bold',
    stock: 25,
    description: 'Crunchy paneer patty marinated in hot spices, fiery peri-peri drizzle, cabbage slaw & jalapeño slices.',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=900&q=80',
    type: 'burger',
    isVeg: true,
    options: ['Medium Spicy', 'Extra Spicy 🔥', 'Cheese Stuffed (+₹45)'],
  },
  {
    id: 'bg-4',
    name: 'Mushroom Burger',
    price: 299,
    originalPrice: 349,
    rating: 4.7,
    reviewsCount: 130,
    badge: 'Gourmet Special',
    stock: 20,
    description: 'Sautéed wild garlic mushrooms, melted Swiss cheese, caramelized onions & truffle aioli on brioche.',
    image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&w=900&q=80',
    type: 'burger',
    isVeg: true,
    options: ['Brioche Bun', 'Whole Wheat Bun', 'Extra Mushrooms (+₹50)'],
  },
  {
    id: 'bg-5',
    name: 'Veg Supreme Burger',
    price: 329,
    originalPrice: 389,
    rating: 4.9,
    reviewsCount: 210,
    badge: 'Customer Favorite',
    stock: 22,
    description: 'Double crunch herb vegetable patty loaded with double cheese slice, crispy onion rings & sweet chilli relish.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
    type: 'burger',
    isVeg: true,
    options: ['Standard Supreme', 'Monster Size (+₹80)', 'Fries Combo (+₹99)'],
  },
  {
    id: 'bg-6',
    name: "Chef's Special Burger",
    price: 399,
    originalPrice: 499,
    rating: 5.0,
    reviewsCount: 240,
    badge: "Chef's Masterpiece",
    stock: 15,
    description: 'Ultra gourmet burger with smoked artisan cheese, grilled bell peppers, caramelized shallots & smoked Chipotle sauce.',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=80',
    type: 'burger',
    isVeg: true,
    options: ['Chef Signature', 'Truffle Mayo Dip (+₹30)', 'Deluxe Box (+₹120)'],
  },
];

export const crispyChickenData = [
  {
    id: 'ck-1',
    name: 'Crispy Chicken',
    price: 249,
    originalPrice: 299,
    rating: 4.8,
    reviewsCount: 170,
    badge: 'Original Spice',
    stock: 30,
    description: 'Tender & juicy chicken fried to golden perfection with a crunchy coating and secret herbs.',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=900&q=80',
    type: 'chicken',
    isVeg: false,
    options: ['2 Pcs Regular', '4 Pcs Bucket (+₹200)', 'Garlic Dip Included'],
  },
  {
    id: 'ck-2',
    name: 'Hot & Crispy Chicken',
    price: 299,
    originalPrice: 349,
    rating: 4.9,
    reviewsCount: 215,
    badge: 'Fiery Spicy',
    stock: 28,
    description: 'Extra spicy crispy chicken infused with paprika cayenne rub and served with hot honey drizzle.',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80',
    type: 'chicken',
    isVeg: false,
    options: ['Spicy Crunch', 'Ghost Pepper Kick 🔥', 'Cheese Drizzle (+₹35)'],
  },
  {
    id: 'ck-3',
    name: 'Chicken Wings',
    price: 279,
    originalPrice: 329,
    rating: 4.8,
    reviewsCount: 190,
    badge: '6 Wings Pack',
    stock: 25,
    description: '6 pieces of crispy fried wings tossed in signature BBQ glaze or fiery buffalo spice sauce.',
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=900&q=80',
    type: 'chicken',
    isVeg: false,
    options: ['BBQ Glazed', 'Hot Buffalo Wings', 'Honey Mustard Dip'],
  },
  {
    id: 'ck-4',
    name: 'Chicken Strips',
    price: 259,
    originalPrice: 309,
    rating: 4.7,
    reviewsCount: 145,
    badge: '5 Boneless Tenders',
    stock: 22,
    description: '5 pieces 100% boneless breast chicken strips with crisp outer shell, served with garlic mayo dip.',
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=900&q=80',
    type: 'chicken',
    isVeg: false,
    options: ['5 Pcs Strips', '10 Pcs Jumbo Strip Pack (+₹220)', 'Smoked Aioli Dip'],
  },
  {
    id: 'ck-5',
    name: 'Chicken Popcorn',
    price: 199,
    originalPrice: 239,
    rating: 4.8,
    reviewsCount: 230,
    badge: 'Snack Favorite',
    stock: 35,
    description: 'Bite-sized crispy chicken poppers tossed with Peri-Peri seasoning and aromatic sea salt.',
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=900&q=80',
    type: 'chicken',
    isVeg: false,
    options: ['Regular Box', 'Large Box (+₹90)', 'Cheesy Popcorn Dip (+₹30)'],
  },
  {
    id: 'ck-6',
    name: 'Family Bucket',
    price: 799,
    originalPrice: 999,
    rating: 5.0,
    reviewsCount: 310,
    badge: 'Ultimate Feast',
    stock: 15,
    description: 'Ultimate family feast: 8 pcs Crispy Chicken, 6 Chicken Wings, 2 signature dips & large seasoned fries.',
    image: 'https://images.unsplash.com/photo-1514944279582-632b7f2e10f8?auto=format&fit=crop&w=900&q=80',
    type: 'chicken',
    isVeg: false,
    options: ['Original Family Bucket', 'Fiery Mixed Bucket', 'Party Combo (+₹150)'],
  },
];

const customerReviews = [
  {
    name: 'Rohan Sharma',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: 'The Cheese Burst Pizza and Crispy Chicken Bucket were out of this world! Piping hot and delivered so fast.',
  },
  {
    name: 'Priya Patel',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    text: 'Loved the Veg Supreme Burger! Soft bun, super crispy patty and melted cheese. Highly recommended!',
  },
  {
    name: 'Vikram Sengupta',
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/men/68.jpg',
    text: 'Hot & Crispy Chicken Wings paired with Spicy Paneer Pizza made our weekend dinner unforgettable!',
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

const GourmetPizzasPage = () => {
  const navigate = useNavigate();
  const { addToCart, isAuthenticated } = useAuth();
  const [selectedRating, setSelectedRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [sortBy, setSortBy] = useState('popularity');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [timeLeft, setTimeLeft] = useState(getMidnightCountdown);

  const [selectedOptions, setSelectedOptions] = useState({});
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

  const handleOptionChange = (productId, option) => {
    setSelectedOptions((prev) => ({ ...prev, [productId]: option }));
  };

  const handleQuantityChange = (productId, delta) => {
    setQuantities((prev) => {
      const current = prev[productId] || 1;
      const updated = Math.max(1, current + delta);
      return { ...prev, [productId]: updated };
    });
  };

  const filterAndSortItems = (items) => {
    return items
      .filter((item) => {
        const matchesPrice = item.price <= maxPrice;
        const matchesRating = selectedRating === 0 || item.rating >= selectedRating;
        return matchesPrice && matchesRating;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return b.reviewsCount - a.reviewsCount;
      });
  };

  const filteredPizzas = filterAndSortItems(gourmetPizzasData);
  const filteredBurgers = filterAndSortItems(premiumBurgersData);
  const filteredChicken = filterAndSortItems(crispyChickenData);

  const renderProductCard = (product, defaultOptionList, optionLabel) => {
    const defaultOpt = defaultOptionList[0];
    const currentOption = selectedOptions[product.id] || defaultOpt;
    const currentQty = quantities[product.id] || 1;
    const isWishlisted = wishlist.includes(product.id);

    return (
      <article
        key={product.id}
        className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-bakery/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
      >
        <div>
          {/* Card HD Image Header */}
          <div className="relative h-60 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

            {/* Badge Overlay */}
            {product.badge && (
              <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                {product.badge}
              </span>
            )}

            {/* Veg / Non-Veg Indicator */}
            <div className="absolute left-3 bottom-3 flex flex-wrap gap-1">
              {product.isVeg ? (
                <span className="rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                  🌱 100% Veg
                </span>
              ) : (
                <span className="rounded-full bg-amber-700/90 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                  🍗 Non-Veg Crisp
                </span>
              )}
              <span className="rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                🔥 Fresh
              </span>
            </div>

            {/* Wishlist & Quick View Buttons */}
            <div className="absolute right-3 bottom-3 flex flex-col gap-2">
              <button
                onClick={() => toggleWishlist(product.id, product.name)}
                className={`rounded-full p-2.5 shadow-lg backdrop-blur-md transition ${
                  isWishlisted ? 'bg-rose-600 text-white' : 'bg-white/90 text-bakery hover:bg-white'
                }`}
                title="Wishlist"
              >
                <FaHeart className="text-xs" />
              </button>
              <button
                onClick={() => setQuickViewProduct(product)}
                className="rounded-full bg-white/90 p-2.5 text-bakery shadow-lg backdrop-blur-md transition hover:bg-white dark:bg-[#2c2018] dark:text-cream"
                title="Quick View"
              >
                <FaEye className="text-xs" />
              </button>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg font-bold text-bakery dark:text-cream group-hover:text-cocoa transition-colors">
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

            {/* Price Section */}
            <div className="flex items-baseline justify-between pt-1">
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-extrabold text-cocoa dark:text-amber-300">
                  ₹{product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-bakery/50 line-through dark:text-slate-400">
                    ₹{product.originalPrice}
                  </span>
                )}
              </div>
              {product.originalPrice && (
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                </span>
              )}
            </div>

            {/* Options Selector */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                {optionLabel}:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(product.options || defaultOptionList).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleOptionChange(product.id, opt)}
                    className={`rounded-full px-3 py-1 text-[10px] font-bold transition ${
                      currentOption === opt
                        ? 'bg-orange-600 text-white shadow-sm'
                        : 'bg-cream/60 text-bakery/80 hover:bg-bakery/10 dark:bg-[#2b2018] dark:text-cream/80'
                    }`}
                  >
                    {opt.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                Qty:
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

        {/* Action Buttons */}
        <div className="p-5 pt-0 grid grid-cols-2 gap-2 mt-3">
          <button
            onClick={() => {
              addToCart(
                {
                  _id: product.id || product._id,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  size: currentOption,
                  category: product.type === 'pizza' ? 'Pizzas' : product.type === 'burger' ? 'Burgers' : 'Chicken',
                },
                currentQty
              );
              showToast(`Added ${currentQty} x ${product.name} (${currentOption}) to Cart! 🛒`);
            }}
            className="rounded-full border border-bakery/20 bg-white py-2.5 text-xs font-bold text-bakery transition hover:bg-cream dark:bg-[#251f1a] dark:text-cream dark:hover:bg-cream/20"
          >
            <FaShoppingBag className="inline mr-1 text-[10px]" /> Cart
          </button>
          <button
            onClick={() => {
              const currentOption = selectedOptions[product.id] || product.options?.[0] || 'Standard';
              const currentQty = quantities[product.id] || 1;
              addToCart(
                {
                  _id: product.id || product._id,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  size: currentOption,
                  category: product.type === 'pizza' ? 'Pizzas' : product.type === 'burger' ? 'Burgers' : 'Chicken',
                },
                currentQty
              );
              executeBuyNow(product, navigate, isAuthenticated, {
                size: currentOption,
                quantity: currentQty,
                price: product.price,
                category: product.type === 'pizza' ? 'Pizzas' : product.type === 'burger' ? 'Burgers' : 'Chicken',
              });
            }}
            className="rounded-full bg-orange-600 py-2.5 text-xs font-bold text-white text-center transition hover:bg-orange-500 shadow-md"
          >
            <FaBolt className="inline mr-1 text-[10px]" /> Buy Now
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-14 py-2">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-bakery px-6 py-3.5 text-sm font-bold text-cream shadow-2xl backdrop-blur-md animate-bounce dark:bg-amber-600">
          <FaCheck className="text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 🍕🍔🍗 Combined Hero Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-black text-white shadow-2xl min-h-[440px] flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80"
          alt="Gourmet Pizzas Burgers Chicken Hero"
          className="absolute inset-0 h-full w-full object-cover opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40" />

        <div className="relative z-10 p-8 sm:p-12 max-w-4xl text-center space-y-6">
          <div className="flex flex-wrap justify-center items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/25 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-orange-200 backdrop-blur-md">
              <FaPizzaSlice className="text-orange-400" /> Pizzas
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/25 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-200 backdrop-blur-md">
              <FaHamburger className="text-amber-400" /> Burgers
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-red-500/25 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-red-200 backdrop-blur-md">
              <FaDrumstickBite className="text-red-400" /> Crispy Chicken
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-white font-serif">
            🍕 Pizzas, 🍔 Burgers & 🍗 Crispy Chicken
          </h1>

          <p className="text-base sm:text-lg leading-8 text-cream/90 font-light max-w-2xl mx-auto">
            Stone-baked artisan pizzas, mouth-watering gourmet burgers, and golden crispy chicken prepared fresh with signature herbs & spices.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#pizzas-section"
              className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-xs font-bold text-white shadow-xl transition-all duration-300 hover:bg-orange-500 hover:scale-105"
            >
              <FaPizzaSlice /> Pizzas
            </a>
            <a
              href="#burgers-section"
              className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-6 py-3 text-xs font-bold text-white shadow-xl transition-all duration-300 hover:bg-amber-500 hover:scale-105"
            >
              <FaHamburger /> Burgers
            </a>
            <a
              href="#chicken-section"
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-xs font-bold text-white shadow-xl transition-all duration-300 hover:bg-red-500 hover:scale-105"
            >
              <FaDrumstickBite /> Fried Chicken
            </a>
          </div>
        </div>
      </div>

      {/* 🔥 Special Offer Banner: Weekend Mega Feast Sale */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#3d1208] via-[#5c1b0c] to-[#1e0602] p-6 text-white shadow-[0_24px_80px_rgba(92,27,12,0.35)] sm:p-8 lg:p-10">
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-lg animate-pulse">
                <FaFire className="text-amber-300" /> 🔥 Mega Food Feast Sale
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-amber-100">
                Flat 40% OFF on Pizzas, Burgers & Chicken
              </h3>
              <p className="text-sm text-cream/90 font-light">
                Use promo coupon <span className="font-mono font-bold text-amber-300">FOODIE40</span> at checkout today!
              </p>
            </div>

            {/* Countdown Box */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/70 w-full sm:w-auto">
                Offer ends in:
              </span>
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-center rounded-2xl border border-white/15 bg-black/40 px-4 py-2 backdrop-blur-md">
                  <span className="text-2xl font-bold font-mono text-orange-300">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-cream/60">Hours</span>
                </div>
                <span className="text-xl font-bold text-orange-300/80 animate-pulse">:</span>
                <div className="flex flex-col items-center rounded-2xl border border-white/15 bg-black/40 px-4 py-2 backdrop-blur-md">
                  <span className="text-2xl font-bold font-mono text-orange-300">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-cream/60">Mins</span>
                </div>
                <span className="text-xl font-bold text-orange-300/80 animate-pulse">:</span>
                <div className="flex flex-col items-center rounded-2xl border border-white/15 bg-black/40 px-4 py-2 backdrop-blur-md">
                  <span className="text-2xl font-bold font-mono text-orange-300">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-cream/60">Secs</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => showToast('Applied coupon FOODIE40! Enjoy 40% OFF 🍔🍕🍗')}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3 text-xs font-bold text-black shadow-xl transition-all duration-300 hover:bg-white hover:scale-105"
            >
              Order Now & Claim 40% OFF
            </button>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl min-h-[260px]">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80"
              alt="Mega Sale Food Banner"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </div>
        </div>
      </div>

      {/* Unified Filter & Quick Category Bar */}
      <div className="rounded-[2rem] border border-bakery/10 bg-white p-6 shadow-soft dark:bg-[#1d1915] dark:border-white/10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Delights 🍽️' },
              { id: 'pizza', label: 'Pizzas 🍕' },
              { id: 'burger', label: 'Burgers 🍔' },
              { id: 'chicken', label: 'Fried Chicken 🍗' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-orange-600 text-white shadow-md scale-105'
                    : 'bg-cream/60 text-bakery/80 hover:bg-bakery/10 dark:bg-[#2b2018] dark:text-cream/80'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Controls: Price Slider & Sort */}
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
              <FaFilter className="text-cocoa" /> Max Price:
              <input
                type="range"
                min="150"
                max="1000"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="accent-cocoa cursor-pointer w-28"
              />
              <span className="font-mono text-cocoa dark:text-amber-300">≤ ₹{maxPrice}</span>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-full border border-bakery/15 bg-cream/70 px-4 py-2 text-xs font-bold text-bakery outline-none dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
              >
                <option value="popularity">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 🍕 SECTION 1: GOURMET PIZZAS */}
      {/* ------------------------------------------------------------- */}
      {(selectedCategory === 'all' || selectedCategory === 'pizza') && (
        <section id="pizzas-section" className="space-y-6 scroll-mt-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-bakery/10 pb-4 dark:border-white/10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-700 dark:bg-orange-950/60 dark:text-orange-300">
                <FaPizzaSlice /> Handcrafted Pizzas
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-bakery dark:text-cream font-serif flex items-center gap-3">
                🍕 Gourmet Pizzas
              </h2>
              <p className="text-xs text-bakery/75 dark:text-slate-300">
                Stone-baked artisan pizzas topped with fresh buffalo mozzarella & organic basil leaves.
              </p>
            </div>
            <span className="text-xs font-bold text-cocoa dark:text-amber-300">
              Showing {filteredPizzas.length} Pizzas
            </span>
          </div>

          {filteredPizzas.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-bakery/20 bg-white p-8 text-center dark:bg-[#1d1915]">
              <p className="text-sm font-bold text-bakery dark:text-cream">No pizzas match your price/rating filter!</p>
              <button
                onClick={() => setMaxPrice(1000)}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-orange-600 px-5 py-2 text-xs font-bold text-white"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {filteredPizzas.map((item) =>
                renderProductCard(item, ['Small (8")', 'Medium (10")', 'Large (12")'], 'Select Size')
              )}
            </div>
          )}
        </section>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 🍔 SECTION 2: PREMIUM BURGERS */}
      {/* ------------------------------------------------------------- */}
      {(selectedCategory === 'all' || selectedCategory === 'burger') && (
        <section id="burgers-section" className="space-y-6 pt-4 scroll-mt-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-bakery/10 pb-4 dark:border-white/10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                <FaHamburger /> Artisan Burgers
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-bakery dark:text-cream font-serif flex items-center gap-3">
                🍔 Premium Burgers
              </h2>
              <p className="text-xs text-bakery/75 dark:text-slate-300">
                Juicy burgers made with fresh ingredients and delicious flavors.
              </p>
            </div>
            <span className="text-xs font-bold text-cocoa dark:text-amber-300">
              Showing {filteredBurgers.length} Burgers
            </span>
          </div>

          {filteredBurgers.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-bakery/20 bg-white p-8 text-center dark:bg-[#1d1915]">
              <p className="text-sm font-bold text-bakery dark:text-cream">No burgers match your price/rating filter!</p>
              <button
                onClick={() => setMaxPrice(1000)}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber-600 px-5 py-2 text-xs font-bold text-white"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBurgers.map((item) =>
                renderProductCard(item, ['Single Patty', 'Double Patty', 'Meal Combo'], 'Select Combo')
              )}
            </div>
          )}
        </section>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 🍗 SECTION 3: CRISPY FRIED CHICKEN */}
      {/* ------------------------------------------------------------- */}
      {(selectedCategory === 'all' || selectedCategory === 'chicken') && (
        <section id="chicken-section" className="space-y-6 pt-4 scroll-mt-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-bakery/10 pb-4 dark:border-white/10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-red-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-700 dark:bg-red-950/60 dark:text-red-300">
                <FaDrumstickBite /> Golden Crunch
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-bakery dark:text-cream font-serif flex items-center gap-3">
                🍗 Crispy Fried Chicken
              </h2>
              <p className="text-xs text-bakery/75 dark:text-slate-300">
                Golden crispy fried chicken prepared fresh with signature spices.
              </p>
            </div>
            <span className="text-xs font-bold text-cocoa dark:text-amber-300">
              Showing {filteredChicken.length} Chicken Items
            </span>
          </div>

          {filteredChicken.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-bakery/20 bg-white p-8 text-center dark:bg-[#1d1915]">
              <p className="text-sm font-bold text-bakery dark:text-cream">No fried chicken items match your filter!</p>
              <button
                onClick={() => setMaxPrice(1000)}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2 text-xs font-bold text-white"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {filteredChicken.map((item) =>
                renderProductCard(item, ['Regular Pack', 'Extra Crispy', 'Dipping Sauce'], 'Select Style')
              )}
            </div>
          )}
        </section>
      )}

      {/* Customer Reviews Section */}
      <div className="space-y-6 rounded-[2.5rem] bg-cream/60 p-6 shadow-soft dark:bg-[#2b1f1a]/80 sm:p-10">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-cocoa dark:text-amber-300">
            Real Feedback
          </span>
          <h3 className="text-3xl font-bold text-bakery dark:text-cream">Customer Reviews</h3>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {customerReviews.map((rev) => (
            <div
              key={rev.name}
              className="rounded-2xl border border-bakery/10 bg-white p-6 shadow-sm dark:bg-[#1d1915] dark:border-white/10 space-y-3"
            >
              <div className="flex items-center gap-3">
                <img src={rev.image} alt={rev.name} className="h-12 w-12 rounded-full object-cover shadow-sm" />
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

      {/* Store Location & Information Footer */}
      <div className="rounded-[2.5rem] bg-[#1d1511] p-8 text-cream shadow-2xl space-y-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <FaUtensils className="text-orange-400" /> Akash Sweets & Fast Food
            </h4>
            <p className="text-xs text-cream/70 leading-5">
              Handcrafted stone-baked pizzas, gourmet burgers, and golden crispy fried chicken delivered hot from our kitchen.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Store Location</h4>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaMapMarkerAlt className="text-orange-400" /> 124 Bakery Street, Food Square, City Center
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaPhoneAlt className="text-orange-400" /> +91 98765 43210
            </p>
            <p className="text-xs text-cream/70 flex items-center gap-2">
              <FaEnvelope className="text-orange-400" /> order@akashsweets.com
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Opening Hours</h4>
            <p className="text-xs text-cream/70">Mon - Sun: 9:00 AM – 11:00 PM</p>
            <p className="text-xs text-emerald-400 font-semibold">Delivery Live 24/7</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter</h4>
            <p className="text-xs text-cream/70">Subscribe for secret discount codes & food weekend sales.</p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="w-full rounded-full bg-white/10 px-4 py-2 text-xs text-cream outline-none border border-white/20"
              />
              <button
                onClick={() => showToast('Subscribed to Foodie Newsletter! 🎉')}
                className="rounded-full bg-orange-600 p-2.5 text-white hover:bg-orange-500"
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
          <div className="relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-2xl dark:bg-[#1f1a16] border border-bakery/10 dark:border-white/10 md:p-8">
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
                {quickViewProduct.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-[10px] font-extrabold text-white">
                    {quickViewProduct.badge}
                  </span>
                )}
              </div>

              <div className="space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-bakery dark:text-cream">
                    {quickViewProduct.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-amber-500 font-bold">
                    <FaStar />
                    <span>{quickViewProduct.rating} ({quickViewProduct.reviewsCount} reviews)</span>
                  </div>
                  <p className="text-xs leading-6 text-bakery/75 dark:text-slate-300">
                    {quickViewProduct.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-cocoa dark:text-amber-300">
                      ₹{quickViewProduct.price}
                    </span>
                    {quickViewProduct.originalPrice && (
                      <span className="text-sm text-bakery/50 line-through dark:text-slate-400">
                        ₹{quickViewProduct.originalPrice}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      const currentOpt = selectedOptions[quickViewProduct.id] || quickViewProduct.sizes?.[0] || quickViewProduct.options?.[0] || 'Standard';
                      const currentQty = quantities[quickViewProduct.id] || 1;
                      addToCart(
                        {
                          _id: quickViewProduct.id || quickViewProduct._id,
                          name: quickViewProduct.name,
                          price: quickViewProduct.price,
                          image: quickViewProduct.image,
                          size: currentOpt,
                          category: quickViewProduct.type === 'pizza' ? 'Pizzas' : quickViewProduct.type === 'burger' ? 'Burgers' : 'Chicken',
                        },
                        currentQty
                      );
                      showToast(`Added ${quickViewProduct.name} to Cart! 🛒`);
                      setQuickViewProduct(null);
                    }}
                    className="w-full rounded-full bg-orange-600 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-orange-500 shadow-lg"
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

export default GourmetPizzasPage;

