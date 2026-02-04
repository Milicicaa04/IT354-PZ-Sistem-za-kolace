import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';
import MyOrdersPage from './pages/MyOrdersPage';
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  const location = useLocation();

  return (
    <div className="app-container">
      <Navbar />
      <div className="content-wrap">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/ponuda" element={<ShopPage />} />
            <Route path="/login" element={<LoginPage />} />
            
            <Route path="/admin" element={
              <ProtectedRoute roleRequired="admin">
                <AdminPage />
              </ProtectedRoute>
            } />

            <Route path="/moje-narudzbine" element={
              <ProtectedRoute>
                <MyOrdersPage />
              </ProtectedRoute>
            } />
          </Routes>
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  );
};

export default App;