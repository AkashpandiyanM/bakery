import { Link } from 'react-router-dom';
import { FaStar, FaAward, FaHeart, FaUtensils, FaUsers, FaCheckCircle, FaLeaf, FaClock, FaMedal } from 'react-icons/fa';

import cake1Img from '../assets/cake 1.webp';
import cake2Img from '../assets/cake 2.jpg';
import cake3Img from '../assets/cake 3.webp';
import cake4Img from '../assets/cake 4.jpg';

const heroAssetImages = [
  { img: cake1Img, title: 'Belgian Truffle', badge: 'Best Seller' },
  { img: cake2Img, title: 'Red Velvet Royale', badge: 'Artisan' },
  { img: cake3Img, title: 'Fresh Berry Chiffon', badge: 'Chef Special' },
  { img: cake4Img, title: 'Caramel Hazelnut', badge: 'Premium' },
];

const cakePricing = [
  {
    id: '1',
    name: 'Belgian Chocolate Truffle',
    description: 'Rich chocolate layers with silky ganache and fresh berry accents.',
    image: cake1Img,
    options: ['500g – ₹450', '1kg – ₹850', '2kg – ₹1,650'],
    price: '₹850',
    rating: 4.9,
    badge: 'Fresh Daily',
  },
  {
    id: '2',
    name: 'Velvet Ribbon Cake',
    description: 'Crimson cocoa sponge layered with cherries and fresh cream.',
    image: cake2Img,
    options: ['500g – ₹500', '1kg – ₹950', '2kg – ₹1,850'],
    price: '₹950',
    rating: 4.8,
    badge: 'Best Seller',
  },
  {
    id: '3',
    name: 'Fresh Berry Chiffon',
    description: 'Velvety vanilla cake with berry cream cheese frosting and delicate rose notes.',
    image: cake3Img,
    options: ['500g – ₹650', '1kg – ₹1,250', '2kg – ₹2,400'],
    price: '₹1,250',
    rating: 4.9,
    badge: 'Artisan Special',
  },
  {
    id: '4',
    name: 'Golden Caramel Crunch',
    description: 'Classic caramel sponge with silky buttercream and toasted hazelnut crunch.',
    image: cake4Img,
    options: ['500g – ₹400', '1kg – ₹750', '2kg – ₹1,450'],
    price: '₹750',
    rating: 4.7,
    badge: 'Popular Choice',
  },
  {
    id: '5',
    name: 'Butterscotch Deluxe',
    description: 'Caramelized butterscotch frosting over moist sponge and crunchy nuts.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    options: ['500g – ₹500', '1kg – ₹900', '2kg – ₹1,700'],
    price: '₹900',
    rating: 4.8,
    badge: 'Classic',
  },
  {
    id: '6',
    name: 'Strawberry Blossom',
    description: 'Fresh strawberry cream layered cake with juicy berry compote.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    options: ['500g – ₹550', '1kg – ₹1,000', '2kg – ₹1,900'],
    price: '₹1,000',
    rating: 4.9,
    badge: 'Seasonal',
  },
];

