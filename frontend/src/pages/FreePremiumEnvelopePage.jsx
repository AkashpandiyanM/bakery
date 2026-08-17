import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaCheck,
  FaGift,
  FaEnvelope,
  FaRibbon,
  FaStar,
  FaHeart,
  FaPaperPlane,
  FaArrowRight,
} from 'react-icons/fa';
import { GiSparkles, GiLoveLetter } from 'react-icons/gi';

export const premiumEnvelopesCollection = [
  {
    id: 'env-1',
    name: '❤️ Red Velvet Envelope',
    badge: 'FREE WITH CARD',
    qualityBadge: 'Royal Velvet Finish',
    description: 'Deep crimson velvet tactile paper envelope featuring gold leaf inner lining and luxury satin ribbon bow.',
    image: 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'env-2',
    name: '🌹 Rose Print Envelope',
    badge: 'FREE WITH CARD',
    qualityBadge: 'Botanical Floral Edition',
    description: 'Hand-illustrated vintage red rose rosettes pattern printed on textured ivory cotton cardstock with wax seal.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'env-3',
    name: '✨ Luxury Gold Envelope',
    badge: 'FREE WITH CARD',
    qualityBadge: '24K Metallic Shimmer',
    description: 'Lustrous metallic gold foil envelope crafted with deep V-flap seal and embossed romantic monogram.',
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'env-4',
    name: '💌 Handmade Premium Envelope',
    badge: 'FREE WITH CARD',
    qualityBadge: 'Artisan Handmade',
    description: 'Deckle-edge handmade rag paper envelope embedded with real pressed red rose petals and wax seal stamp.',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'env-5',
    name: '🎁 Gift Box Envelope',
    badge: 'FREE WITH CARD',
    qualityBadge: 'Interactive Fold Box',
    description: '3D expandable dimensional envelope box designed with clear window view and magnetic ribbon latch.',
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'env-6',
    name: '💖 Heart Design Envelope',
    badge: 'FREE WITH CARD',
    qualityBadge: 'Love Cutout Edition',
    description: 'Laser-cut heart silhouette lace flap envelope lined with shimmering rose gold metallic foil inner sleeve.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
  },
];

const productBenefits = [
  {
    icon: '💌',
    title: 'Premium Paper Quality',
    description: 'Heavyweight 300 GSM textured archival paper that feels luxurious in your hands.',
  },
  {
    icon: '🎀',
    title: 'Luxury Ribbon Finish',
    description: 'Includes handcrafted double-sided satin and velvet ribbon tie accents.',
  },
  {
    icon: '❤️',
    title: 'Romantic Design',
    description: 'Specially designed by international calligraphy artists for Valentine’s Day.',
  },
  {
    icon: '✨',
    title: 'Elegant Printing',
    description: 'Hot foil metallic stamping in gold, rose-gold, and ruby red metallic finishes.',
  },
  {
    icon: '🎁',
    title: 'Gift Ready Packaging',
    description: 'Pre-assembled with protective clear sleeve and authentic wax seal stamp.',
  },
];

