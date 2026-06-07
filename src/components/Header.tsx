import { Menu, X, Phone, Mail } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3 sm:py-4">
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
            <img
              src="/spectra.jpg"
              alt="Spectra Technologies"
              className="w-11 h-11 sm:w-14 sm:h-14 object-cover rounded-lg shadow-sm flex-shrink-0"
            />
            <div className="min-w-0">
              <h1 className="text-base sm:text-xl font-bold text-gray-900 truncate">Spectra Technologies</h1>
              <p className="text-[10px] sm:text-xs text-gray-600 truncate">Electronics & Computer Solutions</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-cyan-600 transition-colors">Services</button>
            <button onClick={() => scrollToSection('solutions')} className="text-gray-700 hover:text-cyan-600 transition-colors">Solutions</button>
            <button onClick={() => scrollToSection('products')} className="text-gray-700 hover:text-cyan-600 transition-colors">Products</button>
            <a
              href="https://spectrasaas.in"
              target="_blank"
              rel="noopener noreferrer"
              className="relative text-gray-700 hover:text-cyan-600 transition-colors flex items-center gap-1.5"
            >
              <span>Software</span>
              <span className="animate-blink bg-gradient-to-r from-pink-500 to-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">New</span>
            </a>
            <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all">Contact Us</button>
          </nav>

          <button
            className="md:hidden text-gray-700 flex-shrink-0 ml-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-cyan-600 transition-colors text-left">Services</button>
              <button onClick={() => scrollToSection('solutions')} className="text-gray-700 hover:text-cyan-600 transition-colors text-left">Solutions</button>
              <button onClick={() => scrollToSection('products')} className="text-gray-700 hover:text-cyan-600 transition-colors text-left">Products</button>
              <a
                href="https://spectrasaas.in"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-700 hover:text-cyan-600 transition-colors text-left flex items-center gap-2"
              >
                <span>Software</span>
                <span className="animate-blink bg-gradient-to-r from-pink-500 to-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">New</span>
              </a>
              <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all text-center">Contact Us</button>
            </div>
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-2">
        <div className="container mx-auto px-4 flex flex-wrap items-center justify-center md:justify-between text-xs sm:text-sm gap-x-4 gap-y-1">
          <div className="flex items-center space-x-2">
            <Phone size={16} />
            <span>+91 99941 73707</span>
          </div>
          <div className="flex items-center space-x-2 min-w-0">
            <Mail size={16} className="flex-shrink-0" />
            <span className="truncate">info@spectratechnologies.solutions</span>
          </div>
          <div className="text-center">
            <span>📍 Nagercoil, Tamil Nadu, India</span>
          </div>
        </div>
      </div>
    </header>
  );
}
