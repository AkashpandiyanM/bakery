import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHeart, FaStar, FaEye, FaChevronRight, FaClock, FaBolt, FaTag, FaGift, FaArrowRight, FaCalendarAlt, FaShoppingBag } from 'react-icons/fa';
import SpecialOffersSection from '../components/SpecialOffersSection';
import HeroVideoSlider from '../components/HeroVideoSlider';
import CategoriesSection from '../components/CategoriesSection';
import { useAuth } from '../context/AuthContext';

const featuredProducts = [
  {
    id: '1',
    name: 'Strawberry Dream Cake',
    price: 45,
    discount: 15,
    rating: 4.9,
    stock: 12,
    description: 'Fresh berries, soft sponge and whipped cream finish.',
    image: 'https://images.unsplash.com/photo-1505253213198-5abd0918832e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '2',
    name: 'Velvet Rose Delight',
    price: 52,
    discount: 20,
    rating: 4.8,
    stock: 8,
    description: 'Velvety red cake layered with cream cheese frosting.',
    image: 'https://images.unsplash.com/photo-1542827637-0d4d61b6c8d4?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '3',
    name: 'Chocolate Caramel Bliss',
    price: 48,
    discount: 10,
    rating: 4.7,
    stock: 6,
    description: 'Rich chocolate layers with salted caramel glaze.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '4',
    name: 'Almond Berry Tart',
    price: 38,
    discount: 12,
    rating: 4.8,
    stock: 15,
    description: 'Buttery tart base with fresh berries and almond cream.',
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80',
  },
];

