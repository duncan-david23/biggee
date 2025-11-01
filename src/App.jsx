// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import LuxuryLanding from './components/LuxuryLanding';
import ListingPage from './components/ListingPage';
import PropertyDetail from './components/PropertyDetail';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<LuxuryLanding />} />
            <Route path="/listings" element={<ListingPage />} />
            <Route path="/property/:id" element={<PropertyDetail />} />
          </Routes>
        </AnimatePresence>
        <Footer />
      </div>
    </Router>
  );
}

export default App;