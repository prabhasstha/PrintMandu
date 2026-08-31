import React, { useState } from "react";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here (e.g., API call)
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
  };

  const ContactCard = ({ icon, title, details, delay = 0 }) => (
    <div
      className="text-center group"
      style={{
        animation: `fadeInUp 0.6s ease-out ${delay}s both`,
      }}
    >
      <div className="w-20 h-20 mx-auto mb-6 border border-neutral-300 flex items-center justify-center group-hover:border-neutral-500 transition-colors duration-300">
        <div className="text-2xl group-hover:scale-110 transition-transform duration-300">{icon}</div>
      </div>
      <h3 className="text-lg font-light text-neutral-800 mb-4 tracking-wide">{title}</h3>
      <div className="space-y-2">
        {details.map((detail, index) => (
          <p key={index} className="text-sm font-light text-neutral-600">{detail}</p>
        ))}
      </div>
    </div>
  );

  const ServiceCard = ({ title, description, items, delay = 0 }) => (
    <div
      className="bg-white p-8 border border-neutral-200 group hover:border-neutral-300 transition-colors duration-300"
      style={{
        animation: `fadeInUp 0.6s ease-out ${delay}s both`,
      }}
    >
      <h3 className="text-xl font-light text-neutral-800 mb-4 tracking-wide">{title}</h3>
      <p className="text-sm font-light text-neutral-600 mb-6 leading-relaxed">{description}</p>
      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className="w-1 h-1 bg-neutral-400 rounded-full"></div>
            <span className="text-sm font-light text-neutral-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const FAQItem = ({ question, answer, delay = 0 }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div
        className="border-b border-neutral-200 pb-6 mb-6"
        style={{
          animation: `fadeInUp 0.6s ease-out ${delay}s both`,
        }}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full text-left flex items-center justify-between group"
        >
          <h3 className="text-lg font-light text-neutral-800 tracking-wide group-hover:text-neutral-900 transition-colors duration-200">
            {question}
          </h3>
          <div
            className={`w-6 h-6 flex items-center justify-center transition-transform duration-300 ${
              isOpen ? "rotate-45" : ""
            }`}
          >
            <div className="w-3 h-px bg-neutral-600"></div>
            <div className="w-px h-3 bg-neutral-600 absolute"></div>
          </div>
        </button>
        <div
          className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 mt-4" : "max-h-0"}`}
        >
          <p className="text-sm font-light text-neutral-600 leading-relaxed">{answer}</p>
        </div>
      </div>
    );
  };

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
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
        }

        .floating {
          animation: float 6s ease-in-out infinite;
        }

        .grain::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: radial-gradient(
            circle at 1px 1px,
            rgba(0, 0, 0, 0.02) 1px,
            transparent 0
          );
          background-size: 20px 20px;
          pointer-events: none;
        }
      `}</style>

      {/* Hero Section */}
      <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden grain">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-50 to-white"></div>
        <div className="relative z-10 container mx-auto px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <div
              className="mb-12"
              style={{ animation: "fadeInUp 1s ease-out 0.3s both" }}
            >
              <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
              <p className="text-xs font-light text-neutral-500 tracking-[0.3em] uppercase">
                Get In Touch
              </p>
            </div>

            <h1
              className="text-6xl md:text-8xl font-extralight mb-12 text-neutral-900 tracking-tighter leading-none"
              style={{ animation: "fadeInUp 1s ease-out 0.5s both" }}
            >
              Contact<br />
              <span className="font-thin text-neutral-700">Us</span>
            </h1>

            <p
              className="text-lg font-light text-neutral-600 mb-8 max-w-2xl mx-auto leading-relaxed"
              style={{ animation: "fadeInUp 1s ease-out 0.7s both" }}
            >
              Ready to bring your ideas to life? We're here to help you create something extraordinary.
              Let's discuss your printing needs.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-3xl font-extralight text-neutral-900 tracking-tight mb-8">
              Reach Out
            </h2>
            <p className="text-neutral-600 font-light max-w-lg mx-auto">
              Multiple ways to connect with our team
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <ContactCard
              icon="📍"
              title="Visit Our Studio"
              details={[
                "Sankata, New Road",
                "Kathmandu, Nepal",
                "Open: 9 AM - 7 PM",
                "Sunday - Friday",
              ]}
              delay={0.1}
            />
            <ContactCard
              icon="📞"
              title="Call or Text"
              details={[
                "984-1434711",
                "Available 24/7",
                "WhatsApp friendly",
                "Quick response guaranteed",
              ]}
              delay={0.2}
            />
            <ContactCard
              icon="✉️"
              title="Email Us"
              details={[
                "printmandu@outlook.com",
                "Response within 2 hours",
                "Attach design files",
                "Get instant quotes",
              ]}
              delay={0.3}
            />
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="py-32 bg-neutral-50">
        <div className="container mx-auto px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
              <h2 className="text-3xl font-extralight text-neutral-900 tracking-tight mb-6">
                Start Your Project
              </h2>
              <p className="text-neutral-600 font-light">
                Tell us about your printing needs and we'll get back to you with a custom quote
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="block text-sm font-light text-neutral-700 mb-3 tracking-wide">
                    Full Name *
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-0 py-4 bg-transparent border-0 border-b border-neutral-300 focus:border-neutral-600 focus:outline-none text-neutral-900 font-light transition-colors duration-300"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div>
                  <div className="block text-sm font-light text-neutral-700 mb-3 tracking-wide">
                    Email Address *
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-0 py-4 bg-transparent border-0 border-b border-neutral-300 focus:border-neutral-600 focus:outline-none text-neutral-900 font-light transition-colors duration-300"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>
              <div>
                <div className="block text-sm font-light text-neutral-700 mb-3 tracking-wide">
                  Phone Number
                </div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-0 py-4 bg-transparent border-0 border-b border-neutral-300 focus:border-neutral-600 focus:outline-none text-neutral-900 font-light transition-colors duration-300"
                  placeholder="Enter your phone number"
                />
              </div>
              <div>
                <div className="block text-sm font-light text-neutral-700 mb-3 tracking-wide">
                  Service Interested In
                </div>
                <input
                  type="text"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full px-0 py-4 bg-transparent border-0 border-b border-neutral-300 focus:border-neutral-600 focus:outline-none text-neutral-900 font-light transition-colors duration-300"
                  placeholder="e.g., Custom Apparel, Bulk Orders"
                />
              </div>
              <div>
                <div className="block text-sm font-light text-neutral-700 mb-3 tracking-wide">
                  Message
                </div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-0 py-4 bg-transparent border-0 border-b border-neutral-300 focus:border-neutral-600 focus:outline-none text-neutral-900 font-light transition-colors duration-300 h-24 resize-none"
                  placeholder="Describe your project or requirements"
                />
              </div>
              <button
                type="submit"
                className="mt-8 px-8 py-3 bg-neutral-900 text-white font-light rounded hover:bg-neutral-800 transition-colors duration-300"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Our Services */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-3xl font-extralight text-neutral-900 tracking-tight mb-8">
              What We Offer
            </h2>
            <p className="text-neutral-600 font-light max-w-lg mx-auto">
              Comprehensive printing solutions for every need
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <ServiceCard
              title="Custom Apparel"
              description="High-quality clothing printing with lasting results"
              items={[
                "T-shirts & Tank Tops",
                "Hoodies & Sweatshirts",
                "Track Suits & Sportswear",
                "Caps & Accessories",
              ]}
              delay={0.1}
            />
            <ServiceCard
              title="Promotional Items"
              description="Brand your business with memorable printed products"
              items={[
                "Ceramic Mugs",
                "Water Bottles",
                "Tote Bags",
                "Corporate Gifts",
              ]}
              delay={0.2}
            />
            <ServiceCard
              title="Home & Lifestyle"
              description="Personalize your space with custom home decor"
              items={[
                "Cushion Covers",
                "Rock Slate Engravings",
                "Wall Art",
                "Photo Prints",
              ]}
              delay={0.3}
            />
            <ServiceCard
              title="Bulk Orders"
              description="Large volume printing with competitive pricing"
              items={[
                "Event Merchandise",
                "Team Uniforms",
                "Company Swag",
                "Wholesale Rates",
              ]}
              delay={0.4}
            />
            <ServiceCard
              title="Design Services"
              description="Professional design support for your projects"
              items={[
                "Logo Creation",
                "Layout Design",
                "Color Consultation",
                "File Preparation",
              ]}
              delay={0.5}
            />
            <ServiceCard
              title="Rush Orders"
              description="Fast turnaround for urgent printing needs"
              items={[
                "Same-day Printing",
                "Express Delivery",
                "Priority Processing",
                "Emergency Service",
              ]}
              delay={0.6}
            />
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-32 bg-neutral-50">
        <div className="container mx-auto px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-20">
              <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
              <h2 className="text-3xl font-extralight text-neutral-900 tracking-tight mb-8">
                Common Questions
              </h2>
              <p className="text-neutral-600 font-light">
                Quick answers to help you get started
              </p>
            </div>

            <div className="space-y-6">
              <FAQItem
                question="What file formats do you accept for designs?"
                answer="We accept most common formats including PNG, JPG, PDF, AI, PSD, and SVG. For best results, we recommend high-resolution files (300 DPI minimum). If you need help with file preparation, our design team can assist you."
                delay={0.1}
              />
              <FAQItem
                question="How long does it take to complete an order?"
                answer="Standard orders typically take 3-5 business days. Rush orders can be completed within 24-48 hours for an additional fee. Large bulk orders may require 7-10 days depending on quantity and complexity."
                delay={0.2}
              />
              <FAQItem
                question="Do you offer design services?"
                answer="Yes! Our experienced design team can create custom designs from scratch or help refine your existing ideas. Design services are available for an additional fee, and we'll work with you until you're completely satisfied."
                delay={0.3}
              />
              <FAQItem
                question="What is your minimum order quantity?"
                answer="We accept orders of any size - from a single item to thousands of pieces. There's no minimum order requirement, making us perfect for both personal projects and large corporate orders."
                delay={0.4}
              />
              <FAQItem
                question="Can I see a sample before placing a large order?"
                answer="Absolutely! We recommend ordering a sample for large quantities or new designs. Samples help ensure you're completely happy with colors, materials, and print quality before committing to a larger order."
                delay={0.5}
              />
              <FAQItem
                question="Do you provide delivery services?"
                answer="Yes, we offer delivery throughout Kathmandu valley. For areas outside the valley, we can arrange courier services. Local delivery is usually free for orders above a certain amount."
                delay={0.6}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Location & Hours */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-7xl mx-auto items-center">
            <div className="space-y-8">
              <div>
                <div className="w-12 h-px bg-neutral-400 mb-8"></div>
                <h3 className="text-4xl font-extralight tracking-tight mb-6 text-neutral-900">
                  Visit Our Studio
                </h3>
                <p className="text-lg font-light text-neutral-600 leading-relaxed mb-8">
                  Located in the heart of Kathmandu, our studio is equipped with state-of-the-art printing
                  equipment and a team ready to bring your ideas to life. Drop by to see our work in person
                  and discuss your project face-to-face.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-neutral-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-light text-neutral-800 mb-1">Address</h4>
                    <p className="text-sm font-light text-neutral-600">
                      Sankata, New Road, Kathmandu, Nepal
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-neutral-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-light text-neutral-800 mb-1">Business Hours</h4>
                    <p className="text-sm font-light text-neutral-600">Sunday - Friday: 9:00 AM - 7:00 PM</p>
                    <p className="text-sm font-light text-neutral-600">Saturday: Closed</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-neutral-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-light text-neutral-800 mb-1">Contact</h4>
                    <p className="text-sm font-light text-neutral-600">Phone: 984-1434711</p>
                    <p className="text-sm font-light text-neutral-600">Email: printmandu@outlook.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden">
              <div className="aspect-square bg-neutral-100 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto border border-neutral-300 flex items-center justify-center">
                    <span className="text-2xl">🗺️</span>
                  </div>
                  <h4 className="text-lg font-light text-neutral-700">Interactive Map</h4>
                  <p className="text-sm font-light text-neutral-600 max-w-xs">
                    Find us easily in the bustling New Road area of Kathmandu
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="py-32 bg-neutral-900 text-white">
        <div className="container mx-auto px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="w-12 h-px bg-neutral-600 mx-auto mb-12"></div>
            <h2 className="text-4xl md:text-6xl font-extralight mb-8 tracking-tight">
              Let's Create Together
            </h2>
            <p className="text-lg font-light text-neutral-300 leading-relaxed mb-12">
              Your ideas deserve to be printed with excellence. Whether it's a single piece or a thousand,
              we're here to make it happen with precision and care.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="w-8 h-px bg-neutral-600"></div>
              <span className="text-xs font-light tracking-[0.2em] uppercase text-neutral-500">
                PrintMandu • Kathmandu
              </span>
              <div className="w-8 h-px bg-neutral-600"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;