const categories = [
  { title: 'Birthday Cakes', image: 'https://images.unsplash.com/photo-1505253213198-5abd0918832e?auto=format&fit=crop&w=900&q=80', count: '24 products' },
  { title: 'Wedding Cakes', image: 'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=900&q=80', count: '18 products' },
  { title: 'Anniversary Cakes', image: 'https://images.unsplash.com/photo-1523475496153-3d6ccf7d3a13?auto=format&fit=crop&w=900&q=80', count: '12 products' },
  { title: 'Kids Cakes', image: 'https://images.unsplash.com/photo-1505253213198-5abd0918832e?auto=format&fit=crop&w=900&q=80', count: '16 products' },
  { title: 'Photo Cakes', image: 'https://images.unsplash.com/photo-1495214783159-3503fd1b572d?auto=format&fit=crop&w=900&q=80', count: '10 products' },
  { title: 'Eggless Cakes', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80', count: '22 products' },
  { title: 'Chocolate Cakes', image: 'https://images.unsplash.com/photo-1542827637-0d4d61b6c8d4?auto=format&fit=crop&w=900&q=80', count: '20 products' },
  { title: 'Red Velvet Cakes', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', count: '14 products' },
  { title: 'Black Forest Cakes', image: 'https://images.unsplash.com/photo-1505253213198-5abd0918832e?auto=format&fit=crop&w=900&q=80', count: '12 products' },
  { title: 'Fruit Cakes', image: 'https://images.unsplash.com/photo-1547517021-5bf77f9ee00d?auto=format&fit=crop&w=900&q=80', count: '18 products' },
  { title: 'Designer Cakes', image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80', count: '11 products' },
  { title: 'Cupcakes', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6afa?auto=format&fit=crop&w=900&q=80', count: '28 products' },
  { title: 'Pastries', image: 'https://images.unsplash.com/photo-1512058564366-c9e7ba1862e7?auto=format&fit=crop&w=900&q=80', count: '19 products' },
  { title: 'Cookies', image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80', count: '15 products' },
  { title: 'Donuts', image: 'https://images.unsplash.com/photo-1510557880182-3f0c2fdda0d6?auto=format&fit=crop&w=900&q=80', count: '13 products' },
  { title: 'Brownies', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80', count: '17 products' },
  { title: 'Muffins', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80', count: '14 products' },
  { title: 'Bread', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80', count: '21 products' },
  { title: 'Sandwiches', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80', count: '10 products' },
  { title: 'Pizza', image: 'https://images.unsplash.com/photo-1548365328-8f8c8f298d81?auto=format&fit=crop&w=900&q=80', count: '9 products' },
  { title: 'Burgers', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80', count: '8 products' },
  { title: 'Puffs', image: 'https://images.unsplash.com/photo-1548946526-f69e2424cf45?auto=format&fit=crop&w=900&q=80', count: '12 products' },
  { title: 'Beverages', image: 'https://images.unsplash.com/photo-1510626176961-4b37ab0ce19d?auto=format&fit=crop&w=900&q=80', count: '20 products' },
  { title: 'Ice Cream', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80', count: '16 products' },
  { title: 'Gift Hampers', image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=900&q=80', count: '7 products' },
];

const bestSellers = [
  { name: 'Lavender Vanilla Cake', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80' },
  { name: 'Salted Caramel Éclair', image: 'https://images.unsplash.com/photo-1512058564366-c9e7ba1862e7?auto=format&fit=crop&w=900&q=80' },
  { name: 'Berry Millefeuille', image: 'https://images.unsplash.com/photo-1544511916-0148ccdeb877?auto=format&fit=crop&w=900&q=80' },
  { name: 'Rose Cheesecake', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80' },
];

const reviews = [
  { name: 'Mia Harper', rating: 5, text: 'Amazing cakes with stunning presentation. Delivery was fast and the flavor was perfect.', image: 'https://randomuser.me/api/portraits/women/65.jpg' },
  { name: 'Noah Bennett', rating: 5, text: 'Sweet Oven made our wedding cake unforgettable. Every guest loved the design and taste.', image: 'https://randomuser.me/api/portraits/men/52.jpg' },
  { name: 'Ava Collins', rating: 4.9, text: 'Beautiful pastries and great customer service. I will order again for birthdays.', image: 'https://randomuser.me/api/portraits/women/44.jpg' },
];

const features = [
  { title: 'Fresh Ingredients', description: 'Only premium, natural ingredients in every recipe.' },
  { title: 'Same Day Delivery', description: 'Fast local delivery for urgent celebration orders.' },
  { title: 'Custom Cakes', description: 'Tailored designs and flavors for every special moment.' },
  { title: 'Secure Payment', description: 'Safe checkout with Stripe and secure order processing.' },
  { title: '24/7 Support', description: 'Friendly customer service available anytime.' },
];

const specialOffers = [
  {
    day: 'Monday',
    title: 'Monday Special',
    offer: '15% OFF',
    validity: 'Monday Only',
    badge: 'Chef Pick',
    description: 'A silky chocolate cake treat made for the start of your week.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  },
  {
    day: 'Tuesday',
    title: 'Tuesday Treat',
    offer: 'Buy 1 Pastry, Get 1 Free',
    validity: 'Tuesday Only',
    badge: 'Sweet Duo',
    description: 'Pair our signature pastries with a complimentary sweet bite.',
    image: 'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=900&q=80',
  },
  {
    day: 'Wednesday',
    title: 'Wednesday Delight',
    offer: '20% OFF',
    validity: 'Wednesday Only',
    badge: 'Midweek Glow',
    description: 'Indulge in our layered Black Forest cake with special savings.',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80',
  },
  {
    day: 'Thursday',
    title: 'Thursday Combo',
    offer: 'Free Drink with Every Cake',
    validity: 'Thursday Only',
    badge: 'Pairing Deal',
    description: 'Enjoy a refreshing beverage on us with every celebration cake.',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80',
  },
  {
    day: 'Friday',
    title: 'Friday Special',
    offer: 'Flat 30% OFF',
    validity: 'Friday Only',
    badge: '🔥 Friday Mega Sale',
    description: 'Luxury designer cakes at an irresistible weekend price.',
    image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=900&q=80',
  },
  {
    day: 'Saturday',
    title: 'Saturday Family Offer',
    offer: 'Buy 2 Cakes & Get 1 Pastry Free',
    validity: 'Saturday Only',
    badge: 'Family Joy',
    description: 'Perfect for home gatherings and weekend celebrations.',
    image: 'https://images.unsplash.com/photo-1542826438-bd32f43d6265?auto=format&fit=crop&w=900&q=80',
  },
  {
    day: 'Sunday',
    title: 'Sunday Celebration',
    offer: '25% OFF on All Celebration Cakes',
    validity: 'Sunday Only',
    badge: 'Sunday Luxe',
    description: 'Make your loved one’s celebration extra memorable.',
    image: 'https://images.unsplash.com/photo-1525957664553-bf8f5e3d2e86?auto=format&fit=crop&w=900&q=80',
  },
];

const flashOffer = {
  title: 'One Day Flash Sale',
  offer: 'Up to 50% OFF',
  validity: 'Today Only',
  badge: 'Limited Time',
  image: 'https://images.unsplash.com/photo-1464349095431-e9a2051d51e6?auto=format&fit=crop&w=1200&q=80',
};

const festivalOffers = [
  { name: 'Diwali Offer', value: '35% OFF' },
  { name: 'Christmas Special', value: '30% OFF' },
  { name: 'Valentine’s Day', value: 'Buy 1 Get 1 Free' },
  { name: 'New Year Offer', value: '40% OFF' },
];

const cakeCollection = [
  { id: 'ct1', name: 'Chocolate Truffle Cake', image: 'https://images.unsplash.com/photo-1542827637-0d4d61b6c8d4?auto=format&fit=crop&w=900&q=80', price: '₹850', discount: 20, rating: 4.9, stock: 12, startsAt: '₹450', },
  { id: 'ct2', name: 'Black Forest Cake', image: 'https://images.unsplash.com/photo-1505253213198-5abd0918832e?auto=format&fit=crop&w=900&q=80', price: '₹950', discount: 15, rating: 4.8, stock: 8, startsAt: '₹500', },
  { id: 'ct3', name: 'White Forest Cake', image: 'https://images.unsplash.com/photo-1512058564366-c9e7ba1862e7?auto=format&fit=crop&w=900&q=80', price: '₹900', discount: 10, rating: 4.7, stock: 10, startsAt: '₹480', },
  { id: 'ct4', name: 'Red Velvet Cake', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', price: '₹1,250', discount: 18, rating: 4.9, stock: 6, startsAt: '₹650', },
  { id: 'ct5', name: 'Butterscotch Cake', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80', price: '₹900', discount: 12, rating: 4.8, stock: 9, startsAt: '₹500', },
  { id: 'ct6', name: 'Vanilla Cake', image: 'https://images.unsplash.com/photo-1563805042-7684f440af48?auto=format&fit=crop&w=900&q=80', price: '₹750', discount: 8, rating: 4.7, stock: 14, startsAt: '₹400', },
  { id: 'ct7', name: 'Pineapple Cake', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80', price: '₹850', discount: 15, rating: 4.6, stock: 11, startsAt: '₹450', },
  { id: 'ct8', name: 'Strawberry Cake', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80', price: '₹1,000', discount: 18, rating: 4.9, stock: 7, startsAt: '₹550', },
  { id: 'ct9', name: 'Blueberry Cake', image: 'https://images.unsplash.com/photo-1505253213198-5abd0918832e?auto=format&fit=crop&w=900&q=80', price: '₹1,050', discount: 17, rating: 4.7, stock: 8, startsAt: '₹520', },
  { id: 'ct10', name: 'Mango Cake', image: 'https://images.unsplash.com/photo-1517638851339-4aa15bc34767?auto=format&fit=crop&w=900&q=80', price: '₹1,100', discount: 20, rating: 4.8, stock: 9, startsAt: '₹580', },
  { id: 'ct11', name: 'KitKat Cake', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80', price: '₹1,200', discount: 18, rating: 4.9, stock: 5, startsAt: '₹600', },
  { id: 'ct12', name: 'Oreo Cake', image: 'https://images.unsplash.com/photo-1512058564366-c9e7ba1862e7?auto=format&fit=crop&w=900&q=80', price: '₹1,150', discount: 15, rating: 4.8, stock: 10, startsAt: '₹580', },
  { id: 'ct13', name: 'Ferrero Rocher Cake', image: 'https://images.unsplash.com/photo-1603046891265-96e9c797a93a?auto=format&fit=crop&w=900&q=80', price: '₹1,450', discount: 20, rating: 4.9, stock: 4, startsAt: '₹750', },
  { id: 'ct14', name: 'Rasmalai Cake', image: 'https://images.unsplash.com/photo-1563805042-7684f440af48?auto=format&fit=crop&w=900&q=80', price: '₹1,300', discount: 15, rating: 4.7, stock: 8, startsAt: '₹700', },
  { id: 'ct15', name: 'Rainbow Cake', image: 'https://images.unsplash.com/photo-1505253213198-5abd0918832e?auto=format&fit=crop&w=900&q=80', price: '₹1,350', discount: 18, rating: 4.8, stock: 6, startsAt: '₹720', },
  { id: 'ct16', name: 'Heart Shape Cake', image: 'https://images.unsplash.com/photo-1484981184820-2e84ea0e8b5c?auto=format&fit=crop&w=900&q=80', price: '₹1,150', discount: 12, rating: 4.8, stock: 9, startsAt: '₹580', },
  { id: 'ct17', name: 'Cartoon Theme Cake', image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&w=900&q=80', price: '₹1,400', discount: 20, rating: 4.9, stock: 7, startsAt: '₹700', },
  { id: 'ct18', name: 'Princess Cake', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80', price: '₹1,450', discount: 20, rating: 4.9, stock: 5, startsAt: '₹720', },
  { id: 'ct19', name: 'Superhero Cake', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', price: '₹1,400', discount: 18, rating: 4.9, stock: 6, startsAt: '₹700', },
  { id: 'ct20', name: 'Wedding Special Cake', image: 'https://images.unsplash.com/photo-1505253213198-5abd0918832e?auto=format&fit=crop&w=900&q=80', price: '₹1,950', discount: 15, rating: 4.8, stock: 4, startsAt: '₹950', },
  { id: 'ct21', name: 'Anniversary Cake', image: 'https://images.unsplash.com/photo-1548946526-f69e2424cf45?auto=format&fit=crop&w=900&q=80', price: '₹1,500', discount: 15, rating: 4.8, stock: 5, startsAt: '₹750', },
  { id: 'ct22', name: 'Baby Shower Cake', image: 'https://images.unsplash.com/photo-1495214783159-3503fd1b572d?auto=format&fit=crop&w=900&q=80', price: '₹1,300', discount: 12, rating: 4.9, stock: 7, startsAt: '₹700', },
  { id: 'ct23', name: 'Graduation Cake', image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80', price: '₹1,350', discount: 18, rating: 4.7, stock: 8, startsAt: '₹720', },
  { id: 'ct24', name: 'Custom Photo Cake', image: 'https://images.unsplash.com/photo-1547517021-5bf77f9ee00d?auto=format&fit=crop&w=900&q=80', price: '₹1,550', discount: 20, rating: 4.9, stock: 5, startsAt: '₹800', },
];

const instagramImages = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1505253213198-5abd0918832e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1542827637-0d4d61b6c8d4?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1512058564366-c9e7ba1862e7?auto=format&fit=crop&w=900&q=80',
];

const getTimeLeft = () => {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const difference = midnight.getTime() - now.getTime();

  if (difference <= 0) {
    return { hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
};

const Home = () => {
  const navigate = useNavigate();
  const { addToCart, isAuthenticated } = useAuth();
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const handleAddToCart = (product) => {
    addToCart({ _id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 });
    setToast(`Added ${product.name} to Cart! 🛒`);
    setTimeout(() => setToast(''), 2500);
  };

  const handleBuyNow = (product) => {
    addToCart({ _id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 });
    if (!isAuthenticated) {
      navigate('/auth/login', { state: { from: { pathname: '/place-order' } } });
    } else {
      navigate('/place-order');
    }
  };

  return (
  <div className="space-y-16 relative">
    {toast && (
      <div className="fixed top-24 right-8 z-50 rounded-2xl bg-amber-500 px-6 py-3 font-extrabold text-white shadow-2xl animate-bounce">
        {toast}
      </div>
    )}
    <HeroVideoSlider />


    <section id="featured-products" className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cocoa">Featured Products</p>
          <h2 className="mt-3 text-3xl font-semibold text-bakery dark:text-cream">Our best bakery favorites</h2>
        </div>
        <Link to="/products" className="text-sm font-semibold text-cocoa">Browse all products <FaChevronRight className="inline-block ml-2" /></Link>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {featuredProducts.map((product) => (
          <article key={product.id} className="group overflow-hidden rounded-[2rem] bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-xl dark:bg-[#1f1a16]">
            <div className="relative overflow-hidden rounded-[1.8rem]">
              <img src={product.image} alt={product.name} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute left-4 top-4 rounded-full bg-bakery/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-cream">-{product.discount}%</span>
              <button className="absolute right-4 top-4 rounded-full bg-white/90 p-3 text-bakery shadow-lg transition hover:bg-cream"><FaHeart /></button>
            </div>
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-semibold text-bakery dark:text-cream">{product.name}</h3>
                <span className="text-sm font-semibold text-cocoa">₹{product.price}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-bakery/70 dark:text-slate-300">
                {Array.from({ length: 5 }).map((_, index) => (
                  <FaStar key={index} className={index < Math.round(product.rating) ? 'text-blush' : 'text-bakery/20'} />
                ))}
                <span>{product.rating}</span>
              </div>
              <p className="text-sm leading-6 text-bakery/70 dark:text-slate-300">{product.description}</p>
              <p className="text-sm font-medium text-bakery/80 dark:text-cream">Stock: {product.stock > 0 ? `${product.stock} available` : 'Sold out'}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  onClick={() => handleAddToCart(product)}
                  className="rounded-full bg-bakery px-4 py-3 text-sm font-semibold text-cream transition hover:bg-[#30221b] inline-flex items-center justify-center gap-1.5"
                >
                  <FaShoppingBag className="text-xs" /> Cart
                </button>
                <button
                  onClick={() => handleBuyNow(product)}
                  className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-3 text-sm font-extrabold text-white transition hover:scale-105 shadow-md inline-flex items-center justify-center gap-1.5"
                >
                  <FaBolt className="text-xs" /> Buy Now
                </button>
              </div>
              <Link to="/products" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-cocoa transition hover:text-bakery"><FaEye /> View All</Link>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cocoa">Best Sellers</p>
          <h2 className="mt-3 text-3xl font-semibold text-bakery dark:text-cream">Fan-favorite treats</h2>
        </div>
        <Link to="/products" className="text-sm font-semibold text-cocoa">Shop best sellers</Link>
      </div>
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
        {bestSellers.map((item) => (
          <div key={item.name} className="min-w-[280px] snap-start overflow-hidden rounded-[2rem] bg-white p-5 shadow-soft transition hover:-translate-y-1 dark:bg-[#1d1915]">
            <img src={item.image} alt={item.name} className="h-64 w-full rounded-[1.5rem] object-cover" />
            <h3 className="mt-5 text-xl font-semibold text-bakery dark:text-cream">{item.name}</h3>
          </div>
        ))}
      </div>
    </section>

    <CategoriesSection />


    <SpecialOffersSection />


    <section className="space-y-8 rounded-[2rem] bg-cream p-8 shadow-soft dark:bg-[#2b1f1a]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-bakery">Cake Collection</p>
          <h2 className="mt-3 text-3xl font-semibold text-bakery dark:text-cream">Our premium cake selection</h2>
        </div>
        <Link to="/products" className="text-sm font-semibold text-cocoa">Browse all cakes</Link>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {cakeCollection.slice(0, 9).map((cake) => (
          <div key={cake.id} className="overflow-hidden rounded-[1.8rem] bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-xl dark:bg-[#1d1915]">
            <img src={cake.image} alt={cake.name} className="h-64 w-full object-cover" />
            <div className="p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold text-bakery dark:text-cream">{cake.name}</h3>
                <span className="rounded-full bg-blush/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-blush">{cake.discount}% off</span>
              </div>
              <p className="mt-3 text-sm text-bakery/75 dark:text-slate-300">Starting at {cake.startsAt}</p>
              <div className="mt-4 flex items-center justify-between text-sm text-bakery/70 dark:text-slate-300">
                <span>{cake.rating} ★</span>
                <span>{cake.stock} left</span>
              </div>
              <button className="mt-6 w-full rounded-full bg-bakery px-4 py-3 text-sm font-semibold text-cream transition hover:bg-[#30221b]">Shop Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="rounded-[2rem] bg-blush/10 p-8 shadow-soft dark:bg-[#2c201a]">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-bakery">Why Choose Us</p>
      <h2 className="mt-3 text-3xl font-semibold text-bakery dark:text-cream">Bakery service you can trust</h2>
      <div className="mt-8 grid gap-4">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-[1.8rem] bg-white p-5 shadow-soft dark:bg-[#231d18]">
            <h3 className="text-lg font-semibold text-bakery dark:text-cream">{feature.title}</h3>
            <p className="mt-2 text-sm text-bakery/75 dark:text-slate-300">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="space-y-10 rounded-[2rem] bg-white p-8 shadow-soft dark:bg-[#1f1a16]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cocoa">Customer Reviews</p>
        <h2 className="mt-3 text-3xl font-semibold text-bakery dark:text-cream">What our guests are saying</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {reviews.map((review) => (
          <div key={review.name} className="rounded-[2rem] bg-cream p-6 shadow-soft dark:bg-[#2b1f1a]">
            <div className="flex items-center gap-4">
              <img src={review.image} alt={review.name} className="h-14 w-14 rounded-full object-cover" />
              <div>
                <p className="font-semibold text-bakery dark:text-cream">{review.name}</p>
                <div className="mt-1 flex items-center gap-1 text-sm text-bakery/70 dark:text-slate-300">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <FaStar key={index} className={index < Math.round(review.rating) ? 'text-blush' : 'text-bakery/20'} />
                  ))}
                  <span>{review.rating}</span>
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-bakery/75 dark:text-slate-300">{review.text}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="space-y-10 rounded-[2rem] bg-cream p-8 shadow-soft">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-bakery">Instagram Gallery</p>
          <h2 className="mt-3 text-3xl font-semibold text-bakery">Sweet moments from our feed</h2>
        </div>
        <a href="#" className="text-sm font-semibold text-cocoa">Follow us on Instagram</a>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {instagramImages.map((image) => (
          <div key={image} className="relative overflow-hidden rounded-[2rem] bg-white shadow-soft">
            <img src={image} alt="Instagram bakery" className="h-56 w-full object-cover transition duration-500 hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 rounded-b-[2rem] bg-gradient-to-t from-black/70 to-transparent px-4 py-3 text-sm text-cream">Sweet Oven Bakery</div>
          </div>
        ))}
      </div>
    </section>

    <section className="rounded-[2rem] bg-cream p-10 shadow-soft dark:bg-[#2b1f1a]">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-bakery">Stay sweet with updates</p>
          <h2 className="text-3xl font-semibold text-bakery dark:text-cream">Subscribe for exclusive bakery offers</h2>
          <p className="max-w-2xl text-sm text-bakery/75 dark:text-slate-300">Get early access to new launch desserts, seasonal discounts, and event specials.</p>
        </div>
        <form className="flex flex-col gap-4 rounded-[1.8rem] bg-white p-6 shadow-soft dark:bg-[#1d1915]">
          <input type="email" placeholder="Enter your email" className="w-full rounded-full border border-bakery/10 bg-cream px-5 py-3 text-sm outline-none dark:border-slate-700 dark:bg-[#171412] dark:text-cream" />
          <button type="submit" className="rounded-full bg-bakery px-6 py-3 text-sm font-semibold text-cream transition hover:bg-[#30221b]">Subscribe</button>
        </form>
      </div>
    </section>

    <section className="grid gap-10 rounded-[2rem] bg-white p-8 shadow-soft dark:bg-[#1f1a16] lg:grid-cols-[1fr_0.65fr]">
      <div className="space-y-6">
        <h2 className="text-3xl font-semibold text-bakery dark:text-cream">Contact & Location</h2>
        <p className="text-sm text-bakery/75 dark:text-slate-300">Send us a message, follow us on socials, or visit our bakery for a sweet experience.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[1.8rem] bg-cream p-6 dark:bg-[#2b2018]">
            <p className="text-sm font-semibold text-bakery dark:text-cream">Contact</p>
            <p className="mt-3 text-sm text-bakery/75 dark:text-slate-300">hello@sweetovenbakery.com</p>
            <p className="mt-1 text-sm text-bakery/75 dark:text-slate-300">+1 234 567 890</p>
          </div>
          <div className="rounded-[1.8rem] bg-cream p-6 dark:bg-[#2b2018]">
            <p className="text-sm font-semibold text-bakery dark:text-cream">Location</p>
            <p className="mt-3 text-sm text-bakery/75 dark:text-slate-300">123 Sweet Street, Dessert City</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-bakery/75 dark:text-slate-300">
          <a href="#" className="font-semibold text-bakery dark:text-cream">Instagram</a>
          <a href="#" className="font-semibold text-bakery dark:text-cream">Facebook</a>
          <a href="#" className="font-semibold text-bakery dark:text-cream">Pinterest</a>
        </div>
      </div>
      <div className="overflow-hidden rounded-[1.8rem] bg-slate-100 dark:bg-[#14100d]">
        <iframe title="Google Map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.1399639933836!2d-122.4194150846822!3d37.77492927975937!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c2e94f4e7%3A0x9b97b48dfa731b17!2sSweet%20Oven%20Bakery!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" className="h-full w-full min-h-[320px] border-0" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </section>
  </div>
  );
};

export default Home;
