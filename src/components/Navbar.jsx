// components/Navbar.js
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Luxury Logo Component
  const LuxuryLogo = ({ isScrolled }) => (
    <motion.div 
      className="flex items-center space-x-3"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      {/* Logo Icon */}
      <div className="relative">
        {/* Main Diamond Shape */}
        <div className={`
          w-10 h-10 transform rotate-45 relative overflow-hidden
          ${isScrolled ? 'bg-gold' : 'bg-white'}
        `}>
          {/* Inner Diamond */}
          <div className={`
            absolute inset-1 transform rotate-45
            ${isScrolled ? 'bg-white' : 'bg-gold'}
          `}></div>
          
          {/* Shine Effect */}
          <div className="absolute top-0 left-0 w-2 h-2 bg-white bg-opacity-60"></div>
        </div>
        
        {/* Subtle Glow */}
        <div className={`
          absolute inset-0 w-10 h-10 transform rotate-45
          ${isScrolled ? 'bg-gold' : 'bg-white'} bg-opacity-20 blur-sm
        `}></div>
      </div>

      {/* Text */}
      <div className="flex flex-col">
        <motion.span 
          className={`
            text-xl font-light tracking-widest leading-none
            ${isScrolled ? 'text-gray-900' : 'text-white'}
          `}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          BIG GEE
        </motion.span>
        <motion.span 
          className={`
            text-xs font-light tracking-[0.3em] leading-none mt-1
            ${isScrolled ? 'text-gold' : 'text-gold'}
          `}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          HOMES
        </motion.span>
      </div>
    </motion.div>
  );

  return (
    <motion.nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-6'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/">
            <LuxuryLogo isScrolled={isScrolled} />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-12">
            <Link 
              to="/listings"
              className="group relative overflow-hidden border border-gold text-gold px-8 py-3 text-sm font-light tracking-widest hover:bg-gold hover:text-white transition-all duration-500"
            >
              <span className="relative z-10">VIEW PROPERTIES</span>
              <div className="absolute inset-0 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </Link>
          </div>

          {/* Mobile View Properties Button */}
          <div className="md:hidden">
            <Link 
              to="/listings"
              className="group relative overflow-hidden border px-6 py-3 text-sm font-light tracking-widest transition-all duration-500"
            >
              <span className={`
                relative z-10
                ${isScrolled 
                  ? 'text-gold group-hover:text-white' 
                  : 'text-white group-hover:text-gray-900'
                }
              `}>
                VIEW ALL
              </span>
              <div className={`
                absolute inset-0 transform scale-x-0 group-hover:scale-x-100 
                transition-transform duration-500 origin-left
                ${isScrolled ? 'bg-gold' : 'bg-white'}
              `}></div>
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;