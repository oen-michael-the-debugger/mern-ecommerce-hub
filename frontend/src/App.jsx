import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

// Page Components
import LandingPage from './pages/LandingPage';
import CategoryPage from './pages/CategoryPage';
import Dashboard from './pages/Dashboard';
import VendorDashboard from './pages/VendorDashboard';
import Checkout from './pages/Checkout';
import SellerHub from './pages/SellerHub';
import ExploreStores from './pages/ExploreStores';
import Marketplace from './pages/Marketplace';
import StoreRoom from './pages/StoreRoom';
import ProductDetails from './pages/ProductDetails';

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-blue-100 selection:text-blue-600">
      {/* Global Navigation - Always Visible */}
      <Navbar />

      {/* Shopping Cart Sidebar - Controlled by Zustand */}
      <CartDrawer />

      {/* Main Content Area with Page Transitions */}
      <main className="grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/store/:storeName" element={<StoreRoom />} />
            <Route
              path="/category/:categoryName"
              element={<CategoryPage />}
            />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/seller-hub" element={<SellerHub />} />
            <Route path="/explore-stores" element={<ExploreStores />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/vendor-analytics" element={<VendorDashboard />} />
            <Route element={<Checkout />} path="/checkout" />
            {/* Fallback Route */}
            <Route path="*" element={
              <div className="pt-40 text-center">
                <h1 className="text-4xl font-black">404 - Page Not Found</h1>
                <p className="text-slate-500 mt-4">The gadget you're looking for is in another hub.</p>
              </div>
            } />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Global Footer - Always Visible */}
      <Footer />
    </div>
  );
}

export default App;