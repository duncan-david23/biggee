// components/ListingPage.js
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const ListingPage = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [filters, setFilters] = useState({
    location: '',
    priceRange: [0, 100000000],
    bedrooms: '',
    type: ''
  });
  const [sortBy, setSortBy] = useState('price_high');

  // Mock data - in real app, this would come from an API
  useEffect(() => {
    const mockProperties = [
      {
        id: 1,
        title: "Oceanfront Malibu Mansion",
        price: 32000000,
        location: "Malibu, CA",
        type: "mansion",
        bedrooms: 8,
        bathrooms: 12,
        sqft: 15000,
        image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800",
        featured: true
      },
      {
        id: 2,
        title: "Manhattan Penthouse",
        price: 45000000,
        location: "New York, NY",
        type: "penthouse",
        bedrooms: 6,
        bathrooms: 8,
        sqft: 8000,
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
        featured: true
      },
      // Add more properties...
    ];
    setProperties(mockProperties);
    setFilteredProperties(mockProperties);
  }, []);

  const applyFilters = () => {
    let filtered = properties.filter(property => {
      return (
        (!filters.location || property.location.includes(filters.location)) &&
        property.price >= filters.priceRange[0] &&
        property.price <= filters.priceRange[1] &&
        (!filters.bedrooms || property.bedrooms >= parseInt(filters.bedrooms)) &&
        (!filters.type || property.type === filters.type)
      );
    });

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price_high':
          return b.price - a.price;
        case 'price_low':
          return a.price - b.price;
        case 'sqft_high':
          return b.sqft - a.sqft;
        default:
          return 0;
      }
    });

    setFilteredProperties(filtered);
  };

  useEffect(() => {
    applyFilters();
  }, [filters, sortBy, properties]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-light text-gray-900 mb-4">EXCLUSIVE PROPERTIES</h1>
          <p className="text-gray-600 text-lg font-light">Discover your dream residence</p>
        </motion.div>

        {/* Filters */}
        <motion.div 
          className="bg-white p-6 rounded-lg shadow-lg mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                placeholder="Any location"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                value={filters.location}
                onChange={(e) => setFilters({...filters, location: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                value={filters.bedrooms}
                onChange={(e) => setFilters({...filters, bedrooms: e.target.value})}
              >
                <option value="">Any</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
                <option value="5">5+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                value={filters.type}
                onChange={(e) => setFilters({...filters, type: e.target.value})}
              >
                <option value="">Any</option>
                <option value="mansion">Mansion</option>
                <option value="penthouse">Penthouse</option>
                <option value="villa">Villa</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="price_high">Price: High to Low</option>
                <option value="price_low">Price: Low to High</option>
                <option value="sqft_high">Largest First</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Properties Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          <AnimatePresence>
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={property.image} 
                    alt={property.title}
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {property.featured && (
                    <div className="absolute top-4 right-4 bg-gold text-white px-3 py-1 text-xs font-light tracking-widest">
                      FEATURED
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black opacity-10 group-hover:opacity-10 transition-all duration-500"></div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-light text-gray-900">{property.title}</h3>
                    <span className="text-gold font-semibold text-lg">
                      {formatPrice(property.price)}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4">{property.location}</p>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <span>{property.bedrooms} beds</span>
                    <span>{property.bathrooms} baths</span>
                    <span>{property.sqft.toLocaleString()} sqft</span>
                  </div>

                  <Link 
                    to={`/property/${property.id}`}
                    className="inline-flex items-center text-gray-900 font-light tracking-widest text-sm hover:text-gold transition-colors duration-300"
                  >
                    VIEW DETAILS
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProperties.length === 0 && (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-gray-500 text-lg">No properties found matching your criteria.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ListingPage;