import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="border-t border-bakery/10 bg-white py-10 dark:bg-[#11100e] dark:border-bakery/20">
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 md:px-8 lg:flex-row lg:items-start lg:justify-between">
      <div className="space-y-4">
        <h3 className="text-2xl font-semibold text-bakery dark:text-cream">Akash Sweets & Bakery</h3>
        <p className="max-w-sm text-sm leading-6 text-bakery/75 dark:text-slate-300">Indulge in timeless bakery craftsmanship with handcrafted cakes, pastries and desserts delivered with joy.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <h4 className="font-semibold text-bakery dark:text-cream">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm text-bakery/75 dark:text-slate-300">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/categories">Categories</Link></li>
            <li><Link to="/offers">Offers</Link></li>
            <li><Link to="/blog">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-bakery dark:text-cream">Support</h4>
          <ul className="mt-3 space-y-2 text-sm text-bakery/75 dark:text-slate-300">
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="mt-10 border-t border-bakery/10 pt-6 text-center text-sm text-bakery/70 dark:text-slate-400">
      © 2026 Akash Sweets & Bakery. Crafted with love for premium dessert experiences.
    </div>

  </footer>
);

export default Footer;
