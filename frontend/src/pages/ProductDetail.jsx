import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaShoppingBag, FaBolt } from 'react-icons/fa';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setProduct(res.data)).catch(console.error);
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
    setToastMessage(`Added ${product.name} to Cart! 🛒`);
    setTimeout(() => setToastMessage(''), 2500);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart(product);
    if (!isAuthenticated) {
      navigate('/auth/login', { state: { from: { pathname: '/place-order' } } });
    } else {
      navigate('/place-order');
    }
  };

  if (!product) return <div className="p-12 text-center text-lg font-bold">Loading product details...</div>;

  return (
    <section className="space-y-10 rounded-[2rem] bg-white p-8 shadow-soft dark:bg-[#1f1a16] relative">
      {toastMessage && (
        <div className="fixed top-24 right-8 z-50 rounded-2xl bg-amber-500 px-6 py-3 font-extrabold text-white shadow-2xl animate-bounce">
          {toastMessage}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {product.images?.map((image) => (
              <img key={image.url} src={image.url} alt={product.name} className="h-64 w-full rounded-[1.8rem] object-cover" />
            ))}
          </div>
        </div>
        <div className="rounded-[2rem] bg-cream p-8 shadow-soft dark:bg-[#2b2018]">
          <h1 className="text-4xl font-extrabold text-bakery dark:text-cream">{product.name}</h1>
          <p className="mt-3 text-sm text-bakery/70 dark:text-slate-300">{product.description}</p>
          <div className="mt-6 space-y-4 text-sm text-bakery/75 dark:text-slate-300">
            <div className="flex justify-between"><span>Price</span><span className="font-extrabold text-amber-600 text-lg">₹{product.price}</span></div>
            <div className="flex justify-between"><span>Stock</span><span className="font-bold">{product.stock} available</span></div>
            <div className="flex justify-between"><span>Rating</span><span className="font-bold text-amber-500">★ {product.rating ? product.rating.toFixed(1) : '5.0'}</span></div>
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button
              onClick={handleAddToCart}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-bakery px-6 py-3.5 text-sm font-bold text-cream transition hover:bg-[#30221b] shadow-lg"
            >
              <FaShoppingBag /> Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3.5 text-sm font-extrabold text-white transition hover:scale-105 shadow-lg"
            >
              <FaBolt /> Buy Now
            </button>
          </div>
        </div>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-[1.8rem] bg-white p-8 shadow-soft dark:bg-[#1d1915]">
          <h2 className="text-xl font-semibold text-bakery dark:text-cream">Ingredients</h2>
          <ul className="mt-4 space-y-2 text-sm text-bakery/75 dark:text-slate-300">
            {product.ingredients?.map((ingredient) => (
              <li key={ingredient}>• {ingredient}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.8rem] bg-white p-8 shadow-soft dark:bg-[#1d1915]">
          <h2 className="text-xl font-semibold text-bakery dark:text-cream">Reviews</h2>
          <p className="mt-4 text-sm text-bakery/75 dark:text-slate-300">Customers love this cake — leave a rating and comment after purchase.</p>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
