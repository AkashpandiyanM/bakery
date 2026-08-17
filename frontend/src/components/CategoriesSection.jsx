import { Link } from 'react-router-dom';
import { FaArrowRight, FaLayerGroup } from 'react-icons/fa';

export const categoriesData = [
  {
    id: 'birthday-cakes',
    title: 'Birthday Cakes',
    subtitle: 'Make every birthday unforgettable.',
    count: '24+ Products',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=900&q=80',
    emoji: '🎂',
    badge: 'Popular',
  },
  {
    id: 'wedding-cakes',
    title: 'Wedding Cakes',
    subtitle: 'Luxury cakes for your special day.',
    count: '18+ Products',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80',
    emoji: '💍',
    badge: 'Luxury',
  },
  {
    id: 'anniversary-cakes',
    title: 'Anniversary Cakes',
    subtitle: 'Celebrate every beautiful moment.',
    count: '12+ Products',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=900&q=80',
    emoji: '❤️',
    badge: 'Romantic',
  },
  {
    id: 'eggless-cakes',
    title: 'Eggless Cakes',
    subtitle: '100% Eggless and Delicious.',
    count: '22+ Products',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80',
    emoji: '🥚',
    badge: '100% Pure Veg',
  },
  {
    id: 'chocolate-cakes',
    title: 'Chocolate Cakes',
    subtitle: 'Loaded with premium chocolate.',
    count: '25+ Products',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    emoji: '🍫',
    badge: 'Popular',
  },
  {
    id: 'cupcakes',
    title: 'Cupcakes',
    subtitle: 'Sweet treats for every occasion.',
    count: '28+ Products',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6afa?auto=format&fit=crop&w=900&q=80',
    emoji: '🧁',
    badge: 'Party Favs',
  },
  {
    id: 'french-pastries',
    title: 'French Pastries',
    subtitle: 'Authentic French bakery delights.',
    count: '19+ Products',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
    emoji: '🥐',
    badge: 'Authentic',
  },
  {
    id: 'gourmet-pizza',
    title: 'Pizzas, Burgers & Chicken',
    subtitle: 'Artisan pizzas, juicy burgers & crispy fried chicken.',
    count: '20+ Products',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=900&q=80',
    emoji: '🍕',
    badge: 'Popular',
  },
];

const CategoriesSection = () => {
  return (
    <section id="categories-section" className="space-y-10 rounded-[2.5rem] bg-cream/60 p-6 shadow-soft dark:bg-[#2b1f1a]/80 sm:p-10">
      {/* Single Section Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-bakery/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-bakery dark:bg-white/10 dark:text-cream">
            <FaLayerGroup className="text-cocoa dark:text-blush" /> Handcrafted Menu
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-bakery sm:text-4xl dark:text-cream">
            Shop by Categories
          </h2>
          <p className="mt-2 text-sm text-bakery/75 dark:text-slate-300">
            Explore all our signature collections with fresh ingredients and handcrafted perfection.
          </p>
        </div>
      </div>

      {/* Unified 8-Category Glassmorphism Grid: Desktop 4 cards / Tablet 2 cards / Mobile 1 card */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {categoriesData.map((category) => (
          <Link
            key={category.id}
            to={
              category.id === 'gourmet-pizza'
                ? '/gourmet-pizzas'
                : category.id === 'birthday-cakes'
                ? '/birthday-cakes'
                : category.id === 'wedding-cakes'
                ? '/wedding-cakes'
                : category.id === 'anniversary-cakes'
                ? '/anniversary-cakes'
                : category.id === 'eggless-cakes'
                ? '/eggless-cakes'
                : category.id === 'chocolate-cakes'
                ? '/chocolate-cakes'
                : category.id === 'cupcakes'
                ? '/cupcakes'
                : category.id === 'french-pastries'
                ? '/french-pastries'
                : `/categories/${category.id}`
            }


            className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-white/90 backdrop-blur-md border border-white/40 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915]/90 dark:border-white/10"
          >
            <div>
              {/* Large HD Image Container with Zoom Effect */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                {/* Top Corner Badge */}
                {category.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-bakery/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-cream backdrop-blur-md shadow-md dark:bg-amber-600">
                    {category.badge}
                  </span>
                )}

                {/* Product Count Pill */}
                <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-bakery shadow-md dark:bg-[#2c2018] dark:text-cream">
                  {category.count}
                </span>

                {/* Category Title & Matching Emoji Overlay */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-2.5">
                    <span className="text-3xl filter drop-shadow-md">{category.emoji}</span>
                    <h3 className="text-2xl font-bold tracking-tight text-white drop-shadow-md">
                      {category.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Subtitle */}
              <div className="p-5 space-y-2">
                <p className="text-xs leading-5 text-bakery/80 dark:text-slate-300 font-medium">
                  {category.subtitle}
                </p>
              </div>
            </div>

            {/* Explore Button Bar */}
            <div className="p-5 pt-0">
              <div className="flex items-center justify-between pt-2 border-t border-bakery/10 dark:border-white/10">
                <span className="text-xs font-bold text-cocoa uppercase tracking-wider dark:text-amber-300">
                  {category.count}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-cream/80 px-4 py-1.5 text-xs font-bold text-bakery backdrop-blur-sm transition-all duration-300 group-hover:bg-bakery group-hover:text-cream dark:bg-[#2b2018] dark:text-cream dark:group-hover:bg-cream dark:group-hover:text-bakery shadow-sm">
                  Explore <FaArrowRight className="text-[10px] transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoriesSection;
