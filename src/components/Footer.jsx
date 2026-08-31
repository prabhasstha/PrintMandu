import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Collections', href: '#collections' },
    { name: 'Custom Printing', href: '#services' },
    { name: 'Size Guide', href: '#guide' },
    { name: 'Care Instructions', href: '#care' }
  ];

  const services = [
    'Custom T-Shirt Printing',
    'Bulk Order Discounts',
    'Design Consultation',
    'Express Delivery',
    'Corporate Branding'
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Facebook, href: '#', name: 'Facebook' },
    { icon: Twitter, href: '#', name: 'Twitter' }
  ];

  return (
    <footer className="bg-neutral-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 via-neutral-900 to-black"></div>
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)
            `,
            backgroundSize: '40px 40px'
          }}
        ></div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
            
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="mb-8">
                <h2 className="text-3xl font-extralight text-white tracking-tight mb-4">
                  Print<span className="font-light text-neutral-400">Mandu</span>
                </h2>
                <div className="w-16 h-px bg-neutral-600 mb-6"></div>
                <p className="text-sm font-light text-neutral-300 leading-relaxed">
                  Crafting premium custom apparel with attention to detail and sustainable practices. 
                  Your vision, our expertise.
                </p>
              </div>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 border border-neutral-700 flex items-center justify-center hover:border-neutral-500 hover:bg-neutral-800 transition-all duration-300 group"
                    aria-label={social.name}
                  >
                    <social.icon size={18} className="text-neutral-400 group-hover:text-white transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-light text-white mb-8 tracking-wide">Quick Links</h3>
              <ul className="space-y-4">
                {quickLinks.map((link, index) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm font-light text-neutral-300 hover:text-white transition-colors duration-300 group flex items-center"
                    >
                      <span>{link.name}</span>
                      <div className="w-0 h-px bg-neutral-500 ml-2 group-hover:w-4 transition-all duration-300"></div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-light text-white mb-8 tracking-wide">Our Services</h3>
              <ul className="space-y-4">
                {services.map((service, index) => (
                  <li key={service} className="text-sm font-light text-neutral-300">
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-light text-white mb-8 tracking-wide">Get in Touch</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin size={18} className="text-neutral-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-light text-neutral-300 leading-relaxed">
                      Sankata, New Road<br />
                      Kathmandu, Nepal
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Phone size={18} className="text-neutral-400 flex-shrink-0" />
                  <a 
                    href="tel:9841434711" 
                    className="text-sm font-light text-neutral-300 hover:text-white transition-colors duration-300"
                  >
                    984-1434711
                  </a>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Mail size={18} className="text-neutral-400 flex-shrink-0" />
                  <a 
                    href="mailto:printmandu@outlook.com" 
                    className="text-sm font-light text-neutral-300 hover:text-white transition-colors duration-300"
                  >
                    printmandu@outlook.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service Highlights Bar */}
        <div className="border-t border-neutral-800">
          <div className="container mx-auto px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center lg:text-left">
              <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-4">
                <div className="w-8 h-8 border border-neutral-700 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-light text-neutral-400">✓</span>
                </div>
                <div>
                  <h4 className="text-sm font-light text-white mb-1">Premium Quality</h4>
                  <p className="text-xs font-light text-neutral-400">High-grade materials only</p>
                </div>
              </div>
              
              <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-4">
                <div className="w-8 h-8 border border-neutral-700 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-light text-neutral-400">⚡</span>
                </div>
                <div>
                  <h4 className="text-sm font-light text-white mb-1">Fast Turnaround</h4>
                  <p className="text-xs font-light text-neutral-400">Quick delivery guaranteed</p>
                </div>
              </div>
              
              <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-4">
                <div className="w-8 h-8 border border-neutral-700 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-light text-neutral-400">🎨</span>
                </div>
                <div>
                  <h4 className="text-sm font-light text-white mb-1">Custom Designs</h4>
                  <p className="text-xs font-light text-neutral-400">Bring your vision to life</p>
                </div>
              </div>
              
              <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-4">
                <div className="w-8 h-8 border border-neutral-700 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-light text-neutral-400">🌱</span>
                </div>
                <div>
                  <h4 className="text-sm font-light text-white mb-1">Eco-Friendly</h4>
                  <p className="text-xs font-light text-neutral-400">Sustainable printing methods</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800">
          <div className="container mx-auto px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-8">
                <p className="text-xs font-light text-neutral-500">
                  © 2024 PrintMandu. All rights reserved.
                </p>
                <div className="hidden md:flex items-center space-x-4">
                  <div className="w-4 h-px bg-neutral-700"></div>
                  <span className="text-xs font-light text-neutral-600">Crafted in Nepal</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <a href="#" className="text-xs font-light text-neutral-500 hover:text-neutral-300 transition-colors duration-300">
                  Privacy Policy
                </a>
                <a href="#" className="text-xs font-light text-neutral-500 hover:text-neutral-300 transition-colors duration-300">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;