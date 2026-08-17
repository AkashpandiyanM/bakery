import { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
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
  FaSync,
} from 'react-icons/fa';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

export const initialCakeProducts = [
  {
    _id: 'cake-1',
    name: 'Chocolate Truffle Cake',
    price: 799,
    originalPrice: 999,
    discount: 20,
    rating: 4.9,
    reviewsCount: 142,
    badge: 'Best Seller',
    weights: ['500g', '1kg', '2kg'],
    category: 'Chocolate Cakes',
    stock: 12,
    description: 'Layered with rich dark chocolate ganache, silky sponge, and handcrafted chocolate curls on top.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  },
  {
    _id: 'cake-2',
    name: 'Black Forest Cake',
    price: 899,
    originalPrice: 1099,
    discount: 18,
    rating: 4.8,
    reviewsCount: 98,
    badge: 'Popular',
    weights: ['500g', '1kg', '2kg'],
    category: 'Chocolate Cakes',
    stock: 8,
    description: 'Classic German Black Forest with whipped cream layers, maraschino cherries, and shaved dark chocolate.',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80',
  },
  {
    _id: 'cake-3',
    name: 'Red Velvet Royale Cake',
    price: 999,
    originalPrice: 1199,
    discount: 16,
    rating: 5.0,
    reviewsCount: 210,
    badge: 'Best Seller',
    weights: ['500g', '1kg', '2kg'],
    category: 'Red Velvet Cakes',
    stock: 15,
    description: 'Crimson cocoa velvet sponge frosted with signature cream cheese frosting and topped with edible silver pearls.',
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=900&q=80',
  },
  {
    _id: 'cake-4',
    name: 'Fresh Strawberry Delight',
    price: 849,
    originalPrice: 999,
    discount: 15,
    rating: 4.7,
    reviewsCount: 84,
    badge: 'Fresh Daily',
    weights: ['500g', '1kg', '2kg'],
    category: 'Fruit Cakes',
    stock: 10,
    description: 'Fresh Mahabaleshwar strawberry puree sponge garnished with farm-picked whole strawberries and white choc chips.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
  },
  {
    _id: 'cake-5',
    name: 'Salted Caramel Crunch Cake',
    price: 899,
    originalPrice: 1099,
    discount: 18,
    rating: 4.9,
    reviewsCount: 112,
    badge: 'Popular',
    weights: ['500g', '1kg', '2kg'],
    category: 'Caramel Cakes',
    stock: 9,
    description: 'Decadent salted caramel sponge filled with caramel drip, roasted pecans, and vanilla cream.',
    image: 'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=900&q=80',
  },
  {
    _id: 'cake-6',
    name: 'Butterscotch Cake',
    price: 799,
    originalPrice: 899,
    discount: 11,
    rating: 4.8,
    reviewsCount: 77,
    badge: null,
    weights: ['500g', '1kg', '2kg'],
    category: 'Caramel Cakes',
    stock: 14,
    description: 'Golden caramel sponge coated with crunchy butterscotch praline and smooth brown butter cream.',
    image: 'https://images.unsplash.com/photo-1563805042-7684f440af48?auto=format&fit=crop&w=900&q=80',
  },
  {
    _id: 'cake-7',
    name: 'Vanilla Cake',
    price: 649,
    originalPrice: 749,
    discount: 13,
    rating: 4.6,
    reviewsCount: 65,
    badge: null,
    weights: ['500g', '1kg', '2kg'],
    category: 'Classic Cakes',
    stock: 20,
    description: 'Classic Madagascar bourbon vanilla sponge decorated with smooth white buttercream swirls.',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80',
  },
  {
    _id: 'cake-8',
    name: 'Rainbow Cake',
    price: 1199,
    originalPrice: 1499,
    discount: 20,
    rating: 5.0,
    reviewsCount: 160,
    badge: 'New Arrival',
    weights: ['1kg', '2kg'],
    category: 'Designer Cakes',
    stock: 6,
    description: 'Six vibrant pastel cake layers layered with Madagascar vanilla bean buttercream and sprinkles.',
    image: 'https://images.unsplash.com/photo-1557925923-cd4648e211a0?auto=format&fit=crop&w=900&q=80',
  },
];

const Products = () => {
  const { addToCart } = useAuth();
  const navigate = useNavigate();
  const [productsList, setProductsList] = useState(initialCakeProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRating, setSelectedRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1500);
  const [sortBy, setSortBy] = useState('popularity');
  const [visibleCount, setVisibleCount] = useState(8);

  // Per-product state for weight & quantity selection
  const [selectedWeights, setSelectedWeights] = useState({});
  const [quantities, setQuantities] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    api
      .get('/products')
      .then((res) => {
        if (res.data && res.data.length > 0) {
          const formattedBackend = res.data.map((p, idx) => ({
            _id: p._id || `backend-${idx}`,
            name: p.name || 'Specialty Bakery Cake',
            price: p.price || 599,
            originalPrice: Math.round((p.price || 599) * 1.2),
            discount: 15,
            rating: p.rating || 4.8,
            reviewsCount: 45,
            badge: p.stock < 5 ? 'Low Stock' : 'Fresh',
            weights: ['500g', '1kg', '2kg'],
            category: p.category || 'Special Cakes',
            stock: p.stock || 10,
            description: p.description || 'Delicious freshly baked artisan cake.',
            image: p.images?.[0]?.url || initialCakeProducts[idx % 8].image,
          }));
          setProductsList([...initialCakeProducts, ...formattedBackend]);
        }
      })
      .catch((err) => console.log('Using initial products dataset:', err));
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

  const handleSelectWeight = (productId, weight) => {
    setSelectedWeights((prev) => ({ ...prev, [productId]: weight }));
  };

  const handleQuantityChange = (productId, delta) => {
    setQuantities((prev) => {
      const current = prev[productId] || 1;
      const updated = Math.max(1, current + delta);
      return { ...prev, [productId]: updated };
    });
  };

  // Filter & Sort Logic
  const categoriesList = ['All', 'Chocolate Cakes', 'Red Velvet Cakes', 'Fruit Cakes', 'Caramel Cakes', 'Classic Cakes', 'Designer Cakes'];

  const filteredProducts = productsList
    .filter((p) => {
      const nameStr = p?.name ? String(p.name).toLowerCase() : '';
      const descStr = p?.description ? String(p.description).toLowerCase() : '';
      const searchStr = searchQuery ? searchQuery.toLowerCase() : '';

      const matchesSearch = nameStr.includes(searchStr) || descStr.includes(searchStr);
      const matchesCategory = selectedCategory === 'All' || p?.category === selectedCategory;
      const matchesPrice = (p?.price ?? 0) <= maxPrice;
      const matchesRating = selectedRating === 0 || (p?.rating ?? 0) >= selectedRating;
      return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.reviewsCount - a.reviewsCount;
    });

  return (
    <section className="space-y-10 py-2">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-bakery px-6 py-3.5 text-sm font-bold text-cream shadow-2xl backdrop-blur-md animate-bounce dark:bg-amber-600">
          <FaCheck className="text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#2c170e] via-[#3d1f13] to-[#1a0c07] p-8 text-white shadow-[0_20px_50px_rgba(91,43,24,0.22)] sm:p-10">
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-cream backdrop-blur-md">
            🎂 Artisan Cake Collection
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-cream">
            Our Premium Cakes
          </h1>
          <p className="text-sm leading-6 text-cream/85 font-light">
            Handcrafted with organic flour, French butter, and premium chocolates. Freshly baked every morning for your sweet celebrations.
          </p>
        </div>
        <div className="absolute right-[-40px] top-[-40px] h-72 w-72 rounded-full bg-blush/10 blur-3xl pointer-events-none" />
      </div>

      {/* Filter Controls Bar */}
      <div className="rounded-[2rem] border border-bakery/10 bg-white p-6 shadow-soft dark:bg-[#1d1915] dark:border-white/10 space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Sorting & Price Range */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
              <FaFilter className="text-cocoa" /> Filter Price:
              <input
                type="range"
                min="500"
                max="1500"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="accent-cocoa cursor-pointer w-28"
              />
              <span className="font-mono text-cocoa dark:text-amber-300">≤ ₹{maxPrice}</span>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
              <span>Sort By:</span>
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

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categoriesList.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-5 py-2 text-xs font-bold transition-all duration-300 whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-bakery text-cream shadow-md dark:bg-amber-600'
                  : 'bg-cream/60 text-bakery/80 hover:bg-bakery/10 dark:bg-[#2b2018] dark:text-cream/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid: Desktop 4 / Tablet 2 / Mobile 1 */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-bakery/20 bg-white p-12 text-center dark:bg-[#1d1915]">
          <p className="text-lg font-bold text-bakery dark:text-cream">No cakes matched your search!</p>
          <p className="mt-2 text-xs text-bakery/70 dark:text-slate-400">Try adjusting your category or price filters.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setMaxPrice(1500);
            }}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-bakery px-6 py-2.5 text-xs font-bold text-cream"
          >
            <FaSync /> Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.slice(0, visibleCount).map((product) => {
            const currentWeight = selectedWeights[product._id] || product.weights[0];
            const currentQty = quantities[product._id] || 1;
            const isWishlisted = wishlist.includes(product._id);

            return (
              <article
                key={product._id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-bakery/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
              >
                <div>
                  {/* Image & Overlay Actions */}
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                    {/* Top Corner Badges */}
                    {product.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-bakery/90 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-cream shadow-md backdrop-blur-md dark:bg-amber-600">
                        {product.badge}
                      </span>
                    )}

                    {product.discount > 0 && (
                      <span className="absolute right-3 top-3 rounded-full bg-rose-600 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                        -{product.discount}% OFF
                      </span>
                    )}

                    {/* Action Quick Icon Buttons */}
                    <div className="absolute right-3 bottom-3 flex flex-col gap-2 transition-all duration-300 opacity-90 group-hover:opacity-100">
                      <button
                        onClick={() => toggleWishlist(product._id, product.name)}
                        className={`rounded-full p-2.5 shadow-lg backdrop-blur-md transition ${
                          isWishlisted ? 'bg-rose-600 text-white' : 'bg-white/90 text-bakery hover:bg-white'
                        }`}
                        title="Add to Wishlist"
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

                  {/* Card Content */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-bakery dark:text-cream group-hover:text-cocoa transition-colors">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                        <FaStar />
                        <span>{product.rating}</span>
                      </div>
                    </div>

                    <p className="text-xs leading-5 text-bakery/75 dark:text-slate-300 line-clamp-2">
                      {product.description}
                    </p>

                    {/* Price & Stock */}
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
                      <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        {product.stock > 0 ? `In Stock (${product.stock})` : 'Sold Out'}
                      </span>
                    </div>

                    {/* Weight Selection Pills */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Select Weight:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {product.weights.map((w) => (
                          <button
                            key={w}
                            onClick={() => handleWeightChange(product._id, w)}
                            className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                              currentWeight === w
                                ? 'bg-bakery text-cream dark:bg-amber-600'
                                : 'bg-cream/60 text-bakery/80 hover:bg-bakery/10 dark:bg-[#2b2018] dark:text-cream/80'
                            }`}
                          >
                            {w}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Quantity:
                      </span>
                      <div className="flex items-center rounded-full border border-bakery/15 bg-cream/50 p-1 dark:bg-[#2b2018]">
                        <button
                          onClick={() => handleQuantityChange(product._id, -1)}
                          className="rounded-full p-1.5 text-bakery hover:bg-white dark:text-cream"
                        >
                          <FaMinus className="text-[9px]" />
                        </button>
                        <span className="px-3 text-xs font-bold text-bakery dark:text-cream">
                          {currentQty}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(product._id, 1)}
                          className="rounded-full p-1.5 text-bakery hover:bg-white dark:text-cream"
                        >
                          <FaPlus className="text-[9px]" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="p-5 pt-0 grid grid-cols-2 gap-2 mt-3">
                  <button
                    onClick={() => {
                      addToCart({ ...product, quantity: currentQty });
                      showToast(`Added ${currentQty} x ${product.name} to Cart! 🛒`);
                    }}
                    className="rounded-full border border-bakery/20 bg-white py-2.5 text-xs font-bold text-bakery transition hover:bg-cream dark:bg-[#251f1a] dark:text-cream dark:hover:bg-cream/20"
                  >
                    <FaShoppingBag className="inline mr-1 text-[10px]" /> Cart
                  </button>
                  <button
                    onClick={() => {
                      addToCart({ ...product, quantity: currentQty });
                      if (!isAuthenticated) {
                        navigate('/auth/login', { state: { from: { pathname: '/place-order' } } });
                      } else {
                        navigate('/place-order');
                      }
                    }}
                    className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 py-2.5 text-xs font-extrabold text-white text-center transition hover:scale-[1.03] shadow-md"
                  >
                    <FaBolt className="inline mr-1 text-[10px]" /> Buy Now
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination / Load More */}
      {visibleCount < filteredProducts.length && (
        <div className="text-center pt-6">
          <button
            onClick={() => setVisibleCount((prev) => prev + 4)}
            className="inline-flex items-center gap-2 rounded-full bg-bakery px-8 py-3.5 text-sm font-bold text-cream shadow-xl transition-all duration-300 hover:bg-cocoa hover:scale-105 dark:bg-amber-600 dark:hover:bg-amber-500"
          >
            Load More Products
          </button>
        </div>
      )}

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
                  <span className="absolute left-3 top-3 rounded-full bg-bakery px-3 py-1 text-xs font-bold text-cream">
                    {quickViewProduct.badge}
                  </span>
                )}
              </div>

              <div className="space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-cocoa uppercase tracking-wider dark:text-amber-300">
                    {quickViewProduct.category}
                  </span>
                  <h3 className="text-2xl font-bold text-bakery dark:text-cream">
                    {quickViewProduct.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-amber-500 font-bold">
                    <FaStar />
                    <span>{quickViewProduct.rating} ({quickViewProduct.reviewsCount} customer reviews)</span>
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
                    <span className="text-sm text-bakery/50 line-through">
                      ₹{quickViewProduct.originalPrice}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        addToCart(quickViewProduct);
                        showToast(`Added ${quickViewProduct.name} to Cart! 🛒`);
                        setQuickViewProduct(null);
                      }}
                      className="flex-1 rounded-full bg-bakery py-3 text-xs font-bold uppercase tracking-wider text-cream transition hover:bg-cocoa shadow-lg dark:bg-amber-600"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Products;
