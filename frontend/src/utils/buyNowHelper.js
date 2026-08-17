export const executeBuyNow = (product, navigate, isAuthenticated, options = {}) => {
  if (!product) return;

  const buyItem = {
    _id: product._id || product.id || `custom-${Date.now()}`,
    product: product._id || product.id,
    name: options.name || product.name || 'Bakery Product',
    price: options.price || product.price || product.salePrice || 0,
    originalPrice: product.originalPrice || product.price || 0,
    image: product.image || product.images?.[0]?.url || product.images?.[0] || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    category: product.category || options.category || 'General',
    size: options.size || options.selectedWeight || options.weight || product.weights?.[0] || 'Standard',
    flavor: options.flavor || options.variant || 'Standard',
    quantity: options.quantity || 1,
    customization: options.customization || options.specialInstruction || '',
  };

  // Persist direct buy item to sessionStorage
  sessionStorage.setItem('directBuyItem', JSON.stringify(buyItem));
  window.dispatchEvent(new Event('directBuyItemUpdated'));

  // Navigate to Place Order directly or Login with return state
  if (isAuthenticated) {
    navigate('/place-order');
  } else {
    navigate('/auth/login', { state: { from: { pathname: '/place-order' } } });
  }
};
