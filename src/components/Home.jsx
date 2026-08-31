import React from 'react';

function HomePage() {
  const ProductCard = ({ image, title, price, delay = 0 }) => (
    <div 
      className="group cursor-pointer"
      style={{
        animation: `fadeInUp 0.8s ease-out ${delay}s both`
      }}
    >
      <div className="relative overflow-hidden mb-6">
        <div className="aspect-square overflow-hidden">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" 
          />
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500"></div>
      </div>
      <div className="space-y-2">
        <h3 className="text-sm font-light text-neutral-700 tracking-wide uppercase">{title}</h3>
        <div className="flex items-center justify-between">
          <span className="text-neutral-900 font-light">${price}</span>
          <div className="w-6 h-px bg-neutral-300 group-hover:w-12 transition-all duration-300"></div>
        </div>
      </div>
    </div>
  );

  const LargeProductCard = ({ image, title, price, description, delay = 0 }) => (
    <div 
      className="group cursor-pointer"
      style={{
        animation: `fadeInUp 0.8s ease-out ${delay}s both`
      }}
    >
      <div className="relative overflow-hidden mb-8">
        <div className="aspect-[3/4] overflow-hidden">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105" 
          />
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500"></div>
      </div>
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-light text-neutral-800 tracking-wide mb-2">{title}</h3>
          <p className="text-sm font-light text-neutral-600 leading-relaxed">{description}</p>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xl font-light text-neutral-900">${price}</span>
          <div className="w-8 h-px bg-neutral-300 group-hover:w-16 transition-all duration-300"></div>
        </div>
      </div>
    </div>
  );

  const CollectionCard = ({ title, subtitle, image, count, delay = 0 }) => (
    <div 
      className="group cursor-pointer relative overflow-hidden"
      style={{
        animation: `fadeInUp 0.8s ease-out ${delay}s both`
      }}
    >
      <div className="relative h-[80vh] overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-700"></div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-12 bg-gradient-to-t from-black/40 to-transparent">
        <div className="text-white">
          <p className="text-xs font-light tracking-[0.2em] uppercase mb-2 opacity-80">{subtitle} • {count} pieces</p>
          <h3 className="text-4xl font-extralight tracking-tight mb-4">{title}</h3>
          <div className="w-8 h-px bg-white/60 group-hover:w-20 transition-all duration-500"></div>
        </div>
      </div>
    </div>
  );

  const CategoryCard = ({ image, title, delay = 0 }) => (
    <div 
      className="group cursor-pointer relative overflow-hidden"
      style={{
        animation: `fadeInUp 0.6s ease-out ${delay}s both`
      }}
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-500"></div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white">
          <h3 className="text-2xl font-light tracking-wide">{title}</h3>
          <div className="w-12 h-px bg-white/70 mx-auto mt-3 group-hover:w-20 transition-all duration-400"></div>
        </div>
      </div>
    </div>
  );

  const FeatureCard = ({ icon, title, description, delay = 0 }) => (
    <div 
      className="text-center group"
      style={{
        animation: `fadeInUp 0.6s ease-out ${delay}s both`
      }}
    >
      <div className="w-16 h-16 mx-auto mb-6 border border-neutral-300 flex items-center justify-center group-hover:border-neutral-500 transition-colors duration-300">
        <div className="text-neutral-600 group-hover:text-neutral-800 transition-colors duration-300">{icon}</div>
      </div>
      <h3 className="text-lg font-light text-neutral-800 mb-3 tracking-wide">{title}</h3>
      <p className="text-sm font-light text-neutral-600 leading-relaxed">{description}</p>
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
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        
        .floating {
          animation: float 6s ease-in-out infinite;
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

      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden grain">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-50 to-white"></div>
        <div className="relative z-10 container mx-auto px-8 text-center">
          <div className="max-w-5xl mx-auto">
            <div 
              className="mb-12"
              style={{ animation: 'fadeInUp 1s ease-out 0.3s both' }}
            >
              <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
              <p className="text-xs font-light text-neutral-500 tracking-[0.3em] uppercase">Timeless Design</p>
            </div>
            
            <h1 
              className="text-7xl md:text-9xl font-extralight mb-12 text-neutral-900 tracking-tighter leading-none"
              style={{ animation: 'fadeInUp 1s ease-out 0.5s both' }}
            >
              Pure<br/>
              <span className="font-thin text-neutral-700">Form</span>
            </h1>
            
            <p 
              className="text-lg font-light text-neutral-600 mb-16 max-w-xl mx-auto leading-relaxed"
              style={{ animation: 'fadeInUp 1s ease-out 0.7s both' }}
            >
              Where minimalism meets craftsmanship. Each piece tells a story of intentional design and enduring quality.
            </p>
          </div>
        </div>
      </div>

      {/* Categories Overview */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-3xl font-extralight text-neutral-900 tracking-tight">Browse by Category</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <CategoryCard 
              title="Tees" 
              image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&crop=center"
              delay={0.1}
            />
            <CategoryCard 
              title="Hoodies" 
              image="https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=400&fit=crop&crop=center"
              delay={0.2}
            />
            <CategoryCard 
              title="Shirts" 
              image="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=400&h=400&fit=crop&crop=center"
              delay={0.3}
            />
            <CategoryCard 
              title="Outerwear" 
              image="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop&crop=center"
              delay={0.4}
            />
          </div>
        </div>
      </div>

      {/* Featured Collections */}
      <div className="py-32 bg-neutral-50">
        <div className="container mx-auto px-8">
          <div className="text-center mb-24">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 
              className="text-4xl md:text-6xl font-extralight text-neutral-900 tracking-tight mb-6"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.2s both' }}
            >
              Collections
            </h2>
            <p 
              className="text-neutral-600 font-light max-w-md mx-auto"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.4s both' }}
            >
              Curated essentials for the modern minimalist
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            <CollectionCard 
              title="Core Essentials" 
              subtitle="Everyday Collection"
              count="12"
              image="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&h=1200&fit=crop&crop=center"
              delay={0.3}
            />
            <CollectionCard 
              title="Elevated Basics" 
              subtitle="Premium Series"
              count="8"
              image="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=1200&fit=crop&crop=center"
              delay={0.5}
            />
          </div>
        </div>
      </div>

      {/* New Arrivals */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8">
          <div className="text-center mb-24">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 
              className="text-4xl md:text-6xl font-extralight text-neutral-900 mb-8 tracking-tight"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.2s both' }}
            >
              New Arrivals
            </h2>
            <p 
              className="text-neutral-600 font-light max-w-lg mx-auto"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.4s both' }}
            >
              Fresh additions to our carefully curated selection
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
            <ProductCard 
              image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&crop=center" 
              title="Essential Tee" 
              price="68"
              delay={0.1}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=400&fit=crop&crop=center" 
              title="Minimal Hoodie" 
              price="148"
              delay={0.2}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=400&h=400&fit=crop&crop=center" 
              title="Pure Shirt" 
              price="98"
              delay={0.3}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=400&fit=crop&crop=center" 
              title="Classic Tee" 
              price="78"
              delay={0.4}
            />
          </div>
        </div>
      </div>

      {/* Featured Product Spotlight */}
      <div className="py-32 bg-neutral-900">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-7xl mx-auto items-center">
            <div 
              className="relative overflow-hidden"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.3s both' }}
            >
              <img 
                src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&h=1000&fit=crop&crop=center" 
                alt="Featured Product" 
                className="w-full h-[70vh] object-cover"
              />
            </div>
            <div 
              className="text-white space-y-8"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.5s both' }}
            >
              <div>
                <div className="w-12 h-px bg-neutral-600 mb-8"></div>
                <p className="text-xs font-light tracking-[0.2em] uppercase text-neutral-400 mb-4">Product Spotlight</p>
                <h3 className="text-4xl font-extralight tracking-tight mb-6">Signature Oversized Tee</h3>
                <p className="text-lg font-light text-neutral-300 leading-relaxed mb-8">
                  Crafted from premium organic cotton with a relaxed fit that embodies effortless style. 
                  The perfect balance of comfort and sophistication.
                </p>
              </div>
              <div className="flex items-center space-x-8">
                <span className="text-2xl font-light">$89</span>
                <div className="w-16 h-px bg-neutral-600"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Best Sellers */}
      <div className="py-32 bg-neutral-50">
        <div className="container mx-auto px-8">
          <div className="text-center mb-24">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-4xl md:text-6xl font-extralight text-neutral-900 tracking-tight mb-6">
              Best Sellers
            </h2>
            <p className="text-neutral-600 font-light max-w-lg mx-auto">
              Our most loved pieces, chosen by our community
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 max-w-6xl mx-auto">
            <LargeProductCard 
              image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=600&fit=crop&crop=center" 
              title="Heritage Tee" 
              price="72"
              description="Timeless design meets modern comfort in this essential piece"
              delay={0.1}
            />
            <LargeProductCard 
              image="https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=600&fit=crop&crop=center" 
              title="Comfort Hoodie" 
              price="156"
              description="Ultra-soft brushed cotton interior with a perfectly relaxed silhouette"
              delay={0.2}
            />
            <LargeProductCard 
              image="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=400&h=600&fit=crop&crop=center" 
              title="Classic Button-Up" 
              price="118"
              description="Clean lines and premium materials define this wardrobe staple"
              delay={0.3}
            />
          </div>
        </div>
      </div>

      {/* Seasonal Collection */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8">
          <div className="text-center mb-24">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-4xl md:text-6xl font-extralight text-neutral-900 tracking-tight mb-6">
              Autumn/Winter 2024
            </h2>
            <p className="text-neutral-600 font-light max-w-lg mx-auto">
              Elevated comfort for the cooler months ahead
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            <ProductCard 
              image="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop&crop=center" 
              title="Wool Blend Coat" 
              price="298"
              delay={0.1}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center" 
              title="Cashmere Sweater" 
              price="188"
              delay={0.2}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1564557287817-3785e38ec1f5?w=400&h=400&fit=crop&crop=center" 
              title="Thermal Henley" 
              price="86"
              delay={0.3}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=400&fit=crop&crop=center" 
              title="Fleece Hoodie" 
              price="128"
              delay={0.4}
            />
          </div>
        </div>
      </div>

      {/* Brand Values */}
      <div className="py-32 bg-neutral-100">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-3xl font-extralight text-neutral-900 tracking-tight mb-8">Our Commitment</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <FeatureCard 
              icon="🌱"
              title="Sustainable Materials" 
              description="Ethically sourced fabrics and eco-conscious production methods"
              delay={0.1}
            />
            <FeatureCard 
              icon="✂️"
              title="Timeless Craftsmanship" 
              description="Each piece is designed and constructed to last for years to come"
              delay={0.2}
            />
            <FeatureCard 
              icon="📐"
              title="Minimal Design" 
              description="Clean lines and purposeful details that transcend fleeting trends"
              delay={0.3}
            />
          </div>
        </div>
      </div>

      {/* Editorial Section */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-7xl mx-auto items-center">
            <div className="space-y-8">
              <div>
                <div className="w-12 h-px bg-neutral-400 mb-8"></div>
                <p className="text-xs font-light tracking-[0.2em] uppercase text-neutral-500 mb-4">Editorial</p>
                <h3 className="text-4xl font-extralight tracking-tight mb-6 text-neutral-900">
                  The Art of Intentional Living
                </h3>
                <p className="text-lg font-light text-neutral-600 leading-relaxed mb-8">
                  In a world of excess, we choose restraint. Our philosophy centers on the belief that 
                  true luxury lies not in abundance, but in the careful curation of meaningful pieces 
                  that enhance rather than overwhelm.
                </p>
                <div className="w-16 h-px bg-neutral-300"></div>
              </div>
            </div>
            <div className="relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&h=1000&fit=crop&crop=center" 
                alt="Editorial" 
                className="w-full h-[60vh] object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Philosophy Section */}
      <div className="py-32 bg-neutral-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900"></div>
        <div className="container mx-auto px-8 text-center relative z-10">
          <div className="max-w-2xl mx-auto">
            <div className="w-12 h-px bg-neutral-600 mx-auto mb-12"></div>
            <h2 className="text-3xl md:text-5xl font-extralight mb-12 tracking-tight">Less, but Better</h2>
            <p className="text-lg font-light text-neutral-300 leading-relaxed mb-16">
              We create pieces that transcend trends, focusing on timeless design, 
              exceptional materials, and meticulous craftsmanship. Every item in our collection 
              serves a purpose and tells a story.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="w-8 h-px bg-neutral-600"></div>
              <span className="text-xs font-light tracking-[0.2em] uppercase text-neutral-500">Since 2024</span>
              <div className="w-8 h-px bg-neutral-600"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;