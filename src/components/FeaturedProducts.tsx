import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const featuredProducts = [
  {
    image: '/products/whatsapp_image_2026-01-24_at_10.06.29_am.jpeg',
    title: 'Access Control Systems',
    subtitle: 'Control, Track, Succeed: Elevate Your Business',
    description: 'Advanced biometric and card-based access control systems for secure entry management',
    features: ['Fingerprint Recognition', 'RFID Card Support', 'Real-time Monitoring', 'ZKTeco Technology']
  },
  {
    image: '/products/whatsapp_image_2026-01-24_at_10.06.30_am.jpeg',
    title: 'Network Racks',
    subtitle: 'Organized Connectivity: Keep Your Networking Components Secure',
    description: 'Professional-grade server racks for organized and secure infrastructure management',
    features: ['Multiple Sizes Available', 'Cable Management', 'Ventilation System', 'Lockable Security']
  },
  {
    image: '/products/whatsapp_image_2026-01-24_at_10.06.31_am.jpeg',
    title: 'Voice Logger Systems',
    subtitle: 'Ensure Transparency and Accountability in Your Communications',
    description: 'Reliable call recording and monitoring solutions for compliance and quality assurance',
    features: ['Multi-line Recording', 'Long-term Storage', 'Easy Retrieval', 'Compliance Ready']
  },
  {
    image: '/products/whatsapp_image_2026-01-24_at_10.06.31_am_(2).jpeg',
    title: 'EPABX Systems',
    subtitle: 'Streamline Your Business Communication',
    description: 'Robust and scalable telephone systems for efficient business communications',
    features: ['Intercom Integration', 'Video Conferencing', 'Audio Conferencing', 'Scalable Solution']
  },
  {
    image: '/products/whatsapp_image_2026-01-24_at_10.06.31_am_(1).jpeg',
    title: 'Indoor Wi-Fi Access Points',
    subtitle: 'Boost Indoor Connectivity with High-Performance',
    description: 'Grandstream wireless access points for seamless internet connectivity',
    features: ['High-Speed Connectivity', 'Wide Coverage', 'Enterprise Grade', 'Easy Management']
  },
  {
    image: '/products/1.png',
    title: 'Laptop & Computer Accessories',
    subtitle: 'Upgrade Your System Performance',
    description: 'Premium SSDs, RAM modules, and essential computer accessories for enhanced computing',
    features: ['High-Speed SSDs', 'Memory Upgrades', 'Quality Components', 'Performance Boost']
  },
  {
    image: '/products/2.png',
    title: 'Enterprise Routers',
    subtitle: 'Reliable Network Infrastructure Solutions',
    description: 'Professional-grade routers for seamless connectivity and network management',
    features: ['Multi-Port Connectivity', 'Advanced Security', 'High-Speed Routing', 'Business Grade']
  },
  {
    image: '/products/3.png',
    title: 'PC Cables & Connectors',
    subtitle: 'Essential Connectivity Components',
    description: 'High-quality cables and connectors for all your computer peripheral needs',
    features: ['USB Cables', 'HDMI Connectors', 'Data Transfer', 'Durable Quality']
  },
  {
    image: '/products/4.png',
    title: 'Professional Monitors',
    subtitle: 'Crystal Clear Display Solutions',
    description: 'Ultra-wide and standard monitors for enhanced productivity and visual experience',
    features: ['HD Resolution', 'Wide Screen', 'Eye Protection', 'Multiple Sizes']
  },
  {
    image: '/products/5.png',
    title: 'Barcode Scanners',
    subtitle: 'Efficient Inventory Management',
    description: 'Handheld and portable barcode scanning solutions for retail and warehouse operations',
    features: ['1D/2D Scanning', 'Wireless Options', 'Fast Reading', 'Mobile Compatible']
  },
  {
    image: '/products/6.png',
    title: 'Business Projectors',
    subtitle: 'Vivid Presentations, Lasting Impressions',
    description: 'High-quality projectors for presentations, training sessions, and business meetings',
    features: ['HD Resolution', 'Multiple Inputs', 'Long Lamp Life', 'Portable Design']
  },
  {
    image: '/products/7.png',
    title: 'UPS Systems',
    subtitle: 'Uninterrupted Power Protection',
    description: 'Reliable uninterruptible power supply systems to protect your critical equipment',
    features: ['Battery Backup', 'Surge Protection', 'Multiple Outlets', 'Auto Voltage Regulation']
  },
  {
    image: '/products/8.png',
    title: 'Business Printers',
    subtitle: 'Reliable Printing Solutions',
    description: 'High-quality printers for offices, retail, and business environments',
    features: ['Fast Printing', 'High Resolution', 'Cost Effective', 'Network Ready']
  },
  {
    image: '/products/9.png',
    title: 'Cash Counter Machines',
    subtitle: 'Accurate Currency Management',
    description: 'Professional note counting and cash management machines for retail and banking',
    features: ['Fast Counting', 'Fake Note Detection', 'Multiple Currencies', 'Display & Printing']
  },
  {
    image: '/products/biometric_(1).png',
    title: 'Interactive Flat Panels',
    subtitle: 'Transform Learning & Collaboration',
    description: 'Interactive display panels for engaging classrooms, seminars, and remote learning experiences',
    features: ['Android Support', 'Real-time Collaboration', 'Engaging Classrooms', 'Remote Learning']
  }
];

