import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import Shop from './pages/ShopPage';
import ProductDetails from './pages/ProductDetailsPage';
import Cart from './pages/CartPage';
import About from './pages/AboutPage';
import Contact from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage'; // 🌟 Soo import garee ProfilePage-ka
import Checkout from './pages/Checkout';
import { CartProvider } from "./context/CartContext"; 
import { AuthProvider } from "./context/AuthContext"; // 🌟 Hubi in AuthProvider-kuna uu halkan ku jiro
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <AuthProvider> {/* 🌟 Waxaa la hubiyay in Auth uu daboolayo dhamaan App-ka */}
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-[#FDFBF9] font-sans text-gray-900">

            <Header />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                
                {/* AUTH PAGES */}
                <Route path="/login" element={<LoginPage />} />
                
                {/* 🌟 USER PROFILE PAGE ROUTE */}
                <Route path="/profile" element={<ProfilePage />} />

                <Route path="/checkout" element={<Checkout />} />
                
                <Route path="/admin-luxaher-secure" element={<AdminPage />} />
              </Routes>
            </main>

            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;