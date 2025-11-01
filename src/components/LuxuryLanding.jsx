// components/LuxuryLanding.js
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const LuxuryLanding = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=2000",
      title: "Epic Oceanfront Estates",
      subtitle: "Where Luxury Meets the Pacific"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000",
      title: "Urban Masterpieces",
      subtitle: "Penthouses in the Sky"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=2000",
      title: "Alpine Retreats",
      subtitle: "Mountain Luxury Redefined"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=2000",
      title: "Modern Architectural Wonders",
      subtitle: "Design Beyond Imagination"
    }
  ];

  const featuredProperties = [
    {
      id: 1,
      title: "Oceanfront Malibu Mansion",
      price: "$32,000,000",
      location: "Malibu, California",
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200",
      specs: "8 Bed • 12 Bath • 15,000 sqft"
    },
    {
      id: 2,
      title: "Manhattan Penthouse",
      price: "$45,000,000",
      location: "New York, NY",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200",
      specs: "6 Bed • 8 Bath • 8,000 sqft"
    },
    {
      id: 3,
      title: "Alpine Ski Chalet",
      price: "$28,000,000",
      location: "Aspen, Colorado",
      image: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=1200",
      specs: "10 Bed • 14 Bath • 18,000 sqft"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Hero Slider Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <AnimatePresence mode='wait'>
          <motion.div
            key={currentSlide}
            className="absolute inset-0 bg-cover bg-center bg-fixed"
            style={{
              backgroundImage: `url('${heroSlides[currentSlide].image}')`
            }}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
          />
        </AnimatePresence>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        
        {/* Slide Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-8 z-20 text-white/80 hover:text-white transition-all duration-300 group"
        >
          <div className="flex items-center space-x-2">
            <div className="w-2 h-0.5 bg-white/60 group-hover:bg-white transition-all duration-300"></div>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 19l-7-7 7-7" />
            </svg>
          </div>
        </button>
        
        <button 
          onClick={nextSlide}
          className="absolute right-8 z-20 text-white/80 hover:text-white transition-all duration-300 group"
        >
          <div className="flex items-center space-x-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
            </svg>
            <div className="w-2 h-0.5 bg-white/60 group-hover:bg-white transition-all duration-300"></div>
          </div>
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-12 h-0.5 transition-all duration-500 ${
                index === currentSlide ? 'bg-gold' : 'bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        {/* Hero Content */}
        <motion.div 
          className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {/* Big Gee Homes Logo */}
          <motion.div 
            className="flex justify-center mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <div className="flex items-center space-x-4">
              {/* Diamond Logo */}
              <div className="relative">
                <div className="w-16 h-16 transform rotate-45 relative overflow-hidden bg-gold">
                  <div className="absolute inset-2 transform rotate-45 bg-white"></div>
                  <div className="absolute top-0 left-0 w-3 h-3 bg-white bg-opacity-60"></div>
                </div>
              </div>
              
              <div className="flex flex-col text-left">
                <motion.span 
                  className="text-5xl font-light tracking-wider leading-none"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, delay: 1 }}
                >
                  BIG GEE
                </motion.span>
                <motion.span 
                  className="text-lg font-light tracking-[0.4em] leading-none mt-2 text-gold"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, delay: 1.2 }}
                >
                  HOMES
                </motion.span>
              </div>
            </div>
          </motion.div>

          <AnimatePresence mode='wait'>
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1 
                className="text-5xl md:text-7xl lg:text-8xl font-light mb-6 tracking-tight"
              >
                {heroSlides[currentSlide].title}
              </motion.h1>
              <motion.p 
                className="text-xl md:text-2xl font-light mb-12 tracking-widest text-gold"
              >
                {heroSlides[currentSlide].subtitle}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 2 }}
          >
            <Link 
              to="/listings" 
              className="group relative inline-block bg-transparent border-2 border-white text-white px-16 py-5 text-lg font-light tracking-widest overflow-hidden"
            >
              <span className="relative z-10 group-hover:text-black transition-colors duration-500">
                EXPLORE COLLECTIONS
              </span>
              <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center space-y-2">
            <span className="text-white/60 text-xs tracking-widest">SCROLL</span>
            <div className="w-6 h-10 border border-white/40 rounded-full flex justify-center">
              <div className="w-0.5 h-3 bg-white/60 rounded-full mt-2"></div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Featured Properties */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">EXCLUSIVE PORTFOLIO</h2>
            <div className="w-32 h-0.5 bg-gold mx-auto mb-4"></div>
            <p className="text-gray-600 text-lg font-light max-w-2xl mx-auto">
              Curated selection of the world's most extraordinary properties, exclusively represented by Big Gee Homes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                className="group relative overflow-hidden bg-white shadow-2xl"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={property.image} 
                    alt={property.title}
                    className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-all duration-500"></div>
                  <div className="absolute top-4 right-4 bg-gold text-white px-4 py-2 text-sm font-light tracking-widest">
                    EXCLUSIVE
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-black/60 text-white px-3 py-1 text-sm font-light">
                      BIG GEE HOMES
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-light text-gray-900 mb-3">{property.title}</h3>
                  <p className="text-gold text-xl font-light mb-3">{property.price}</p>
                  <p className="text-gray-600 text-sm mb-4 font-light">{property.location}</p>
                  <p className="text-gray-500 text-sm font-light mb-6">{property.specs}</p>
                  
                  <Link 
                    to={`/property/${property.id}`}
                    className="group inline-flex items-center text-gray-900 border-b border-transparent hover:border-gray-900 transition-all duration-300 text-sm font-light tracking-widest"
                  >
                    DISCOVER MORE
                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All CTA */}
          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link 
              to="/listings"
              className="inline-block border-2 border-gray-900 text-gray-900 px-12 py-4 text-lg font-light tracking-widest hover:bg-gray-900 hover:text-white transition-all duration-500"
            >
              VIEW COMPLETE COLLECTION
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Luxury Features */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">THE BIG GEE STANDARD</h2>
            <div className="w-24 h-0.5 bg-gold mx-auto"></div>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-16"
            initial="hidden"
            whileInView="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.3
                }
              }
            }}
          >
            {[
              { 
                icon: "📍", 
                title: "Prime Global Locations", 
                desc: "Access to the world's most coveted addresses and exclusive neighborhoods" 
              },
              { 
                icon: "⚡", 
                title: "White-Glove Service", 
                desc: "Personalized concierge service ensuring seamless transactions from start to finish" 
              },
              { 
                icon: "🔒", 
                title: "Discrete Excellence", 
                desc: "Utmost privacy and confidentiality for our distinguished clientele" 
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="text-center group"
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: { opacity: 1, y: 0 }
                }}
                whileHover={{ y: -5 }}
              >
                <div className="text-6xl mb-8 group-hover:scale-110 transition-transform duration-500">{feature.icon}</div>
                <h3 className="text-2xl font-light text-gray-900 mb-6">{feature.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LuxuryLanding;