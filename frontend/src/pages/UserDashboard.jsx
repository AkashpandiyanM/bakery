import { useEffect, useState } from 'react';

const UserDashboard = () => {
  const [profile, setProfile] = useState({ name: 'Avery', loyaltyPoints: 120, orders: 5, wishlist: 3 });

  useEffect(() => {
    // fetch user dashboard data from API when ready
  }, []);

  return (
    <section className="space-y-10 rounded-[2rem] bg-white p-8 shadow-soft dark:bg-[#1f1a16]">
      <div>
        <h1 className="text-4xl font-semibold text-bakery dark:text-cream">Your Dashboard</h1>
        <p className="mt-3 text-sm text-bakery/70 dark:text-slate-300">Track your orders, wishlist and reward points.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {[
          { label: 'Orders', value: profile.orders },
          { label: 'Wishlist', value: profile.wishlist },
          { label: 'Loyalty Points', value: profile.loyaltyPoints },
        ].map((item) => (
          <div key={item.label} className="rounded-[1.8rem] bg-cream p-6 shadow-soft dark:bg-[#2b2018]">
            <p className="text-sm text-bakery/70 dark:text-slate-300">{item.label}</p>
            <p className="mt-3 text-3xl font-semibold text-bakery dark:text-cream">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-[1.8rem] bg-white p-8 shadow-soft dark:bg-[#1d1915]">
        <h2 className="text-xl font-semibold text-bakery dark:text-cream">Recent Activity</h2>
        <ul className="mt-6 space-y-4 text-sm text-bakery/75 dark:text-slate-300">
          <li>• Order #1254 in progress for delivery.</li>
          <li>• Saved 3 cakes to wishlist.</li>
          <li>• Redeemed 20 loyalty points for discounts.</li>
        </ul>
      </div>
    </section>
  );
};

export default UserDashboard;
