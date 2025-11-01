// components/PropertyDetail.js
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';

const PropertyDetail = () => {
  const { id } = useParams();
  const [currentImage, setCurrentImage] = useState(0);

  // Mock property data - in real app, fetch by ID
  const property = {
    id: 1,
    title: "Oceanfront Malibu Mansion",
    price: 32000000,
    location: "Malibu, California",
    type: "Luxury Mansion",
    yearBuilt: 2022,
    lotSize: "2.5 acres",
    livingArea: "15,000 sqft",
    bedrooms: 8,
    bathrooms: 12,
    garage: 6,
    description: "An architectural masterpiece offering unparalleled ocean views and luxury amenities. This exquisite property features floor-to-ceiling windows, smart home technology, and bespoke finishes throughout.",
    features: [
      "Infinity Pool", "Home Theater", "Wine Cellar", "Private Beach Access",
      "Helipad", "Spa & Sauna", "Gym", "Smart Home System"
    ],
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200",
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=1200",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200"
    ]
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleWhatsAppClick = () => {
    const message = `Hello, I'm interested in scheduling a viewing for ${property.title} at ${property.location}. Please contact me to arrange a private tour.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/233556664343?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleCallClick = () => {
    window.location.href = 'tel:+233556664343';
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <div className="min-h-screen bg-white pt-16 md:pt-20">
      {/* Image Gallery */}
      <div className="relative h-64 sm:h-80 md:h-96 lg:h-screen">
        <motion.img
          key={currentImage}
          src={property.images[currentImage]}
          alt={property.title}
          className="w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
        
        {/* Navigation Arrows - Consistent with Hero Section */}
        <button 
          onClick={prevImage}
          className="absolute left-2 sm:left-4 md:left-8 top-1/2 transform -translate-y-1/2 text-white/80 hover:text-white transition-all duration-300 group z-20"
        >
          <div className="flex items-center space-x-1 sm:space-x-2">
            <div className="w-1 sm:w-2 h-0.5 bg-white/60 group-hover:bg-white transition-all duration-300"></div>
            <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 19l-7-7 7-7" />
            </svg>
          </div>
        </button>
        
        <button 
          onClick={nextImage}
          className="absolute right-2 sm:right-4 md:right-8 top-1/2 transform -translate-y-1/2 text-white/80 hover:text-white transition-all duration-300 group z-20"
        >
          <div className="flex items-center space-x-1 sm:space-x-2">
            <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
            </svg>
            <div className="w-1 sm:w-2 h-0.5 bg-white/60 group-hover:bg-white transition-all duration-300"></div>
          </div>
        </button>

        {/* Image Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
          {property.images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-8 sm:w-12 h-0.5 transition-all duration-500 ${
                index === currentImage ? 'bg-gold' : 'bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        {/* Property Header Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 sm:p-6 md:p-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-6xl font-light mb-1 sm:mb-2 leading-tight">
              {property.title}
            </h1>
            <p className="text-sm sm:text-base md:text-xl font-light opacity-90 mb-2 sm:mb-0">
              {property.location}
            </p>
            <p className="text-lg sm:text-xl md:text-3xl font-light text-gold mt-2 sm:mt-4">
              {formatPrice(property.price)}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-3 sm:px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-4 sm:mb-6">Property Details</h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6 sm:mb-8">
                {property.description}
              </p>

              {/* Specifications */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-12">
                <div className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
                  <div className="text-xl sm:text-2xl text-gold font-light mb-1 sm:mb-2">{property.bedrooms}</div>
                  <div className="text-xs sm:text-sm text-gray-600">Bedrooms</div>
                </div>
                <div className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
                  <div className="text-xl sm:text-2xl text-gold font-light mb-1 sm:mb-2">{property.bathrooms}</div>
                  <div className="text-xs sm:text-sm text-gray-600">Bathrooms</div>
                </div>
                <div className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
                  <div className="text-xl sm:text-2xl text-gold font-light mb-1 sm:mb-2">{property.garage}</div>
                  <div className="text-xs sm:text-sm text-gray-600">Garage</div>
                </div>
                <div className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
                  <div className="text-xl sm:text-2xl text-gold font-light mb-1 sm:mb-2">{property.livingArea}</div>
                  <div className="text-xs sm:text-sm text-gray-600">Living Area</div>
                </div>
              </div>

              {/* Features */}
              <h3 className="text-xl sm:text-2xl font-light text-gray-900 mb-4 sm:mb-6">Luxury Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {property.features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    className="flex items-center space-x-2 sm:space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gold rounded-full flex-shrink-0"></div>
                    <span className="text-sm sm:text-base text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar - Contact & Actions */}
          <div className="lg:col-span-1">
            <motion.div
              className="sticky top-20 sm:top-24 bg-gray-50 p-4 sm:p-6 md:p-8 rounded-lg"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-xl sm:text-2xl font-light text-gray-900 mb-4 sm:mb-6">Schedule a Viewing</h3>
              
              {/* Action Buttons */}
              <div className="space-y-3 sm:space-y-4">
                {/* WhatsApp Button */}
                <button
                  onClick={handleWhatsAppClick}
                  className="w-full bg-green-600 text-white py-3 sm:py-4 rounded-lg font-light tracking-widest hover:bg-green-700 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893c0-3.189-1.248-6.189-3.515-8.452"/>
                  </svg>
                  <span>Schedule on WhatsApp</span>
                </button>

                {/* Call Button */}
                <button
                  onClick={handleCallClick}
                  className="w-full bg-gold text-white py-3 sm:py-4 rounded-lg font-light tracking-widest hover:bg-opacity-90 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  <span>Call Now</span>
                </button>
              </div>

              {/* Contact Info */}
              <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-200">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-2">For immediate assistance</p>
                  <p className="text-lg sm:text-xl md:text-2xl text-gold font-light">+1 (555) 123-4567</p>
                  <p className="text-xs sm:text-sm text-gray-500 mt-2">Available 24/7</p>
                </div>
              </div>

              {/* Quick Info */}
              <div className="mt-6 sm:mt-8 p-4 bg-white rounded-lg border border-gray-200">
                <h4 className="font-light text-gray-900 mb-3 text-sm sm:text-base">Property Quick Facts</h4>
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="text-gray-900">{property.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Year Built:</span>
                    <span className="text-gray-900">{property.yearBuilt}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lot Size:</span>
                    <span className="text-gray-900">{property.lotSize}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;