import { Facebook, Youtube, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <img
                src="/spectra.jpg"
                alt="Spectra Technologies"
                className="w-12 h-12 object-contain bg-white rounded-lg p-1"
              />
              <div>
                <h3 className="text-xl font-bold">Spectra Technologies</h3>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Your trusted partner for comprehensive technology solutions in Nagercoil. Quality service, expert support, and reliable products.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/spectratechnologie/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 hover:bg-cyan-500 rounded-full flex items-center justify-center transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://youtube.com/@spectratechnologies4994?si=SBsNP35mPbKWyuvC" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 hover:bg-cyan-500 rounded-full flex items-center justify-center transition-colors">
                <Youtube size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-cyan-500 rounded-full flex items-center justify-center transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-cyan-500 rounded-full flex items-center justify-center transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Our Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('solutions')} className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Solutions
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('products')} className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Products
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Our Services</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Computer & Laptop Repair</li>
              <li>CCTV Installation</li>
              <li>Printer Services</li>
              <li>Networking Solutions</li>
              <li>Data Recovery</li>
              <li>Electronics Repair</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-gray-400">New Port Street, WCC Rd</p>
                  <p className="text-gray-400">Near Indian Bank</p>
                  <p className="text-gray-400">Nagercoil, Tamil Nadu - 629001</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-gray-400">+91 99941 73707</p>
                  <p className="text-sm text-gray-500">Mon-Sat, 9 AM - 8 PM</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-gray-400">info@spectratechnologies.solutions</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              {currentYear} Spectra Technologies. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Designed by <a href="https://zyora.cloud" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">Zyora Cloud</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