export default function FreePremiumEnvelopePage() {
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  return (
    <div className="min-h-screen bg-cream/40 text-bakery dark:bg-[#120e0c] dark:text-cream space-y-16 pb-20">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-rose-600 px-6 py-3.5 text-sm font-bold text-white shadow-2xl backdrop-blur-md animate-bounce border border-rose-300/40">
          <FaCheck className="text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* ✉️ HERO SECTION */}
      {/* ------------------------------------------------------------- */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-[#1a0812] text-white shadow-[0_25px_70px_rgba(225,29,72,0.35)] min-h-[520px] flex items-center border border-rose-400/40 p-6 sm:p-12 lg:p-16">
        {/* Full-Width HD Background */}
        <img
          src="https://images.unsplash.com/photo-1549576490-b0b4831ef60a?auto=format&fit=crop&w=2000&q=80"
          alt="Free Premium Envelope Background"
          className="absolute inset-0 h-full w-full object-cover opacity-40 filter brightness-95 contrast-110 scale-105"
        />

        {/* Romantic Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a0812]/95 via-[#3d091e]/85 to-[#12040c]/80 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-300/20 via-pink-600/10 to-transparent pointer-events-none" />

        {/* Ambient Decorative Floating Icons */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <span className="absolute top-10 left-10 text-3xl text-rose-400 animate-pulse">✉️</span>
          <span className="absolute top-1/3 left-1/4 text-2xl text-pink-300 animate-bounce duration-1000">🎀</span>
          <span className="absolute bottom-10 left-16 text-3xl text-amber-300 animate-pulse">✨</span>
          <span className="absolute top-12 right-1/4 text-xl text-rose-300 animate-pulse">💌</span>
          <span className="absolute bottom-16 right-1/3 text-2xl text-pink-400 animate-bounce">❤️</span>
        </div>

        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-500/20 px-5 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-amber-200 backdrop-blur-md shadow-lg">
              <GiLoveLetter className="text-amber-300 text-base" /> ✉️ Complimentary Gift Packaging
            </span>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white font-serif leading-tight drop-shadow-xl">
              ✉️ Free Premium <span className="bg-gradient-to-r from-amber-200 via-pink-300 to-rose-200 bg-clip-text text-transparent">Envelope</span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-pink-100/90 font-light max-w-xl mx-auto lg:mx-0">
              Receive a beautiful premium envelope absolutely <strong>FREE</strong> with every eligible Valentine's Greeting Card purchase. Handcrafted with gold foil & silk ribbon!
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => showToast('Claimed Free Premium Envelope Voucher! 🎁')}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-400 to-rose-500 px-8 py-4 text-sm font-extrabold text-black shadow-[0_10px_30px_rgba(251,191,36,0.4)] transition-all duration-300 hover:from-amber-300 hover:to-rose-400 hover:scale-105"
              >
                🎁 Claim Free Envelope
              </button>
              <Link
                to="/valentines-greeting-cards"
                className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-8 py-4 text-sm font-extrabold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/30 hover:scale-105 border border-pink-200/40 shadow-lg"
              >
                🛒 Continue Shopping
              </Link>
            </div>
          </div>

          {/* Right Column Showcase */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group max-w-md w-full">
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-amber-400 via-rose-500 to-pink-500 opacity-70 blur-xl group-hover:opacity-100 transition duration-500 animate-pulse" />
              <div className="relative overflow-hidden rounded-3xl border-2 border-pink-300/40 bg-rose-950/50 p-3 shadow-2xl backdrop-blur-md">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] sm:aspect-square">
                  <img
                    src="https://images.unsplash.com/photo-1549576490-b0b4831ef60a?auto=format&fit=crop&w=1000&q=80"
                    alt="Free Premium Envelope Showcase"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-black uppercase text-white shadow-lg">
                    100% FREE
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/80 backdrop-blur-md p-3 text-center border border-amber-400/40">
                    <span className="text-xs font-extrabold text-amber-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
                      ✉️ Includes Royal Wax Seal & Satin Ribbon
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* ✉️ PREMIUM ENVELOPE COLLECTION */}
      {/* ------------------------------------------------------------- */}
      <section className="space-y-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-rose-300/20 pb-4 dark:border-white/10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
              ✉️ Envelope Designs
            </span>
            <h2 className="text-3xl font-extrabold text-bakery dark:text-cream font-serif mt-1">
              Premium Envelope Collection
            </h2>
            <p className="text-xs sm:text-sm text-bakery/75 dark:text-slate-300">
              Select any of these handcrafted envelope styles — included free with your Valentine card order!
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-4 py-1.5 text-xs font-extrabold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-400/30">
            🎁 Complimentary Gift Offer
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {premiumEnvelopesCollection.map((env) => (
            <div
              key={env.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-rose-300/30 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
            >
              <div className="space-y-4">
                {/* Envelope Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-rose-100 dark:bg-rose-950/40">
                  <img
                    src={env.image}
                    alt={env.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                  {/* Free Badge */}
                  <span className="absolute top-3 left-3 rounded-full bg-emerald-600 px-3.5 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-lg">
                    {env.badge}
                  </span>

                  {/* Quality Badge */}
                  <span className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/70 backdrop-blur-md px-3 py-1.5 text-[10px] font-extrabold text-amber-300 text-center border border-white/20">
                    ✨ {env.qualityBadge}
                  </span>
                </div>

                {/* Envelope Info */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-bakery dark:text-cream font-serif">
                    {env.name}
                  </h3>
                  <p className="text-xs text-bakery/70 dark:text-slate-300 font-light leading-relaxed">
                    {env.description}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-rose-100 dark:border-white/10 mt-4">
                <button
                  onClick={() => showToast(`Selected ${env.name} for Free Envelope Gift! ✉️`)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-rose-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-md transition hover:bg-rose-500 hover:scale-105"
                >
                  ✉️ Select Free Envelope
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 🎀 PRODUCT BENEFITS */}
      {/* ------------------------------------------------------------- */}
      <section className="space-y-8 rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-[#1d1915] sm:p-10 border border-rose-300/20">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-400">
            Craftsmanship Excellence
          </span>
          <h2 className="text-3xl font-bold text-bakery dark:text-cream font-serif">Envelope Features & Benefits</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {productBenefits.map((ben, i) => (
            <div
              key={i}
              className="flex gap-4 rounded-2xl border border-rose-300/30 bg-cream/30 p-5 shadow-sm dark:bg-[#251f1a] dark:border-white/10"
            >
              <span className="text-3xl shrink-0">{ben.icon}</span>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-bakery dark:text-cream font-serif">{ben.title}</h4>
                <p className="text-xs text-bakery/75 dark:text-slate-300 font-light leading-relaxed">
                  {ben.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-16 rounded-[2.5rem] bg-[#1a040b] text-pink-100 p-8 sm:p-12 border border-rose-900/50 shadow-2xl space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-extrabold font-serif text-white">🌹 Akash Sweets & Bakery</h3>
            <p className="text-xs text-pink-200/80 font-light mt-1">125 Grand Royal Boulevard, Bakery Square | +91 98765 43210</p>
          </div>
          <Link
            to="/valentines-greeting-cards"
            className="rounded-full bg-rose-600 px-6 py-2.5 text-xs font-bold text-white shadow-lg hover:bg-rose-500"
          >
            ← Back to Greeting Cards
          </Link>
        </div>
      </footer>
    </div>
  );
}
