import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus, FaShoppingBag, FaArrowRight } from 'react-icons/fa';
import { GiCupcake } from 'react-icons/gi';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cart, cartTotal, cartCount, removeFromCart, updateCartQty, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const shipping = cartTotal >= 500 ? 0 : 50;
  const grandTotal = cartTotal + shipping;

  if (cart.length === 0) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center py-12 px-4">
        <div className="rounded-3xl border border-amber-200 bg-white/90 dark:bg-[#1a0f08] dark:border-amber-900/40 p-8 md:p-12 shadow-xl backdrop-blur-md max-w-md w-full flex flex-col items-center">
          <div className="rounded-full bg-amber-500/15 p-5 text-amber-600 dark:text-amber-400 mb-2">
            <GiCupcake className="text-6xl text-amber-600 dark:text-amber-400" />
          </div>
          <h2 className="text-3xl font-black text-black dark:text-white mt-2">
            Your cart is empty!
          </h2>
          <p className="mt-2 text-sm font-bold text-gray-800 dark:text-amber-200/90">
            Add some delicious items from our store
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-lg transition-all hover:scale-105 hover:shadow-amber-500/30"
          >
            <FaShoppingBag /> Browse Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl space-y-8 py-4">
      {/* Dark Hero Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#120804] via-[#241207] to-[#120804] p-6 md:p-8 text-white shadow-2xl border border-amber-900/40">
        <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-[#FFD700]/20 px-3.5 py-1 text-xs font-black uppercase tracking-widest text-[#FFD700] border border-[#FFD700]/30 mb-3 shadow">
              Bakery Cart
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              🛒 Your Cart <span className="text-amber-400 font-bold">({cartCount} {cartCount === 1 ? 'item' : 'items'})</span>
            </h1>
            <p className="mt-2 text-sm text-amber-200/80 font-medium">
              {shipping === 0 ? '🎉 You qualify for FREE express shipping!' : `🚚 Add ₹${500 - cartTotal} more for FREE shipping!`}
            </p>
          </div>

          <div className="rounded-2xl border border-amber-500/30 bg-black/60 p-4 backdrop-blur-md shrink-0">
            <p className="text-xs uppercase font-bold text-amber-400/90 tracking-wider">Subtotal</p>
            <p className="text-2xl font-black text-[#FFD700]">₹{cartTotal}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="space-y-4 lg:col-span-2">
          {cart.map((item) => (
            <div
              key={item._id}
              className="flex gap-4 rounded-2xl border border-amber-100 bg-white p-4 shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14]"
            >
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                <img
                  src={item.image || (item.images?.[0]?.url) || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=200&q=80'}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-amber-900 dark:text-amber-100">{item.name}</h3>
                    {item.category && (
                      <p className="text-xs text-amber-600/60 dark:text-amber-400/60">{item.category}</p>
                    )}
                  </div>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="rounded-full p-1.5 text-red-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20"
                  >
                    <FaTrash className="text-xs" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/20">
                    <button
                      onClick={() => updateCartQty(item._id, item.quantity - 1)}
                      className="rounded-full p-1.5 text-amber-700 transition hover:bg-amber-200 dark:text-amber-300 dark:hover:bg-amber-700"
                    >
                      <FaMinus className="text-xs" />
                    </button>
                    <span className="min-w-[1.5rem] text-center text-sm font-bold text-amber-900 dark:text-amber-100">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateCartQty(item._id, item.quantity + 1)}
                      className="rounded-full p-1.5 text-amber-700 transition hover:bg-amber-200 dark:text-amber-300 dark:hover:bg-amber-700"
                    >
                      <FaPlus className="text-xs" />
                    </button>
                  </div>
                  {/* Price */}
                  <p className="text-lg font-extrabold text-amber-700 dark:text-amber-300">
                    ₹{(item.price || item.salePrice || 0) * item.quantity}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded-2xl border border-amber-100 bg-white p-6 shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14]">
          <h2 className="mb-4 text-lg font-extrabold text-amber-900 dark:text-amber-100">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-amber-700/80 dark:text-amber-300/80">
              <span>Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="flex justify-between text-amber-700/80 dark:text-amber-300/80">
              <span>Shipping</span>
              <span className={shipping === 0 ? 'font-bold text-green-600' : ''}>
                {shipping === 0 ? 'FREE' : `₹${shipping}`}
              </span>
            </div>
            <div className="border-t border-amber-100 pt-3 dark:border-amber-800">
              <div className="flex justify-between text-lg font-extrabold text-amber-900 dark:text-amber-100">
                <span>Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              if (!isAuthenticated) {
                navigate('/auth/login', { state: { from: { pathname: '/place-order' } } });
              } else {
                navigate('/place-order');
              }
            }}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-orange-500/30"
          >
            Proceed to Order <FaArrowRight />
          </button>

          <Link
            to="/products"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-amber-200 py-3 text-sm font-semibold text-amber-700 transition hover:bg-amber-50 dark:border-amber-800 dark:text-amber-300 dark:hover:bg-amber-900/20"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Cart;
