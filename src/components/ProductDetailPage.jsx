import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { allProducts } from './productsData';

function ProductDetailPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const product = allProducts.find(p => p.id === parseInt(productId));
  
  // Fallback if product not found
  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-extralight text-neutral-900 mb-4">Product Not Found</h2>
          <p className="text-neutral-600 font-light mb-8">The product you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/products')}
            className="px-6 py-2 text-sm font-light text-neutral-900 border border-neutral-200 hover:border-neutral-400 transition-all duration-300"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');

  // Generate product images (using the main image with variations for simplicity)
  const productImages = [
    product.image,
    `${product.image}&brightness=0.8`,
    `${product.image}&brightness=1.2`,
    `${product.image}&contrast=1.1`
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3)
    .map(p => ({
      image: p.image,
      title: p.title,
      price: p.price
    }));

  const ProductCard = ({ image, title, price, delay = 0, id }) => (
    <div
      className="group cursor-pointer"
      style={{
        animation: `fadeInUp 0.8s ease-out ${delay}s both`
      }}
      onClick={() => navigate(`/products/${id}`)}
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

      {/* Breadcrumb */}
      <div className="pt-24 pb-8 bg-white">
        <div className="container mx-auto px-8">
          <div className="text-xs font-light text-neutral-500 tracking-wide">
            <span
              className="hover:text-neutral-700 cursor-pointer transition-colors"
              onClick={() => navigate('/')}
            >
              Home
            </span>
            <span className="mx-3">/</span>
            <span
              className="hover:text-neutral-700 cursor-pointer transition-colors"
              onClick={() => navigate('/products')}
            >
              {product.category}
            </span>
            <span className="mx-3">/</span>
            <span className="text-neutral-700">{product.title}</span>
          </div>
        </div>
      </div>

      {/* Product Detail */}
      <div className="pb-24">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
            
            {/* Product Images */}
            <div className="space-y-6">
              {/* Main Image */}
              <div
                className="relative overflow-hidden aspect-[4/5]"
                style={{ animation: 'fadeIn 0.8s ease-out 0.2s both' }}
              >
                <img
                  src={productImages[selectedImage]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Thumbnail Images */}
              <div
                className="grid grid-cols-4 gap-4"
                style={{ animation: 'fadeInUp 0.6s ease-out 0.4s both' }}
              >
                {productImages.map((image, index) => (
                  <div
                    key={index}
                    className={`aspect-square overflow-hidden cursor-pointer border-2 transition-all duration-300 ${
                      selectedImage === index ? 'border-neutral-400' : 'border-transparent hover:border-neutral-200'
                    }`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img
                      src={image}
                      alt={`View ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div
                className="space-y-6"
                style={{ animation: 'fadeInUp 0.8s ease-out 0.3s both' }}
              >
                <div>
                  <div className="w-12 h-px bg-neutral-400 mb-6"></div>
                  <p className="text-xs font-light tracking-[0.2em] uppercase text-neutral-500 mb-4">
                    {product.category} Collection
                  </p>
                  <h1 className="text-4xl md:text-5xl font-extralight tracking-tight text-neutral-900 mb-6">
                    {product.title}
                  </h1>
                  <div className="text-2xl font-light text-neutral-900 mb-8">${product.price}</div>
                </div>

                <div className="space-y-6">
                  <p className="text-lg font-light text-neutral-600 leading-relaxed">
                    {product.description}. Crafted with premium materials for a comfortable and lasting fit.
                  </p>
                  
                  <div className="w-16 h-px bg-neutral-300"></div>
                </div>
              </div>

              {/* Size Selection */}
              <div
                className="space-y-4"
                style={{ animation: 'fadeInUp 0.8s ease-out 0.5s both' }}
              >
                <h3 className="text-lg font-light text-neutral-800 tracking-wide">Size</h3>
                <div className="grid grid-cols-6 gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`h-12 border font-light text-sm tracking-wide transition-all duration-300 ${
                        selectedSize === size
                          ? 'border-neutral-800 bg-neutral-800 text-white'
                          : 'border-neutral-300 text-neutral-700 hover:border-neutral-500'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Features */}
              <div
                className="space-y-6"
                style={{ animation: 'fadeInUp 0.8s ease-out 0.7s both' }}
              >
                <div className="w-16 h-px bg-neutral-300"></div>
                <div className="space-y-4">
                  <h3 className="text-lg font-light text-neutral-800 tracking-wide">Details</h3>
                  <ul className="space-y-3 text-sm font-light text-neutral-600">
                    <li>• Premium {product.category.toLowerCase()} fabric</li>
                    <li>• Pre-washed for minimal shrinkage</li>
                    <li>• Classic design elements</li>
                    <li>• Comfortable, relaxed fit</li>
                    <li>• Durable stitching</li>
                    <li>• Machine washable</li>
                  </ul>
                </div>
              </div>

              {/* Care Instructions */}
              <div
                className="space-y-6"
                style={{ animation: 'fadeInUp 0.8s ease-out 0.9s both' }}
              >
                <div className="w-16 h-px bg-neutral-300"></div>
                <div className="space-y-4">
                  <h3 className="text-lg font-light text-neutral-800 tracking-wide">Care</h3>
                  <div className="text-sm font-light text-neutral-600 space-y-2">
                    <p>Machine wash cold with like colors</p>
                    <p>Tumble dry low or hang to dry</p>
                    <p>Iron on low heat if needed</p>
                    <p>Do not bleach or dry clean</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Size Guide */}
      <div className="py-24 bg-neutral-50">
        <div className="container mx-auto px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
              <h2 className="text-3xl font-extralight text-neutral-900 tracking-tight mb-6">Size Guide</h2>
              <p className="text-neutral-600 font-light">All measurements in inches</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-light">
                <thead>
                  <tr className="border-b border-neutral-200">
                    <th className="text-left py-4 font-light text-neutral-800">Size</th>
                    <th className="text-left py-4 font-light text-neutral-800">Chest</th>
                    <th className="text-left py-4 font-light text-neutral-800">Length</th>
                    <th className="text-left py-4 font-light text-neutral-800">Shoulder</th>
                    <th className="text-left py-4 font-light text-neutral-800">Sleeve</th>
                  </tr>
                </thead>
                <tbody className="text-neutral-600">
                  <tr className="border-b border-neutral-100">
                    <td className="py-4">XS</td>
                    <td className="py-4">34</td>
                    <td className="py-4">26</td>
                    <td className="py-4">15.5</td>
                    <td className="py-4">8</td>
                  </tr>
                  <tr className="border-b border-neutral-100">
                    <td className="py-4">S</td>
                    <td className="py-4">36</td>
                    <td className="py-4">27</td>
                    <td className="py-4">16.5</td>
                    <td className="py-4">8.5</td>
                  </tr>
                  <tr className="border-b border-neutral-100">
                    <td className="py-4">M</td>
                    <td className="py-4">40</td>
                    <td className="py-4">28</td>
                    <td className="py-4">17.5</td>
                    <td className="py-4">9</td>
                  </tr>
                  <tr className="border-b border-neutral-100">
                    <td className="py-4">L</td>
                    <td className="py-4">44</td>
                    <td className="py-4">29</td>
                    <td className="py-4">18.5</td>
                    <td className="py-4">9.5</td>
                  </tr>
                  <tr className="border-b border-neutral-100">
                    <td className="py-4">XL</td>
                    <td className="py-4">48</td>
                    <td className="py-4">30</td>
                    <td className="py-4">19.5</td>
                    <td className="py-4">10</td>
                  </tr>
                  <tr>
                    <td className="py-4">XXL</td>
                    <td className="py-4">52</td>
                    <td className="py-4">31</td>
                    <td className="py-4">20.5</td>
                    <td className="py-4">10.5</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Material Story */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-7xl mx-auto items-center">
            <div className="space-y-8">
              <div>
                <div className="w-12 h-px bg-neutral-400 mb-8"></div>
                <p className="text-xs font-light tracking-[0.2em] uppercase text-neutral-500 mb-4">Craftsmanship</p>
                <h3 className="text-4xl font-extralight tracking-tight mb-6 text-neutral-900">
                  Premium Material Excellence
                </h3>
                <p className="text-lg font-light text-neutral-600 leading-relaxed mb-6">
                  Sourced from high-quality materials, our {product.category.toLowerCase()} are crafted to ensure durability and comfort. 
                  Each piece is designed to feel as good as it looks.
                </p>
                <p className="text-lg font-light text-neutral-600 leading-relaxed mb-8">
                  Pre-treated to maintain shape and fit, our products are built to withstand regular wear while maintaining their premium quality.
                </p>
                <div className="w-16 h-px bg-neutral-300"></div>
              </div>
            </div>
            <div className="relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop&crop=center"
                alt="Material Field"
                className="w-full h-[50vh] object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Product Specifications */}
      <div className="py-24 bg-neutral-50">
        <div className="container mx-auto px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
              <h2 className="text-3xl font-extralight text-neutral-900 tracking-tight">Specifications</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-light text-neutral-800 mb-3 tracking-wide">Material</h3>
                  <p className="text-sm font-light text-neutral-600">Premium {product.category} Fabric</p>
                </div>
                <div>
                  <h3 className="text-lg font-light text-neutral-800 mb-3 tracking-wide">Weight</h3>
                  <p className="text-sm font-light text-neutral-600">Varies by category</p>
                </div>
                <div>
                  <h3 className="text-lg font-light text-neutral-800 mb-3 tracking-wide">Origin</h3>
                  <p className="text-sm font-light text-neutral-600">Ethically manufactured</p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-light text-neutral-800 mb-3 tracking-wide">Fit</h3>
                  <p className="text-sm font-light text-neutral-600">Relaxed fit</p>
                </div>
                <div>
                  <h3 className="text-lg font-light text-neutral-800 mb-3 tracking-wide">Certification</h3>
                  <p className="text-sm font-light text-neutral-600">Quality assured</p>
                </div>
                <div>
                  <h3 className="text-lg font-light text-neutral-800 mb-3 tracking-wide">Model</h3>
                  <p className="text-sm font-light text-neutral-600">5'9" wearing size Medium</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8">
          <div className="text-center mb-24">
            <div className="w-12 h-px bg-neutral-400 mx-auto mb-8"></div>
            <h2 className="text-4xl md:text-6xl font-extralight text-neutral-900 tracking-tight mb-6">
              You Might Also Like
            </h2>
            <p className="text-neutral-600 font-light max-w-lg mx-auto">
              Complementary pieces from our collection
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {relatedProducts.map((product, index) => (
              <ProductCard
                key={index}
                image={product.image}
                title={product.title}
                price={product.price}
                id={allProducts.find(p => p.title === product.title).id}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Philosophy */}
      <div className="py-32 bg-neutral-900 text-white">
        <div className="container mx-auto px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="w-12 h-px bg-neutral-600 mx-auto mb-12"></div>
            <h2 className="text-3xl md:text-5xl font-extralight mb-12 tracking-tight">Built to Last</h2>
            <p className="text-lg font-light text-neutral-300 leading-relaxed mb-16">
              We believe in creating pieces that improve with age. Every stitch, every seam,
              every detail is considered to ensure this {product.category.toLowerCase()} becomes a cherished part of your
              daily uniform for years to come.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="w-8 h-px bg-neutral-600"></div>
              <span className="text-xs font-light tracking-[0.2em] uppercase text-neutral-500">Timeless Design</span>
              <div className="w-8 h-px bg-neutral-600"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;