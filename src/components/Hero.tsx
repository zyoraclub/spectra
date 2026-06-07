import { ArrowRight, Shield, Zap, Award } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-32 sm:pt-36 pb-16 sm:pb-20 bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-50 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block mb-4 px-4 py-2 bg-white rounded-full shadow-sm">
              <span className="text-cyan-600 font-semibold text-xs sm:text-sm">Your Trusted Technology Partner</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-5 sm:mb-6 leading-tight">
              Complete
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600"> Technology Solutions</span> for Your Business
            </h1>

            <p className="text-base sm:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
              From computer services to security systems, we deliver excellence in every technology solution. Serving Nagercoil with professional expertise and dedicated support.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-10 sm:mb-12">
              <button
                onClick={scrollToContact}
                className="group bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Get Started</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-gray-700 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold hover:shadow-xl transition-all border-2 border-gray-200 hover:border-cyan-500 text-center"
              >
                Our Services
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-cyan-100 rounded-full mb-2">
                  <Shield className="text-cyan-600" size={24} />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-gray-700">Secure & Reliable</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full mb-2">
                  <Zap className="text-blue-600" size={24} />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-gray-700">Fast Service</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-teal-100 rounded-full mb-2">
                  <Award className="text-teal-600" size={24} />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-gray-700">Expert Team</p>
              </div>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-3xl transform rotate-6"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-2xl">
                    <div className="text-4xl mb-2">💻</div>
                    <h3 className="font-semibold text-gray-800">Computer Services</h3>
                    <p className="text-sm text-gray-600 mt-1">Sales & Repairs</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl">
                    <div className="text-4xl mb-2">📹</div>
                    <h3 className="font-semibold text-gray-800">CCTV Security</h3>
                    <p className="text-sm text-gray-600 mt-1">Installation & Setup</p>
                  </div>
                  <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-2xl">
                    <div className="text-4xl mb-2">🖨️</div>
                    <h3 className="font-semibold text-gray-800">Printer Services</h3>
                    <p className="text-sm text-gray-600 mt-1">Ink & Accessories</p>
                  </div>
                  <div className="bg-gradient-to-br from-sky-50 to-sky-100 p-6 rounded-2xl">
                    <div className="text-4xl mb-2">🌐</div>
                    <h3 className="font-semibold text-gray-800">Networking</h3>
                    <p className="text-sm text-gray-600 mt-1">Setup & Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
