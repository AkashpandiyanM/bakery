import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Categories from './pages/Categories';
import CategoryDetail from './pages/CategoryDetail';
import GourmetPizzasPage from './pages/GourmetPizzasPage';
import BirthdayCakesPage from './pages/BirthdayCakesPage';
import WeddingCakesPage from './pages/WeddingCakesPage';
import AnniversaryCakesPage from './pages/AnniversaryCakesPage';
import EgglessCakesPage from './pages/EgglessCakesPage';
import ChocolateCakesPage from './pages/ChocolateCakesPage';
import CupcakesPage from './pages/CupcakesPage';
import FrenchPastriesPage from './pages/FrenchPastriesPage';
import DiwaliOffersPage from './pages/DiwaliOffersPage';
import ChristmasSpecialPage from './pages/ChristmasSpecialPage';
import ValentinesOffersPage from './pages/ValentinesOffersPage';
import HeartShapeCakePage from './pages/HeartShapeCakePage';
import RoseBouquetPage from './pages/RoseBouquetPage';
import ChocolateGiftBoxPage from './pages/ChocolateGiftBoxPage';
import ValentinesGreetingCardsPage from './pages/ValentinesGreetingCardsPage';
import LoveGreetingCardOfferPage from './pages/LoveGreetingCardOfferPage';
import LoveGreetingCardDiscountPage from './pages/LoveGreetingCardDiscountPage';
import FreePremiumEnvelopePage from './pages/FreePremiumEnvelopePage';
import NewYearOffersPage from './pages/NewYearOffersPage';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Offers from './pages/Offers';
import Blog from './pages/Blog';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import PlaceOrder from './pages/PlaceOrder';
import OrderSuccess from './pages/OrderSuccess';
import MyOrders from './pages/MyOrders';
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts';
import AdminOrders from './pages/AdminOrders';
import AdminUserNotifications from './pages/AdminUserNotifications';
import AdminLoginActivity from './pages/AdminLoginActivity';
import AuthLayout from './components/AuthLayout';
import Header from './components/Header';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

function App() {
  return (
    <div className="min-h-screen bg-cream text-bakery transition-colors duration-500 overflow-x-hidden">
      <Header />
      <ThemeToggle />
      <main className="px-4 py-8 md:px-10 lg:px-20">
        <Routes>
          {/* ── Public Routes ── */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/categories/:slug" element={<CategoryDetail />} />
          <Route path="/birthday-cakes" element={<BirthdayCakesPage />} />
          <Route path="/wedding-cakes" element={<WeddingCakesPage />} />
          <Route path="/anniversary-cakes" element={<AnniversaryCakesPage />} />
          <Route path="/eggless-cakes" element={<EgglessCakesPage />} />
          <Route path="/chocolate-cakes" element={<ChocolateCakesPage />} />
          <Route path="/cupcakes" element={<CupcakesPage />} />
          <Route path="/french-pastries" element={<FrenchPastriesPage />} />
          <Route path="/diwali-offers" element={<DiwaliOffersPage />} />
          <Route path="/christmas-special" element={<ChristmasSpecialPage />} />
          <Route path="/valentines-offers" element={<ValentinesOffersPage />} />
          <Route path="/heart-shape-cake" element={<HeartShapeCakePage />} />
          <Route path="/rose-bouquet" element={<RoseBouquetPage />} />
          <Route path="/chocolate-gift-box" element={<ChocolateGiftBoxPage />} />
          <Route path="/valentines-greeting-cards" element={<ValentinesGreetingCardsPage />} />
          <Route path="/love-greeting-card-offer" element={<LoveGreetingCardOfferPage />} />
          <Route path="/love-greeting-card-discount" element={<LoveGreetingCardDiscountPage />} />
          <Route path="/free-premium-envelope" element={<FreePremiumEnvelopePage />} />
          <Route path="/new-year-offers" element={<NewYearOffersPage />} />
          <Route path="/gourmet-pizzas" element={<GourmetPizzasPage />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />

          {/* ── Auth Routes (full-page, outside main header layout) ── */}
          <Route path="/auth/*" element={<AuthLayout />} />

          {/* ── Protected User Routes ── */}
          <Route
            path="/place-order"
            element={
              <ProtectedRoute>
                <PlaceOrder />
              </ProtectedRoute>
            }
          />
          <Route
            path="/order-success/:id"
            element={
              <ProtectedRoute>
                <OrderSuccess />
              </ProtectedRoute>
            }
          />
          <Route
            path="/order-success"
            element={
              <ProtectedRoute>
                <OrderSuccess />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-orders"
            element={
              <ProtectedRoute>
                <MyOrders />
              </ProtectedRoute>
            }
          />

          {/* ── Admin Routes ── */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/login-activity"
            element={
              <AdminRoute>
                <AdminLoginActivity />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/notifications"
            element={
              <AdminRoute>
                <AdminUserNotifications />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/products"
            element={
              <AdminRoute>
                <AdminProducts />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/orders"
            element={
              <AdminRoute>
                <AdminOrders />
              </AdminRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
