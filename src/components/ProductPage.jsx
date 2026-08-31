import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { allProducts } from './productsData';

function ProductListingPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSort, setSelectedSort] = useState('Featured');
  const navigate = useNavigate();

  const categories = ['All', 'Tees', 'Hoodies', 'Shirts', 'Outerwear', 'Sweaters'];
  const sortOptions = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Newest'];

  const filteredProducts = selectedCategory === 'All'
    ? allProducts
    : allProducts.filter(product => product.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (selectedSort) {
      case 'Price: Low to High':
        return a.price - b.price;
      case 'Price: High to Low':
        return b.price - a.price;
      case 'Newest':
        return b.isNew - a.isNew;
      default:
        return 0;
    }
  });

  const handleProductClick = (productId) => {
    navigate(`/products/${productId}`);
  };

  const ProductCard = ({ product, delay = 0 }) => (
    <div
      className="group cursor-pointer"
      style={{
        animation: `fadeInUp 0.8s ease-out ${delay}s both`
      }}
      onClick={() => handleProductClick(product.id)}
    >
      <div className="relative overflow-hidden mb-6">
        <div className="aspect-[4/5] overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
          />
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500"></div>

        {/* New Badge */}
        {product.isNew && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1">
            <span className="text-xs font-light tracking-wide uppercase text-neutral-800">New</span>
          </div>
        )}

        {/* Quick View on Hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="bg-white/95 backdrop-blur-sm px-6 py-2 text-sm font-light tracking-wide uppercase text-neutral-800">
            View Details
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-light text-neutral-700 tracking-wide uppercase">{product.title}</h3>
          <p className="text-xs font-light text-neutral-500 mt-1">{product.description}</p>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-neutral-900 font-light">${product.price}</span>
          <div className="w-6 h-px bg-neutral-300 group-hover:w-12 transition-all duration-300"></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .grain::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            radial-gradient(circle at 1px 1px, rgba(0,0,0,0.02) 1px, transparent 0);
          background-size: 20px 20px;
          pointer-events: none;
        }
      `}</style>

      {/* Header Section */}
      <div className="relative py-32 bg-gradient-to-b from-neutral-50 to-white grain">
        <div className="container mx-auto px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <div
              className="mb-12"
              style={{ animation: 'fadeInUp 1s ease-out 0.2s both' }}
            >
              <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
              <p className="text-xs font-light text-neutral-500 tracking-[0.3em] uppercase">Our Collection</p>
            </div>
            
            <h1
              className="text-5xl md:text-7xl font-extralight mb-8 text-neutral-900 tracking-tighter leading-none"
              style={{ animation: 'fadeInUp 1s ease-out 0.4s both' }}
            >
              All Products
            </h1>
            
            <p
              className="text-lg font-light text-neutral-600 max-w-xl mx-auto leading-relaxed"
              style={{ animation: 'fadeInUp 1s ease-out 0.6s both' }}
            >
              Thoughtfully designed essentials for the modern minimalist. Each piece crafted with intention and built to last.
            </p>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="py-12 bg-white sticky top-0 z-20 border-b border-neutral-100">
        <div className="container mx-auto px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-sm font-light tracking-wide transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-600 hover:text-neutral-900 border border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort and Results Count */}
            <div className="flex items-center gap-6">
              <span className="text-sm font-light text-neutral-500">
                {sortedProducts.length} product{sortedProducts.length !== 1 ? 's' : ''}
              </span>
              
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="text-sm font-light text-neutral-700 bg-transparent border border-neutral-200 px-3 py-2 focus:outline-none focus:border-neutral-400"
              >
                {sortOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-8">
          {sortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-12 max-w-8xl mx-auto">
              {sortedProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  delay={index * 0.05}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
              <h3 className="text-2xl font-extralight text-neutral-600 mb-4">No products found</h3>
              <p className="text-neutral-500 font-light">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>

      {/* Category Showcase */}
      <div className="py-32 bg-neutral-50">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-4xl font-extralight text-neutral-900 tracking-tight mb-6">Shop by Category</h2>
            <p className="text-neutral-600 font-light">Discover our carefully curated collections</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { name: 'Tees', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop&crop=center', count: 5 },
              { name: 'Hoodies', image: 'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=300&h=300&fit=crop&crop=center', count: 3 },
              { name: 'Shirts', image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=300&h=300&fit=crop&crop=center', count: 2 },
              { name: 'Outerwear', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=300&fit=crop&crop=center', count: 1 }
            ].map((category, index) => (
              <div
                key={category.name}
                className="group cursor-pointer relative overflow-hidden aspect-square"
                style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both` }}
                onClick={() => setSelectedCategory(category.name)}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-500"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <h3 className="text-xl font-light tracking-wide mb-2">{category.name}</h3>
                  <p className="text-xs font-light opacity-80">{category.count} item{category.count !== 1 ? 's' : ''}</p>
                  <div className="w-8 h-px bg-white/70 mt-3 group-hover:w-16 transition-all duration-400"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Signup */}
      <div className="py-32 bg-neutral-900 text-white">
        <div className="container mx-auto px-8 text-center">
          <div className="max-w-xl mx-auto">
            <div className="w-12 h-px bg-neutral-600 mx-auto mb-12"></div>
            <h2 className="text-3xl md:text-4xl font-extralight mb-8 tracking-tight">Stay Updated</h2>
            <p className="text-lg font-light text-neutral-300 leading-relaxed mb-12">
              Be the first to know about new arrivals and exclusive offers
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-transparent border border-neutral-600 text-white placeholder-neutral-400 font-light focus:outline-none focus:border-neutral-400 transition-colors"
              />
              <button className="px-8 py-3 bg-white text-neutral-900 font-light tracking-wide uppercase hover:bg-neutral-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Philosophy Footer */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-12"></div>
            <h2 className="text-2xl md:text-3xl font-extralight mb-8 tracking-tight text-neutral-900">
              Quality Over Quantity
            </h2>
            <p className="text-lg font-light text-neutral-600 leading-relaxed mb-12">
              Every piece in our collection is designed with intention, crafted with care,
              and built to become a cherished part of your wardrobe for years to come.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="w-8 h-px bg-neutral-400"></div>
              <span className="text-xs font-light tracking-[0.2em] uppercase text-neutral-500">Since 2024</span>
              <div className="w-8 h-px bg-neutral-400"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductListingPage;