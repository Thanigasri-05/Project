import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Header from './components/common/Header';
import SubHeader from './components/common/SubHeader';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import ProductPage from './pages/ProductPage';
import WishlistPage from './pages/WishlistPage';
import CartPage from './pages/CartPage';
import ShippingPage from './pages/ShippingPage';
import PlaceOrderPage from './pages/PlaceOrderPage';
import MyOrdersPage from './pages/MyOrdersPage';
import DealsPage from './pages/DealsPage';
import SellPage from './pages/SellPage';
import CustomerServicePage from './pages/CustomerServicePage';
import ProfilePage from './pages/ProfilePage';
import ContactPage from './pages/ContactPage';
import ProtectedRoute from './components/common/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <Router>
            <div className="flex flex-col min-h-screen bg-gray-50">
              <Header />
              <SubHeader />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/product/:id" element={<ProductPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/wishlist" element={<WishlistPage />} />
                  <Route path="/deals" element={<DealsPage />} />
                  <Route path="/sell" element={<SellPage />} />
                  <Route path="/customer-service" element={<CustomerServicePage />} />
                  <Route path="/contact" element={<ContactPage />} />

                  {/* Protected Routes */}
                  <Route element={<ProtectedRoute />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/shipping" element={<ShippingPage />} />
                    <Route path="/placeorder" element={<PlaceOrderPage />} />
                    <Route path="/myorders" element={<MyOrdersPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                  </Route>
                </Routes>
              </main>

              <footer className="bg-gray-900 text-white py-12 mt-auto">
                <div className="container mx-auto px-4 text-center">
                  <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter">MEEZON<span className="text-blue-600">FLIP</span></h3>
                  <p className="text-gray-400 mb-8 max-w-md mx-auto">
                    A premium shopping destination for the modern lifestyle.
                  </p>
                  <div className="flex justify-center gap-8 mb-8 text-sm font-bold uppercase tracking-widest">
                    <a href="/" className="hover:text-blue-400 transition-colors">Home</a>
                    <a href="/cart" className="hover:text-blue-400 transition-colors">Cart</a>
                    <a href="/login" className="hover:text-blue-400 transition-colors">Account</a>
                  </div>
                  <div className="border-t border-gray-800 pt-8 text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">
                    &copy; {new Date().getFullYear()} MEEZONFLIPSHOP. Built with excellence.
                  </div>
                </div>
              </footer>
            </div>
          </Router>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
