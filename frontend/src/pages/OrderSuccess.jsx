import { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { FaCheckCircle, FaHome, FaShoppingBag, FaBoxOpen, FaCalendarAlt, FaClock, FaUser, FaBirthdayCake, FaTag } from 'react-icons/fa';
import { GiCupcake } from 'react-icons/gi';
import api from '../utils/api';

const OrderSuccess = () => {
  const { id } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!order);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!order && id) {
      const fetchOrder = async () => {
        try {
          const res = await api.get(`/orders/${id}`);
          setOrder(res.data);
        } catch (err) {
          setError(err.response?.data?.message || 'Order details could not be loaded.');
        } finally {
          setLoading(false);
        }
      };
      fetchOrder();
    }
  }, [id, order]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 text-center px-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-amber-500 border-t-transparent" />
        <p className="text-sm font-extrabold text-amber-900 dark:text-amber-100">Fetching order confirmation details...</p>
      </div>
    );
  }

  const orderIdDisplay = order?._id ? `#ORD${order._id.toString().slice(-6).toUpperCase()}` : '#ORD1001';
  const mainItem = order?.orderItems?.[0] || {};

  const bdayPerson = order?.birthdayPersonName || mainItem.birthdayPersonName || 'Honored Guest';
  const bdayAge = order?.birthdayAge || mainItem.birthdayAge || 'Special Celebration';
  const bdayDate = order?.birthdayDate || mainItem.birthdayDate || 'Birthday';
  const cakeName = mainItem.name || mainItem.cakeName || 'Custom Bakery Cake';
  const deliveryDate = order?.deliveryDate || mainItem.deliveryDate || 'Scheduled Date';
  const deliveryTime = order?.deliveryTime || mainItem.deliveryTime || 'Standard Hours';
  const paymentStatus = order?.isPaid ? 'PAID (Online)' : `PENDING (${order?.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online'})`;
  const orderStatus = order?.status ? order.status.toUpperCase() : 'PENDING';

  return (
    <div className="mx-auto max-w-3xl py-10 px-4 space-y-8">
      {/* Main Success Banner */}
      <div className="rounded-[2.5rem] border border-emerald-300/40 bg-gradient-to-br from-white via-emerald-50/20 to-white p-8 text-center shadow-2xl dark:bg-[#1a1510] dark:border-emerald-800/40 space-y-6">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 shadow-inner dark:bg-emerald-950/60 ring-8 ring-emerald-50 dark:ring-emerald-900/20">
          <FaCheckCircle className="text-6xl text-emerald-500 animate-pulse" />
        </div>

        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-4 py-1 text-xs font-black uppercase tracking-widest text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            <GiCupcake className="text-base text-emerald-600" /> Order Placed Successfully! 🎉
          </span>
          <h1 className="mt-3 text-3xl font-black text-amber-950 dark:text-cream md:text-4xl font-serif">
            Thank you for ordering from our bakery! ❤️
          </h1>
          <p className="mt-2 text-sm font-medium text-amber-800/80 dark:text-slate-300 max-w-md mx-auto">
            Your personalized birthday treats are registered and being crafted with premium ingredients by our master bakers!
          </p>
        </div>

        {/* Structured Birthday Order Details Box */}
        <div className="rounded-3xl border border-amber-200/60 bg-amber-50/70 p-6 text-left dark:border-amber-900/40 dark:bg-[#251f1a] space-y-5 shadow-sm">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between border-b border-amber-200/60 pb-3 dark:border-amber-900/40">
            <div>
              <p className="text-[10px] uppercase font-black text-amber-700 dark:text-amber-400 tracking-wider">Order Reference ID</p>
              <p className="text-xl font-black text-amber-950 dark:text-amber-100">{orderIdDisplay}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase font-black text-amber-700 dark:text-amber-400 tracking-wider">Order Status</p>
              <span className="inline-block rounded-full bg-amber-400/20 px-3.5 py-1 text-xs font-black text-amber-900 dark:text-amber-200 border border-amber-400/40">
                ● {orderStatus}
              </span>
            </div>
          </div>

          {/* Grid Information */}
          <div className="grid gap-4 sm:grid-cols-2 text-xs">
            <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 dark:bg-[#1d1915]">
              <FaBirthdayCake className="mt-0.5 text-pink-600 text-sm" />
              <div>
                <p className="font-extrabold text-amber-950 dark:text-cream">Cake Name & Design</p>
                <p className="text-amber-800 dark:text-slate-300 font-semibold">{cakeName}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 dark:bg-[#1d1915]">
              <FaUser className="mt-0.5 text-amber-600 text-sm" />
              <div>
                <p className="font-extrabold text-amber-950 dark:text-cream">Birthday Person Name</p>
                <p className="text-amber-800 dark:text-slate-300 font-semibold">{bdayPerson}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 dark:bg-[#1d1915]">
              <FaTag className="mt-0.5 text-purple-600 text-sm" />
              <div>
                <p className="font-extrabold text-amber-950 dark:text-cream">Birthday Age</p>
                <p className="text-amber-800 dark:text-slate-300 font-semibold">{bdayAge}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 dark:bg-[#1d1915]">
              <FaCalendarAlt className="mt-0.5 text-blue-600 text-sm" />
              <div>
                <p className="font-extrabold text-amber-950 dark:text-cream">Birthday Date</p>
                <p className="text-amber-800 dark:text-slate-300 font-semibold">{bdayDate}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 dark:bg-[#1d1915]">
              <FaCalendarAlt className="mt-0.5 text-emerald-600 text-sm" />
              <div>
                <p className="font-extrabold text-amber-950 dark:text-cream">Delivery Date</p>
                <p className="text-amber-800 dark:text-slate-300 font-semibold">{deliveryDate}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 dark:bg-[#1d1915]">
              <FaClock className="mt-0.5 text-orange-600 text-sm" />
              <div>
                <p className="font-extrabold text-amber-950 dark:text-cream">Delivery Time Slot</p>
                <p className="text-amber-800 dark:text-slate-300 font-semibold">{deliveryTime}</p>
              </div>
            </div>
          </div>

          {/* Pricing & Payment Row */}
          <div className="border-t border-amber-200/60 pt-3 dark:border-amber-900/40 space-y-2">
            <div className="flex justify-between text-xs font-bold text-amber-900 dark:text-amber-200">
              <span>Payment Status:</span>
              <span className="uppercase text-amber-700 dark:text-amber-300 font-black">{paymentStatus}</span>
            </div>
            <div className="flex justify-between text-base font-black text-amber-950 dark:text-cream pt-2 border-t border-amber-200/40">
              <span>Final Amount:</span>
              <span className="text-2xl text-pink-600 dark:text-pink-400 font-extrabold">
                ₹{order?.totalPrice || 0}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-full border border-amber-300 bg-white px-6 py-3 text-xs font-extrabold text-amber-900 hover:bg-amber-50 dark:border-amber-700 dark:bg-[#251f1a] dark:text-amber-200 transition shadow-sm"
          >
            <FaHome className="text-sm" /> 🏠 Back to Home
          </Link>
          <Link
            to="/my-orders"
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-600 to-rose-600 px-7 py-3 text-xs font-black uppercase text-white shadow-lg hover:scale-105 transition"
          >
            <FaBoxOpen className="text-sm" /> 📦 View My Orders
          </Link>
          <Link
            to="/products"
            className="flex items-center gap-2 rounded-full bg-amber-600 px-6 py-3 text-xs font-extrabold text-white hover:bg-amber-500 transition shadow-sm"
          >
            <FaShoppingBag className="text-sm" /> 🛍️ Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