export default function FeaturedProducts() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Group products into slides of 3
  const productsPerSlide = 3;
  const totalSlides = Math.ceil(featuredProducts.length / productsPerSlide);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full shadow-lg">
            <span className="font-semibold text-sm">Featured Products</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Premium Solutions in Action
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our range of enterprise-grade security and networking products
          </p>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="overflow-hidden rounded-3xl shadow-2xl">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => {
                const startIndex = slideIndex * productsPerSlide;
                const slideProducts = featuredProducts.slice(startIndex, startIndex + productsPerSlide);

                return (
                  <div
                    key={slideIndex}
                    className="w-full flex-shrink-0"
                  >
                    <div className="grid md:grid-cols-3 gap-6 p-6 bg-white">
                      {slideProducts.map((product, index) => (
                        <div key={startIndex + index} className="bg-white rounded-2xl overflow-hidden shadow-lg">
                          <div className="relative h-[300px] overflow-hidden">
                            <img
                              src={product.image}
                              alt={product.title}
                              className="w-full h-full object-contain bg-gradient-to-br from-gray-50 to-blue-50"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                          </div>

                          <div className="p-6">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">
                              {product.title}
                            </h3>
                            <p className="text-base text-blue-600 font-semibold mb-3">
                              {product.subtitle}
                            </p>
                            <p className="text-gray-600 text-sm mb-4">
                              {product.description}
                            </p>

                            <div className="grid grid-cols-2 gap-2 mb-4">
                              {product.features.map((feature, idx) => (
                                <div
                                  key={idx}
                                  className="bg-gradient-to-br from-blue-50 to-cyan-50 px-3 py-2 rounded-lg text-center"
                                >
                                  <span className="text-xs font-semibold text-gray-700">
                                    {feature}
                                  </span>
                                </div>
                              ))}
                            </div>

                            <button
                              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-full font-bold text-sm hover:shadow-xl transition-all transform hover:scale-105"
                            >
                              Request Quote
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-xl hover:shadow-2xl transition-all hover:scale-110 z-10 group"
            aria-label="Previous product"
          >
            <ChevronLeft className="text-gray-700 group-hover:text-blue-600 transition-colors" size={32} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-xl hover:shadow-2xl transition-all hover:scale-110 z-10 group"
            aria-label="Next product"
          >
            <ChevronRight className="text-gray-700 group-hover:text-blue-600 transition-colors" size={32} />
          </button>

          <div className="flex justify-center mt-8 space-x-3">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? 'w-12 bg-gradient-to-r from-blue-600 to-cyan-600'
                    : 'w-3 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-16 max-w-6xl mx-auto">
          {featuredProducts.map((product, index) => {
            const slideIndex = Math.floor(index / productsPerSlide);
            return (
              <div
                key={index}
                onClick={() => goToSlide(slideIndex)}
                className={`cursor-pointer rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-4 ${
                  currentSlide === slideIndex
                    ? 'border-blue-600 scale-105'
                    : 'border-transparent hover:scale-105'
                }`}
              >
                <div className="relative h-32 overflow-hidden bg-gradient-to-br from-gray-100 to-blue-50">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-contain p-2"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                </div>
                <div className="p-3 bg-white">
                  <h4 className="text-sm font-bold text-gray-900 line-clamp-2">
                    {product.title}
                  </h4>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