const About = () => (
  <section className="space-y-12 py-4">
    {/* Main Hero Banner with 4 Asset Images Grid */}
    <div className="rounded-[2.5rem] bg-gradient-to-br from-[#1b120d] via-[#281b14] to-[#120a07] p-8 md:p-12 lg:p-14 text-cream shadow-2xl space-y-10 border border-white/10 relative overflow-hidden">
      <div className="absolute right-0 top-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-[#FFD700]/10 blur-3xl pointer-events-none" />

      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left Side: Hero Text & Information */}
        <div className="space-y-6 lg:col-span-6 text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FFD700]/20 border border-[#FFD700]/30 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#FFD700] backdrop-blur-md">
            <FaAward className="text-[#FFD700]" /> About Akash Sweets
          </span>

          <h1 className="text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl font-serif leading-tight">
            Premium Bakery <br />
            <span className="bg-gradient-to-r from-[#FFD700] via-amber-200 to-amber-400 bg-clip-text text-transparent">
              Artistry & Passion
            </span>
          </h1>

          <p className="text-base leading-relaxed text-cream/90 font-light">
            At Akash Sweets, we blend time-honored baking traditions with modern pastry artistry. Every cake, pastry, and dessert is handcrafted daily using 100% fresh, natural ingredients to make your special moments unforgettable.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#FFD700] px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider text-black shadow-xl transition-all duration-300 hover:bg-white hover:scale-105"
            >
              Explore Products <FaUtensils />
            </Link>
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-3 text-xs font-bold text-cream backdrop-blur-md border border-white/10">
              <FaStar className="text-[#FFD700]" /> 4.9 Rating (1,000+ Reviews)
            </div>
          </div>
        </div>

        {/* Right Side: 4 Asset Images Showcase Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
          {heroAssetImages.map((item, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-[1.8rem] border-2 border-white/15 shadow-xl aspect-square bg-black/40"
            >
              <img
                src={item.img}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
              <span className="absolute left-3 top-3 rounded-full bg-[#FFD700] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-black shadow-md">
                {item.badge}
              </span>
              <div className="absolute bottom-3 left-3 right-3 text-left">
                <p className="text-xs font-extrabold text-white group-hover:text-[#FFD700] transition-colors leading-tight">
                  {item.title}
                </p>
                <p className="text-[10px] text-cream/70 font-medium mt-0.5">Handcrafted Bake</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Our Mission & Values Cards */}
      <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto text-left pt-2">
        <div className="rounded-[2rem] bg-white/5 p-6 backdrop-blur-md border border-white/10 space-y-3">
          <div className="flex items-center gap-3">
            <FaLeaf className="text-2xl text-emerald-400" />
            <h3 className="text-lg font-bold text-white">100% Fresh Ingredients</h3>
          </div>
          <p className="text-xs leading-relaxed text-cream/80 font-light">
            We use zero artificial preservatives, sourcing pure cocoa, organic dairy cream, and farm-picked fruits daily.
          </p>
        </div>

        <div className="rounded-[2rem] bg-white/5 p-6 backdrop-blur-md border border-white/10 space-y-3">
          <div className="flex items-center gap-3">
            <FaMedal className="text-2xl text-[#FFD700]" />
            <h3 className="text-lg font-bold text-white">Master Chefs Craftsmanship</h3>
          </div>
          <p className="text-xs leading-relaxed text-cream/80 font-light">
            Our artisan bakers bring decades of culinary excellence to customize wedding tiers, birthday cakes, and daily treats.
          </p>
        </div>

        <div className="rounded-[2rem] bg-white/5 p-6 backdrop-blur-md border border-white/10 space-y-3">
          <div className="flex items-center gap-3">
            <FaClock className="text-2xl text-amber-300" />
            <h3 className="text-lg font-bold text-white">Same-Day Express Delivery</h3>
          </div>
          <p className="text-xs leading-relaxed text-cream/80 font-light">
            Insulated temperature-controlled delivery ensuring your cakes arrive perfectly fresh and delicious.
          </p>
        </div>
      </div>

      {/* Hero Statistics Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 pt-6 border-t border-white/10 max-w-5xl mx-auto">
        {[
          { label: 'Handcrafted Cakes', value: '100+', icon: FaUtensils },
          { label: '5-Star Reviews', value: '4.9 ⭐', icon: FaStar },
          { label: 'Cities Delivered', value: '12+', icon: FaUsers },
          { label: 'Years of Baking Joy', value: '8+', icon: FaHeart },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-center gap-4 rounded-[1.5rem] bg-white/5 p-4 backdrop-blur-md border border-white/5">
            <item.icon className="text-2xl text-[#FFD700]" />
            <div className="text-left">
              <p className="text-2xl font-extrabold text-white">{item.value}</p>
              <p className="text-xs text-cream/70 font-medium">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Cake Pricing & Options Section with Images */}
    <div className="space-y-8 rounded-[2.5rem] bg-cream/70 p-8 md:p-12 shadow-soft dark:bg-[#2b1f1a] border border-bakery/10">
      <div className="space-y-3 text-center max-w-2xl mx-auto">
        <span className="inline-block rounded-full bg-amber-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cocoa dark:text-amber-300">
          Transparent Pricing & Options
        </span>
        <h2 className="text-3xl font-extrabold text-bakery dark:text-cream font-serif">
          Freshly Baked Cakes At Affordable Prices
        </h2>
        <p className="text-sm text-bakery/70 dark:text-slate-300">
          Handcrafted custom cakes with transparent pricing for every weight and size option.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {cakePricing.map((cake) => (
          <div
            key={cake.id}
            className="group overflow-hidden rounded-[2rem] bg-white shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-2xl dark:bg-[#1f1a16] border border-bakery/10 flex flex-col justify-between"
          >
            <div className="relative overflow-hidden h-60">
              <img
                src={cake.image}
                alt={cake.name}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
              <span className="absolute left-4 top-4 rounded-full bg-bakery/90 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-cream shadow-md">
                {cake.badge}
              </span>
            </div>

            <div className="space-y-4 p-6 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-bakery dark:text-cream group-hover:text-cocoa transition-colors">
                    {cake.name}
                  </h3>
                  <div className="flex items-center gap-1 text-amber-400 shrink-0">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <FaStar
                        key={index}
                        className={index < Math.round(cake.rating) ? 'text-amber-400 text-xs' : 'text-bakery/20 text-xs'}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-bakery/70 dark:text-slate-300 leading-relaxed">
                  {cake.description}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="grid gap-1.5 rounded-[1.2rem] bg-cream p-3.5 text-xs text-bakery/75 dark:bg-[#241d17] dark:text-slate-300 font-medium">
                  {cake.options.map((option) => (
                    <div key={option} className="flex items-center gap-2">
                      <FaCheckCircle className="text-emerald-500 text-[10px]" />
                      <span>{option}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-4 pt-2 border-t border-bakery/10 dark:border-white/10">
                  <div>
                    <span className="text-[10px] text-bakery/50 dark:text-slate-400 font-extrabold uppercase tracking-wider block">Starts at</span>
                    <span className="text-xl font-extrabold text-bakery dark:text-cream">{cake.price}</span>
                  </div>
                  <Link
                    to="/products"
                    className="rounded-full bg-bakery px-5 py-2.5 text-xs font-bold text-cream transition hover:bg-[#FFD700] hover:text-black shadow-sm"
                  >
                    Order Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
