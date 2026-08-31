import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Collections', href: '/collections' },
    { name: 'Products', href: '/products' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <>
      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-100%);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .slide-down {
          animation: slideDown 0.3s ease-out;
        }
        
        .fade-in {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>

      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-neutral-200/50 shadow-sm' 
          : 'bg-white/80 backdrop-blur-sm'
      }`}>
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="#" className="group">
                <h1 className="text-2xl md:text-3xl font-extralight text-neutral-900 tracking-tight">
                  Print<span className="font-light text-neutral-600">Mandu</span>
                </h1>
                <div className="w-0 h-px bg-neutral-400 group-hover:w-full transition-all duration-300 mt-1"></div>
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-12">
              {navLinks.map((link, index) => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  exact={link.href === '/'}
                  className={({ isActive }) => 
                    `group relative text-sm font-light transition-colors duration-300 ${
                      isActive 
                        ? 'font-bold text-neutral-900' 
                        : 'text-neutral-700 hover:text-neutral-900'
                    }`
                  }
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {link.name}
                  <div className="absolute -bottom-2 left-0 w-0 h-px bg-neutral-900 group-hover:w-full transition-all duration-300"></div>
                </NavLink>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-6">
              {/* Search */}
              <div className="relative">
                <button
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className="p-2 text-neutral-600 hover:text-neutral-900 transition-colors duration-300"
                >
                  <Search size={20} />
                </button>
                
                {isSearchOpen && (
                  <div className="absolute right-0 top-full mt-4 w-80 slide-down">
                    <div className="bg-white border border-neutral-200 rounded-none shadow-lg overflow-hidden">
                      <input
                        type="text"
                        placeholder="Search collections..."
                        className="w-full px-6 py-4 text-sm font-light border-none outline-none focus:ring-0"
                        autoFocus
                      />
                      <div className="px-6 py-3 bg-neutral-50 border-t border-neutral-100">
                        <p className="text-xs font-light text-neutral-500 tracking-wide">
                          Press enter to search
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Contact Info */}
              <div className="hidden xl:flex items-center space-x-4 pl-6 border-l border-neutral-200">
                <div className="text-right">
                  <p className="text-xs font-light text-neutral-500 tracking-wide">Call Us</p>
                  <p className="text-sm font-light text-neutral-700">984-1434711</p>
                </div>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-neutral-600 hover:text-neutral-900 transition-colors duration-300"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-neutral-200 bg-white/95 backdrop-blur-md slide-down">
            <div className="container mx-auto px-6 py-8">
              <nav className="space-y-6">
                {navLinks.map((link, index) => (
                  <NavLink
                    key={link.name}
                    to={link.href}
                    exact={link.href === '/'}
                    className={({ isActive }) => 
                      `block text-lg font-light transition-colors duration-300 fade-in ${
                        isActive 
                          ? 'font-bold text-neutral-900' 
                          : 'text-neutral-700 hover:text-neutral-900'
                      }`
                    }
                    style={{ animationDelay: `${index * 0.1}s` }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </NavLink>
                ))}
              </nav>
              
              {/* Mobile Search */}
              <div className="mt-8 pt-8 border-t border-neutral-200">
                <input
                  type="text"
                  placeholder="Search collections..."
                  className="w-full px-0 py-3 text-sm font-light border-none border-b border-neutral-200 outline-none focus:border-neutral-400 bg-transparent"
                />
              </div>

              {/* Mobile Contact */}
              <div className="mt-8 pt-8 border-t border-neutral-200">
                <div className="space-y-2">
                  <p className="text-xs font-light text-neutral-500 tracking-wide uppercase">Contact</p>
                  <p className="text-sm font-light text-neutral-700">984-1434711</p>
                  <p className="text-sm font-light text-neutral-700">printmandu@outlook.com</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Spacer to prevent content from going under fixed header */}
      <div className="h-20"></div>
    </>
  );
};

export default Header;