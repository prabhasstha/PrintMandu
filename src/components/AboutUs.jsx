import React from 'react';

function AboutPage() {
  const ServiceCard = ({ icon, title, description, delay = 0 }) => (
    <div 
      className="text-center group"
      style={{
        animation: `fadeInUp 0.6s ease-out ${delay}s both`
      }}
    >
      <div className="w-20 h-20 mx-auto mb-6 border border-neutral-300 flex items-center justify-center group-hover:border-neutral-500 transition-colors duration-300">
        <div className="text-2xl group-hover:scale-110 transition-transform duration-300">{icon}</div>
      </div>
      <h3 className="text-lg font-light text-neutral-800 mb-3 tracking-wide">{title}</h3>
      <p className="text-sm font-light text-neutral-600 leading-relaxed">{description}</p>
    </div>
  );

  const ProductCard = ({ image, title, description, delay = 0 }) => (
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
      <div className="space-y-3">
        <h3 className="text-base font-light text-neutral-800 tracking-wide">{title}</h3>
        <p className="text-sm font-light text-neutral-600 leading-relaxed">{description}</p>
        <div className="w-6 h-px bg-neutral-300 group-hover:w-12 transition-all duration-300"></div>
      </div>
    </div>
  );

  const ValueCard = ({ number, title, description, delay = 0 }) => (
    <div 
      className="text-center"
      style={{
        animation: `fadeInUp 0.6s ease-out ${delay}s both`
      }}
    >
      <div className="text-3xl font-extralight text-neutral-800 mb-4">{number}</div>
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
          <div className="max-w-4xl mx-auto">
            <div 
              className="mb-12"
              style={{ animation: 'fadeInUp 1s ease-out 0.3s both' }}
            >
              <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
              <p className="text-xs font-light text-neutral-500 tracking-[0.3em] uppercase">Printing Excellence</p>
            </div>
            
            <h1 
              className="text-6xl md:text-8xl font-extralight mb-12 text-neutral-900 tracking-tighter leading-none"
              style={{ animation: 'fadeInUp 1s ease-out 0.5s both' }}
            >
              Print<br/>
              <span className="font-thin text-neutral-700">Mandu</span>
            </h1>
            
            <p 
              className="text-lg font-light text-neutral-600 mb-8 max-w-2xl mx-auto leading-relaxed"
              style={{ animation: 'fadeInUp 1s ease-out 0.7s both' }}
            >
              Where creativity meets craftsmanship. We transform your ideas into beautifully printed realities, 
              one piece at a time.
            </p>

            <div 
              className="text-sm font-light text-neutral-500 space-y-2"
              style={{ animation: 'fadeInUp 1s ease-out 0.9s both' }}
            >
              <p>📍 Sankata, New Road, Kathmandu, Nepal</p>
              <p>📞 984-1434711 • ✉️ printmandu@outlook.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Our Story */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-7xl mx-auto items-center">
            <div className="space-y-8">
              <div>
                <div className="w-12 h-px bg-neutral-400 mb-8"></div>
                <p className="text-xs font-light tracking-[0.2em] uppercase text-neutral-500 mb-4">Our Story</p>
                <h2 className="text-4xl font-extralight tracking-tight mb-6 text-neutral-900">
                  Crafting Memories Through Print
                </h2>
                <p className="text-lg font-light text-neutral-600 leading-relaxed mb-6">
                  Founded in the heart of Kathmandu, PrintMandu began with a simple vision: to bring 
                  personal expression to life through exceptional printing services. What started as 
                  a small workshop has grown into Nepal's trusted partner for custom printing solutions.
                </p>
                <p className="text-lg font-light text-neutral-600 leading-relaxed mb-8">
                  Every day, we help individuals and businesses tell their stories through beautifully 
                  crafted printed items. From a single mug to bulk corporate orders, each piece receives 
                  the same attention to detail and commitment to quality.
                </p>
                <div className="w-16 h-px bg-neutral-300"></div>
              </div>
            </div>
            <div className="relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop&crop=center" 
                alt="Printing Workshop" 
                className="w-full h-[60vh] object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="py-32 bg-neutral-50">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-4xl font-extralight text-neutral-900 tracking-tight">Our Purpose</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-light text-neutral-800 mb-6 tracking-wide">Mission</h3>
              <p className="text-lg font-light text-neutral-600 leading-relaxed">
                To provide exceptional custom printing services that transform ordinary items into 
                meaningful keepsakes and powerful brand statements. We're committed to delivering 
                quality, creativity, and reliability in every project.
              </p>
            </div>
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-light text-neutral-800 mb-6 tracking-wide">Vision</h3>
              <p className="text-lg font-light text-neutral-600 leading-relaxed">
                To be Nepal's premier destination for custom printing, known for our innovation, 
                quality, and ability to bring any vision to life. We aspire to make personalized 
                printing accessible to everyone, everywhere.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Our Products */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8">
          <div className="text-center mb-24">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-4xl md:text-6xl font-extralight text-neutral-900 tracking-tight mb-6">
              What We Print
            </h2>
            <p className="text-neutral-600 font-light max-w-lg mx-auto">
              From everyday essentials to special gifts, we print on everything
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
            <ProductCard 
              image="https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop&crop=center" 
              title="T-Shirts" 
              description="Custom designs on premium cotton tees for any occasion"
              delay={0.1}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop&crop=center" 
              title="Mugs" 
              description="Personalized ceramic mugs perfect for gifts or branding"
              delay={0.2}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop&crop=center" 
              title="Cushion Covers" 
              description="Transform your space with custom printed home decor"
              delay={0.3}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1521369909029-2afed882baee?w=400&h=400&fit=crop&crop=center" 
              title="Caps" 
              description="Stylish headwear with your logo or design"
              delay={0.4}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=400&fit=crop&crop=center" 
              title="Track Suits" 
              description="Complete athletic wear with custom printing"
              delay={0.5}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop&crop=center" 
              title="Water Bottles" 
              description="Eco-friendly bottles with lasting custom prints"
              delay={0.6}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop&crop=center" 
              title="Rock Slates" 
              description="Unique natural stone pieces with custom engraving"
              delay={0.7}
            />
            <ProductCard 
              image="https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop&crop=center" 
              title="Gift Items" 
              description="Endless possibilities for personalized presents"
              delay={0.8}
            />
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="py-32 bg-neutral-100">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-3xl font-extralight text-neutral-900 tracking-tight mb-8">Our Values</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-6xl mx-auto">
            <ValueCard 
              number="01"
              title="Quality First" 
              description="Every print meets our highest standards before leaving our workshop"
              delay={0.1}
            />
            <ValueCard 
              number="02"
              title="Customer Focus" 
              description="Your vision drives our process, ensuring perfect results every time"
              delay={0.2}
            />
            <ValueCard 
              number="03"
              title="Innovation" 
              description="We embrace new technologies and techniques to serve you better"
              delay={0.3}
            />
            <ValueCard 
              number="04"
              title="Reliability" 
              description="Consistent quality and on-time delivery you can count on"
              delay={0.4}
            />
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-3xl font-extralight text-neutral-900 tracking-tight mb-8">Our Services</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <ServiceCard 
              icon="🎨"
              title="Custom Design" 
              description="Professional design services to bring your ideas to life with creative excellence"
              delay={0.1}
            />
            <ServiceCard 
              icon="🏭"
              title="Bulk Printing" 
              description="Large volume orders with consistent quality and competitive pricing"
              delay={0.2}
            />
            <ServiceCard 
              icon="🚚"
              title="Fast Delivery" 
              description="Quick turnaround times without compromising on quality standards"
              delay={0.3}
            />
          </div>
        </div>
      </div>

      {/* Process */}
      <div className="py-32 bg-neutral-900 text-white">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <div className="w-12 h-px bg-neutral-600 mx-auto mb-8"></div>
            <h2 className="text-3xl font-extralight tracking-tight mb-8">How We Work</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 border border-neutral-600 flex items-center justify-center">
                <span className="text-2xl font-light">1</span>
              </div>
              <h3 className="text-lg font-light mb-3 tracking-wide">Consultation</h3>
              <p className="text-sm font-light text-neutral-400">Share your vision and requirements with our team</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 border border-neutral-600 flex items-center justify-center">
                <span className="text-2xl font-light">2</span>
              </div>
              <h3 className="text-lg font-light mb-3 tracking-wide">Design</h3>
              <p className="text-sm font-light text-neutral-400">We create or refine your design for optimal printing</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 border border-neutral-600 flex items-center justify-center">
                <span className="text-2xl font-light">3</span>
              </div>
              <h3 className="text-lg font-light mb-3 tracking-wide">Production</h3>
              <p className="text-sm font-light text-neutral-400">Expert printing using premium materials and techniques</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 border border-neutral-600 flex items-center justify-center">
                <span className="text-2xl font-light">4</span>
              </div>
              <h3 className="text-lg font-light mb-3 tracking-wide">Delivery</h3>
              <p className="text-sm font-light text-neutral-400">Quality check and prompt delivery to your location</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="py-32 bg-neutral-50">
        <div className="container mx-auto px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-12"></div>
            <h2 className="text-3xl md:text-5xl font-extralight mb-8 tracking-tight text-neutral-900">Ready to Print?</h2>
            <p className="text-lg font-light text-neutral-600 leading-relaxed mb-12">
              Let's bring your ideas to life. Contact us today to discuss your printing needs 
              and discover how we can help you create something amazing.
            </p>
            <div className="space-y-4 text-neutral-700 font-light">
              <p className="flex items-center justify-center space-x-3">
                <span>📍</span>
                <span>Sankata, New Road, Kathmandu, Nepal</span>
              </p>
              <p className="flex items-center justify-center space-x-3">
                <span>📞</span>
                <span>984-1434711</span>
              </p>
              <p className="flex items-center justify-center space-x-3">
                <span>✉️</span>
                <span>printmandu@outlook.com</span>
              </p>
            </div>
            <div className="mt-12">
              <div className="flex items-center justify-center space-x-8">
                <div className="w-8 h-px bg-neutral-600"></div>
                <span className="text-xs font-light tracking-[0.2em] uppercase text-neutral-500">Printing Excellence Since Day One</span>
                <div className="w-8 h-px bg-neutral-600"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;