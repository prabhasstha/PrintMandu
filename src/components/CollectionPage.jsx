import React from 'react';

function CollectionsPage() {
  const CollectionCard = ({ image, title, subtitle, count, description, delay = 0 }) => (
    <div 
      className="group cursor-pointer relative overflow-hidden"
      style={{
        animation: `fadeInUp 0.8s ease-out ${delay}s both`
      }}
    >
      <div className="relative h-[70vh] overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-700"></div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
        <div className="text-white">
          <p className="text-xs font-light tracking-[0.2em] uppercase mb-2 opacity-80">{subtitle} • {count} pieces</p>
          <h3 className="text-3xl font-extralight tracking-tight mb-3">{title}</h3>
          {description && (
            <p className="text-sm font-light opacity-90 mb-4 max-w-md">{description}</p>
          )}
          <div className="w-8 h-px bg-white/60 group-hover:w-20 transition-all duration-500"></div>
        </div>
      </div>
    </div>
  );

  const CategoryCard = ({ image, title, subtitle, delay = 0 }) => (
    <div 
      className="group cursor-pointer relative overflow-hidden"
      style={{
        animation: `fadeInUp 0.6s ease-out ${delay}s both`
      }}
    >
      <div className="relative h-80 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-all duration-500"></div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white">
          <p className="text-xs font-light tracking-[0.2em] uppercase mb-2 opacity-80">{subtitle}</p>
          <h3 className="text-2xl font-light tracking-wide">{title}</h3>
          <div className="w-12 h-px bg-white/70 mx-auto mt-3 group-hover:w-20 transition-all duration-400"></div>
        </div>
      </div>
    </div>
  );

  const ProductCard = ({ image, title, price, isNew = false, delay = 0 }) => (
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
        {isNew && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1">
            <span className="text-xs font-light tracking-wide uppercase">New</span>
          </div>
        )}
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

  const SeasonCard = ({ image, title, subtitle, description, delay = 0 }) => (
    <div 
      className="group cursor-pointer"
      style={{
        animation: `fadeInUp 0.8s ease-out ${delay}s both`
      }}
    >
      <div className="relative overflow-hidden mb-8">
        <div className="aspect-[4/3] overflow-hidden">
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
          <p className="text-xs font-light tracking-[0.2em] uppercase text-neutral-500 mb-2">{subtitle}</p>
          <h3 className="text-2xl font-light text-neutral-800 tracking-wide mb-3">{title}</h3>
          <p className="text-sm font-light text-neutral-600 leading-relaxed">{description}</p>
        </div>
        <div className="w-8 h-px bg-neutral-300 group-hover:w-16 transition-all duration-300"></div>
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
          <div className="max-w-4xl mx-auto">
            <div 
              className="mb-12"
              style={{ animation: 'fadeInUp 1s ease-out 0.3s both' }}
            >
              <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
              <p className="text-xs font-light text-neutral-500 tracking-[0.3em] uppercase">Curated Collections</p>
            </div>
            
            <h1 
              className="text-6xl md:text-8xl font-extralight mb-12 text-neutral-900 tracking-tighter leading-none"
              style={{ animation: 'fadeInUp 1s ease-out 0.5s both' }}
            >
              Our<br/>
              <span className="font-thin text-neutral-700">Collections</span>
            </h1>
            
            <p 
              className="text-lg font-light text-neutral-600 mb-8 max-w-2xl mx-auto leading-relaxed"
              style={{ animation: 'fadeInUp 1s ease-out 0.7s both' }}
            >
              Discover thoughtfully curated collections that embody timeless elegance, 
              sustainable craftsmanship, and modern minimalism.
            </p>
          </div>
        </div>
      </div>

      {/* Main Collections */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8">
          <div className="text-center mb-24">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-4xl md:text-6xl font-extralight text-neutral-900 tracking-tight mb-6">
              Signature Collections
            </h2>
            <p className="text-neutral-600 font-light max-w-lg mx-auto">
              Each collection tells a unique story of design, purpose, and craftsmanship
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto mb-16">
            <CollectionCard 
              title="Core Essentials" 
              subtitle="Everyday Collection"
              count="18"
              description="Timeless pieces designed for daily wear, crafted from premium organic materials with a focus on comfort and durability."
              image="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&h=1200&fit=crop&crop=center"
              delay={0.1}
            />
            <CollectionCard 
              title="Elevated Basics" 
              subtitle="Premium Series"
              count="12"
              description="Refined interpretations of classic silhouettes, featuring luxurious fabrics and meticulous attention to detail."
              image="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=1200&fit=crop&crop=center"
              delay={0.2}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            <CollectionCard 
              title="Minimal Loungewear" 
              subtitle="Comfort Collection"
              count="8"
              description="Effortless pieces for relaxed moments at home."
              image="https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&h=900&fit=crop&crop=center"
              delay={0.3}
            />
            <CollectionCard 
              title="Work Essentials" 
              subtitle="Professional Line"
              count="14"
              description="Sophisticated pieces for the modern professional."
              image="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=600&h=900&fit=crop&crop=center"
              delay={0.4}
            />
            <CollectionCard 
              title="Weekend Casual" 
              subtitle="Leisure Collection"
              count="10"
              description="Relaxed fits for your downtime adventures."
              image="https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&h=900&fit=crop&crop=center"
              delay={0.5}
            />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="py-32 bg-neutral-50">
        <div className="container mx-auto px-8">
          <div className="text-center mb-24">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-4xl font-extralight text-neutral-900 tracking-tight mb-6">
              Shop by Category
            </h2>
            <p className="text-neutral-600 font-light max-w-lg mx-auto">
              Explore our complete range organized by style and purpose
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <CategoryCard 
              title="Men's Collection" 
              subtitle="Classic & Contemporary"
              image="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop&crop=center"
              delay={0.1}
            />
            <CategoryCard 
              title="Women's Collection" 
              subtitle="Elegant & Versatile"
              image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop&crop=center"
              delay={0.2}
            />
            <CategoryCard 
              title="Unisex Essentials" 
              subtitle="For Everyone"
              image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop&crop=center"
              delay={0.3}
            />
            <CategoryCard 
              title="Accessories" 
              subtitle="Complete the Look"
              image="https://images.unsplash.com/photo-1521369909029-2afed882baee?w=400&h=500&fit=crop&crop=center"
              delay={0.4}
            />
          </div>
        </div>
      </div>

      {/* Seasonal Collections */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8">
          <div className="text-center mb-24">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-4xl font-extralight text-neutral-900 tracking-tight mb-6">
              Seasonal Collections
            </h2>
            <p className="text-neutral-600 font-light max-w-lg mx-auto">
              Collections that evolve with the seasons while maintaining timeless appeal
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            <SeasonCard 
              title="Autumn/Winter 2024" 
              subtitle="Current Collection"
              description="Warm textures and rich tones define this season's collection. Featuring cozy knits, structured outerwear, and versatile layering pieces designed for the cooler months."
              image="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=600&fit=crop&crop=center"
              delay={0.1}
            />
            <SeasonCard 
              title="Spring/Summer 2025" 
              subtitle="Coming Soon"
              description="Light, breathable fabrics and clean silhouettes await. This upcoming collection celebrates ease and movement with sustainable materials and effortless designs."
              image="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=600&fit=crop&crop=center"
              delay={0.2}
            />
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="py-32 bg-neutral-100">
        <div className="container mx-auto px-8">
          <div className="text-center mb-24">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-3xl font-extralight text-neutral-900 tracking-tight mb-6">
              Collection Highlights
            </h2>
            <p className="text-neutral-600 font-light max-w-lg mx-auto">
              Standout pieces from across our collections
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
            <ProductCard 
              image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&crop=center" 
              title="Signature Tee" 
              price="78"
              isNew={true}
              delay={0.1}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=400&fit=crop&crop=center" 
              title="Essential Hoodie" 
              price="158"
              delay={0.2}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=400&h=400&fit=crop&crop=center" 
              title="Classic Shirt" 
              price="128"
              delay={0.3}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop&crop=center" 
              title="Wool Coat" 
              price="298"
              isNew={true}
              delay={0.4}
            />
          </div>
        </div>
      </div>

      {/* Collection Philosophy */}
      <div className="py-32 bg-neutral-900 text-white">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-7xl mx-auto items-center">
            <div className="space-y-8">
              <div>
                <div className="w-12 h-px bg-neutral-600 mb-8"></div>
                <p className="text-xs font-light tracking-[0.2em] uppercase text-neutral-400 mb-4">Our Philosophy</p>
                <h2 className="text-4xl font-extralight tracking-tight mb-6">
                  Intentional Design
                </h2>
                <p className="text-lg font-light text-neutral-300 leading-relaxed mb-6">
                  Every collection begins with a question: What does the modern individual 
                  truly need? We design not just for style, but for purpose, longevity, 
                  and meaningful connection to the wearer's life.
                </p>
                <p className="text-lg font-light text-neutral-300 leading-relaxed mb-8">
                  Our collections evolve thoughtfully, adding only pieces that enhance 
                  and complement what came before. This is fashion as curation, not 
                  consumption.
                </p>
                <div className="w-16 h-px bg-neutral-600"></div>
              </div>
            </div>
            <div className="relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&h=1000&fit=crop&crop=center" 
                alt="Design Process" 
                className="w-full h-[60vh] object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Collection Stats */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-12"></div>
            <h2 className="text-3xl md:text-5xl font-extralight mb-16 tracking-tight text-neutral-900">
              Collections by Numbers
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="text-center">
                <div className="text-3xl font-extralight text-neutral-800 mb-4">6</div>
                <h3 className="text-lg font-light text-neutral-800 mb-3 tracking-wide">Collections</h3>
                <p className="text-sm font-light text-neutral-600">Carefully curated ranges</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-extralight text-neutral-800 mb-4">84</div>
                <h3 className="text-lg font-light text-neutral-800 mb-3 tracking-wide">Total Pieces</h3>
                <p className="text-sm font-light text-neutral-600">Across all collections</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-extralight text-neutral-800 mb-4">12</div>
                <h3 className="text-lg font-light text-neutral-800 mb-3 tracking-wide">New Arrivals</h3>
                <p className="text-sm font-light text-neutral-600">This season</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-extralight text-neutral-800 mb-4">100%</div>
                <h3 className="text-lg font-light text-neutral-800 mb-3 tracking-wide">Sustainable</h3>
                <p className="text-sm font-light text-neutral-600">Materials & production</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-32 bg-neutral-50">
        <div className="container mx-auto px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-12"></div>
            <h2 className="text-3xl md:text-5xl font-extralight mb-8 tracking-tight text-neutral-900">
              Find Your Collection
            </h2>
            <p className="text-lg font-light text-neutral-600 leading-relaxed mb-12">
              Each collection represents a different facet of modern life. 
              Discover the pieces that speak to your personal style and values.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="w-8 h-px bg-neutral-600"></div>
              <span className="text-xs font-light tracking-[0.2em] uppercase text-neutral-500">Explore & Discover</span>
              <div className="w-8 h-px bg-neutral-600"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CollectionsPage;