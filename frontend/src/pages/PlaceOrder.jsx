import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  FaEnvelope, FaCheckCircle, FaMapMarkerAlt, FaPhone, FaUser,
  FaCalendarAlt, FaClock, FaCommentDots, FaCreditCard, FaMoneyBillWave,
  FaShoppingBag,
} from 'react-icons/fa';
import { GiCupcake } from 'react-icons/gi';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import PaymentMethodSelector from '../components/PaymentMethodSelector';

const PlaceOrder = () => {
  const { cart, cartTotal, clearCart, user } = useAuth();
  const navigate = useNavigate();

  // Read direct buy item from sessionStorage if available
  const [directBuyItem, setDirectBuyItem] = useState(() => {
    try {
      const stored = sessionStorage.getItem('directBuyItem');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const handleUpdate = () => {
      try {
        const stored = sessionStorage.getItem('directBuyItem');
        setDirectBuyItem(stored ? JSON.parse(stored) : null);
      } catch {
        setDirectBuyItem(null);
      }
    };
    window.addEventListener('directBuyItemUpdated', handleUpdate);
    return () => window.removeEventListener('directBuyItemUpdated', handleUpdate);
  }, []);

  const itemsToBuy = directBuyItem ? [directBuyItem] : cart;

  const calculatedItemsTotal = directBuyItem
    ? directBuyItem.price * directBuyItem.quantity
    : cartTotal;

  const shipping = calculatedItemsTotal >= 500 || calculatedItemsTotal === 0 ? 0 : 50;
  const grandTotal = calculatedItemsTotal + shipping;

  const todayStr = new Date().toISOString().split('T')[0];

  const [address, setAddress] = useState(() => {
    let saved = {};
    try {
      const storedAddr = sessionStorage.getItem('deliveryAddress');
      if (storedAddr) saved = JSON.parse(storedAddr);
    } catch {}

    const directItem = (() => {
      try {
        const stored = sessionStorage.getItem('directBuyItem');
        return stored ? JSON.parse(stored) : null;
      } catch {
        return null;
      }
    })();

    if (directItem?.address) {
      saved = { ...saved, ...directItem.address };
    }

    return {
      name: saved.name || user?.name || '',
      email: saved.email || user?.email || '',
      phone: saved.phone || user?.phone || '',
      street: saved.street || saved.address || '',
      city: saved.city || 'Chennai',
      state: saved.state || 'Tamil Nadu',
      zip: saved.zip || saved.pincode || '',
      deliveryDate: saved.deliveryDate || todayStr,
      deliveryTime: saved.deliveryTime || '4:00 PM - 7:00 PM',
      specialInstructions: saved.specialInstructions || '',
    };
  });

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [transactionRef, setTransactionRef] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  if (itemsToBuy.length === 0 && !success) {
    return (
      <section className="flex min-h-[65vh] flex-col items-center justify-center gap-4 text-center px-4">
        <div className="rounded-full bg-amber-100 p-6 dark:bg-amber-900/30">
          <GiCupcake className="text-6xl text-amber-500" />
        </div>
        <h2 className="text-3xl font-extrabold text-amber-900 dark:text-amber-100">No items selected for order</h2>
        <p className="text-sm text-amber-700/70 dark:text-amber-300/70 max-w-md">
          Browse our delicious bakery categories and click <strong>Buy Now</strong> or add items to your cart!
        </p>
        <Link to="/products" className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-3.5 text-sm font-extrabold text-white shadow-lg hover:scale-105 transition">
          Browse Bakery Menu 🍰
        </Link>
      </section>
    );
  }

  if (success) {
    const orderIdStr = success._id ? success._id.toString().slice(-6).toUpperCase() : 'ORD1001';
    return (
      <section className="mx-auto max-w-3xl py-8 px-4 space-y-6">
        <div className="rounded-[2.5rem] border border-green-200 bg-white p-8 text-center shadow-2xl dark:border-green-900/40 dark:bg-[#1a1510] space-y-6">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
            <FaCheckCircle className="text-5xl text-green-500" />
          </div>

          <div>
            <span className="rounded-full bg-green-100 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-green-700 dark:bg-green-900/40 dark:text-green-300">
              Order Confirmed
            </span>
            <h1 className="mt-3 text-3xl font-black text-amber-950 dark:text-amber-100 md:text-4xl">
              Order Placed Successfully! 🎉
            </h1>
            <p className="mt-2 text-sm text-amber-800/80 dark:text-amber-300/80">
              Thank you for ordering with Akash Sweets! Your treats are being freshly baked.
            </p>
          </div>

          {/* Order Details Summary Box */}
          <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-6 text-left dark:border-amber-900/30 dark:bg-amber-950/20 space-y-4">
            <div className="flex flex-wrap items-center justify-between border-b border-amber-200/60 pb-3 dark:border-amber-900/40">
              <div>
                <p className="text-xs uppercase font-extrabold text-amber-700/70 dark:text-amber-400/70">Order ID</p>
                <p className="text-lg font-black text-amber-950 dark:text-amber-100">#ORD{orderIdStr}</p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase font-extrabold text-amber-700/70 dark:text-amber-400/70">Status</p>
                <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-black text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300">
                  ● {success.status ? success.status.toUpperCase() : 'PENDING'}
                </span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div>
                <p className="font-bold text-amber-900 dark:text-amber-100">Customer Name:</p>
                <p className="text-amber-800 dark:text-amber-300">{address.name}</p>
              </div>
              <div>
                <p className="font-bold text-amber-900 dark:text-amber-100">Phone Number:</p>
                <p className="text-amber-800 dark:text-amber-300">{address.phone}</p>
              </div>
              <div>
                <p className="font-bold text-amber-900 dark:text-amber-100">Delivery Date & Time:</p>
                <p className="text-amber-800 dark:text-amber-300">{address.deliveryDate} ({address.deliveryTime})</p>
              </div>
              <div>
                <p className="font-bold text-amber-900 dark:text-amber-100">Payment Method:</p>
                <p className="text-amber-800 dark:text-amber-300 uppercase font-bold">{paymentMethod}</p>
              </div>
            </div>

            {/* Items */}
            <div className="border-t border-amber-200/60 pt-3 dark:border-amber-900/40 space-y-2">
              <p className="text-xs font-black uppercase text-amber-900 dark:text-amber-100">Ordered Items:</p>
              {success.orderItems?.map((i, idx) => (
                <div key={idx} className="space-y-0.5 border-b border-amber-100/40 pb-1.5 dark:border-amber-900/30">
                  <div className="flex items-center justify-between text-xs font-semibold text-amber-900 dark:text-amber-200">
                    <span>{i.name} (x{i.quantity}) {i.size ? `[${i.size}]` : ''}</span>
                    <span>₹{i.price * i.quantity}</span>
                  </div>
                  {i.customization && (
                    <p className="text-[11px] text-amber-700 dark:text-amber-300 italic">
                      ✨ Personalization: {i.customization}
                    </p>
                  )}
                </div>
              ))}
              <div className="flex justify-between font-black text-sm text-amber-950 dark:text-white pt-2 border-t border-amber-200/40">
                <span>Total Amount Paid:</span>
                <span className="text-amber-600">₹{success.totalPrice}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 rounded-2xl bg-green-50 p-4 text-xs font-bold text-green-800 dark:bg-green-950/40 dark:text-green-300">
            <FaEnvelope className="text-lg text-green-600" />
            Confirmation email sent to {address.email || user?.email}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link to="/my-orders" className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-3 text-xs font-extrabold text-white shadow-md hover:scale-105 transition">
              View My Orders →
            </Link>
            <Link to="/products" className="rounded-full border border-amber-300 bg-white px-6 py-3 text-xs font-extrabold text-amber-900 hover:bg-amber-50 dark:border-amber-700 dark:bg-amber-900/30 dark:text-amber-200 transition">
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!address.name || !address.phone || !address.street || !address.city || !address.zip) {
      setError('Please fill in all required delivery address fields (*)');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const orderItems = itemsToBuy.map((item) => ({
        product: item.product || item._id,
        name: item.name,
        price: item.price || item.salePrice || 0,
        quantity: item.quantity || 1,
        image: item.image || item.images?.[0]?.url || '',
        size: item.size || item.weight || item.cakeSize || '',
        flavor: item.flavor || item.variant || item.cakeFlavor || '',
        category: item.category || '',
        customization: item.customization || '',
        birthdayPersonName: item.birthdayPersonName || '',
        birthdayAge: item.birthdayAge || '',
        birthdayDate: item.birthdayDate || '',
        deliveryDate: item.deliveryDate || address.deliveryDate,
        deliveryTime: item.deliveryTime || address.deliveryTime,
        customCakeMessage: item.customCakeMessage || '',
        cakeFlavor: item.cakeFlavor || item.flavor || '',
        cakeSize: item.cakeSize || item.size || '',
        cakeTheme: item.cakeTheme || '',
        additionalInstructions: item.additionalInstructions || address.specialInstructions || '',
      }));

      const firstItem = itemsToBuy[0] || {};
      const birthdayPersonName = firstItem.birthdayPersonName || '';
      const birthdayAge = firstItem.birthdayAge || '';
      const birthdayDate = firstItem.birthdayDate || '';
      const customCakeMessage = firstItem.customCakeMessage || '';

      const res = await api.post('/orders', {
        orderItems,
        shippingAddress: {
          name: address.name,
          email: address.email,
          phone: address.phone,
          street: address.street,
          city: address.city,
          state: address.state,
          zip: address.zip,
        },
        paymentMethod,
        deliveryDate: address.deliveryDate || firstItem.deliveryDate,
        deliveryTime: address.deliveryTime || firstItem.deliveryTime,
        specialInstructions: address.specialInstructions || firstItem.additionalInstructions || '',
        birthdayPersonName,
        birthdayAge,
        birthdayDate,
        customCakeMessage,
        discountPrice: firstItem.discountPrice || 0,
        customizationCharges: firstItem.customizationCharges || 0,
      });

      // Clear cart or directBuyItem
      if (directBuyItem) {
        sessionStorage.removeItem('directBuyItem');
        setDirectBuyItem(null);
      } else {
        clearCart();
      }

      setSuccess(res.data);
      navigate(`/order-success/${res.data._id}`, { state: { order: res.data } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-5xl space-y-6 py-4">
      <div className="rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 p-6 text-white shadow-xl">
        <h1 className="text-2xl font-black md:text-3xl flex items-center gap-3">
          <FaShoppingBag /> Checkout / Place Order
        </h1>
        <p className="text-xs text-amber-100/90 mt-1">
          Complete your delivery details and choose a payment method to confirm your order.
        </p>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-500/40 bg-red-100 px-5 py-4 text-xs font-black text-red-900 shadow">
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-3">
        {/* Left 2 Cols: Customer & Delivery Details */}
        <div className="space-y-6 lg:col-span-2">
          {/* Customer & Shipping Information */}
          <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14] space-y-4">
            <h2 className="text-base font-black text-amber-950 dark:text-amber-100 flex items-center gap-2 border-b border-amber-100 pb-3 dark:border-amber-900/30">
              <FaMapMarkerAlt className="text-amber-500" /> Customer & Delivery Details
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-amber-900 dark:text-amber-200">
                  Full Name *
                </label>
                <div className="relative">
                  <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-500 text-xs" />
                  <input
                    name="name"
                    required
                    value={address.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-amber-200 bg-amber-50/50 py-2.5 pl-9 pr-4 text-xs font-bold text-amber-950 outline-none focus:border-amber-500 focus:bg-white dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-amber-900 dark:text-amber-200">
                  Email Address *
                </label>
                <div className="relative">
                  <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-500 text-xs" />
                  <input
                    name="email"
                    type="email"
                    required
                    value={address.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-amber-200 bg-amber-50/50 py-2.5 pl-9 pr-4 text-xs font-bold text-amber-950 outline-none focus:border-amber-500 focus:bg-white dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-amber-900 dark:text-amber-200">
                  Phone Number *
                </label>
                <div className="relative">
                  <FaPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-500 text-xs" />
                  <input
                    name="phone"
                    type="tel"
                    required
                    value={address.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-amber-200 bg-amber-50/50 py-2.5 pl-9 pr-4 text-xs font-bold text-amber-950 outline-none focus:border-amber-500 focus:bg-white dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-amber-900 dark:text-amber-200">
                  City *
                </label>
                <input
                  name="city"
                  required
                  value={address.city}
                  onChange={handleChange}
                  placeholder="City name"
                  className="w-full rounded-xl border border-amber-200 bg-amber-50/50 py-2.5 px-4 text-xs font-bold text-amber-950 outline-none focus:border-amber-500 focus:bg-white dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-100"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-extrabold uppercase text-amber-900 dark:text-amber-200">
                  Street Address & Door No. *
                </label>
                <input
                  name="street"
                  required
                  value={address.street}
                  onChange={handleChange}
                  placeholder="House/Door No., Street Name, Area"
                  className="w-full rounded-xl border border-amber-200 bg-amber-50/50 py-2.5 px-4 text-xs font-bold text-amber-950 outline-none focus:border-amber-500 focus:bg-white dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-100"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-amber-900 dark:text-amber-200">
                  State
                </label>
                <input
                  name="state"
                  value={address.state}
                  onChange={handleChange}
                  placeholder="State"
                  className="w-full rounded-xl border border-amber-200 bg-amber-50/50 py-2.5 px-4 text-xs font-bold text-amber-950 outline-none focus:border-amber-500 focus:bg-white dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-100"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-amber-900 dark:text-amber-200">
                  PIN Code *
                </label>
                <input
                  name="zip"
                  required
                  value={address.zip}
                  onChange={handleChange}
                  placeholder="6-digit Pincode"
                  className="w-full rounded-xl border border-amber-200 bg-amber-50/50 py-2.5 px-4 text-xs font-bold text-amber-950 outline-none focus:border-amber-500 focus:bg-white dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-100"
                />
              </div>
            </div>
          </div>

          {/* Delivery Schedule & Special Instructions */}
          <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14] space-y-4">
            <h2 className="text-base font-black text-amber-950 dark:text-amber-100 flex items-center gap-2 border-b border-amber-100 pb-3 dark:border-amber-900/30">
              <FaCalendarAlt className="text-amber-500" /> Delivery Date & Time Slot
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-amber-900 dark:text-amber-200">
                  Preferred Delivery Date *
                </label>
                <input
                  type="date"
                  name="deliveryDate"
                  min={todayStr}
                  required
                  value={address.deliveryDate}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-amber-200 bg-amber-50/50 py-2.5 px-4 text-xs font-bold text-amber-950 outline-none focus:border-amber-500 focus:bg-white dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-100 cursor-pointer"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-amber-900 dark:text-amber-200">
                  Delivery Time Slot *
                </label>
                <select
                  name="deliveryTime"
                  value={address.deliveryTime}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-amber-200 bg-amber-50/50 py-2.5 px-4 text-xs font-bold text-amber-950 outline-none focus:border-amber-500 focus:bg-white dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-100 cursor-pointer"
                >
                  <option value="10:00 AM - 1:00 PM">🌅 Morning (10:00 AM - 1:00 PM)</option>
                  <option value="1:00 PM - 4:00 PM">☀️ Afternoon (1:00 PM - 4:00 PM)</option>
                  <option value="4:00 PM - 7:00 PM">🌆 Evening (4:00 PM - 7:00 PM)</option>
                  <option value="7:00 PM - 10:00 PM">🌙 Night (7:00 PM - 10:00 PM)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-extrabold uppercase text-amber-900 dark:text-amber-200">
                  Special Instructions / Cake Writing Message (Optional)
                </label>
                <textarea
                  name="specialInstructions"
                  rows={2}
                  value={address.specialInstructions}
                  onChange={handleChange}
                  placeholder="Eggless request, cake message, landmark, or delivery notes..."
                  className="w-full rounded-xl border border-amber-200 bg-amber-50/50 py-2.5 px-4 text-xs font-bold text-amber-950 outline-none focus:border-amber-500 focus:bg-white dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-100"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14]">
            <PaymentMethodSelector
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
              amount={grandTotal}
              transactionRef={transactionRef}
              setTransactionRef={setTransactionRef}
              isVerified={isVerified}
              setIsVerified={setIsVerified}
            />
          </div>
        </div>

        {/* Right 1 Col: Order Summary */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-md dark:border-amber-900/30 dark:bg-[#1f1a14] space-y-4">
            <h2 className="text-base font-black text-amber-950 dark:text-amber-100 border-b border-amber-100 pb-3 dark:border-amber-900/30">
              Order Summary ({itemsToBuy.length} item{itemsToBuy.length !== 1 ? 's' : ''})
            </h2>

            {/* Item List */}
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {itemsToBuy.map((item, idx) => (
                <div key={idx} className="flex gap-3 rounded-xl bg-amber-50/60 p-3 dark:bg-amber-900/10 border border-amber-100/60">
                  <img
                    src={item.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80'}
                    alt={item.name}
                    className="h-14 w-14 rounded-lg object-cover shadow-sm"
                  />
                  <div className="flex-1 text-xs">
                    <p className="font-extrabold text-amber-950 dark:text-amber-100 line-clamp-1">{item.name}</p>
                    {item.size && (
                      <p className="text-[11px] text-amber-700 dark:text-amber-300 font-semibold">
                        Size: {item.size}
                      </p>
                    )}
                    {item.flavor && (
                      <p className="text-[11px] text-pink-600 dark:text-pink-400 font-semibold">
                        Flavor: {item.flavor}
                      </p>
                    )}
                    {item.customization && (
                      <p className="text-[11px] font-medium text-amber-900/90 dark:text-amber-200 bg-amber-100/60 dark:bg-amber-900/40 p-1.5 rounded-lg border border-amber-200/60 dark:border-amber-700/50 mt-1 leading-4">
                        ✨ {item.customization}
                      </p>
                    )}
                    <div className="flex justify-between items-center mt-1.5">
                      {/* Interactive Quantity Control for Direct Buy Item */}
                      {directBuyItem ? (
                        <div className="flex items-center gap-2 rounded-lg border border-amber-300 bg-white px-2 py-0.5 dark:bg-[#251f1a]">
                          <button
                            type="button"
                            onClick={() => {
                              const newQty = Math.max(1, (directBuyItem.quantity || 1) - 1);
                              const updated = { ...directBuyItem, quantity: newQty };
                              sessionStorage.setItem('directBuyItem', JSON.stringify(updated));
                              setDirectBuyItem(updated);
                            }}
                            className="font-bold text-amber-900 dark:text-amber-200 px-1 hover:text-amber-600"
                          >
                            -
                          </button>
                          <span className="font-black text-amber-950 dark:text-white text-xs">{directBuyItem.quantity || 1}</span>
                          <button
                            type="button"
                            onClick={() => {
                              const newQty = (directBuyItem.quantity || 1) + 1;
                              const updated = { ...directBuyItem, quantity: newQty };
                              sessionStorage.setItem('directBuyItem', JSON.stringify(updated));
                              setDirectBuyItem(updated);
                            }}
                            className="font-bold text-amber-900 dark:text-amber-200 px-1 hover:text-amber-600"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <span className="text-amber-600/80 font-bold">Qty: {item.quantity}</span>
                      )}
                      <span className="font-extrabold text-amber-950 dark:text-amber-100">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="border-t border-amber-100 pt-3 dark:border-amber-900/40 space-y-2 text-xs">
              <div className="flex justify-between text-amber-800 dark:text-amber-300 font-semibold">
                <span>Items Subtotal:</span>
                <span>₹{calculatedItemsTotal}</span>
              </div>
              <div className="flex justify-between text-amber-800 dark:text-amber-300 font-semibold">
                <span>Delivery Charge:</span>
                <span className={shipping === 0 ? 'font-black text-green-600' : ''}>
                  {shipping === 0 ? 'FREE' : `₹${shipping}`}
                </span>
              </div>
              <div className="flex justify-between text-amber-800 dark:text-amber-300 font-semibold">
                <span>Discount:</span>
                <span className="font-bold text-green-600">₹0 (Standard Rate)</span>
              </div>
              <div className="flex justify-between text-sm font-black text-amber-950 dark:text-white pt-2 border-t border-amber-200">
                <span>Grand Total:</span>
                <span className="text-amber-600 text-lg">₹{grandTotal}</span>
              </div>
            </div>

            <button
              id="place-order-btn"
              type="submit"
              disabled={loading}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 py-3.5 text-sm font-black uppercase tracking-wider text-white shadow-xl transition hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : null}
              {loading ? 'Placing Order...' : '🎂 Place Order Now'}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
};

export default PlaceOrder;
