import { ArrowRight, Phone, Clock, MapPin } from 'lucide-react';

export default function CTA() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-600 via-blue-600 to-sky-600"></div>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Technology Experience?
          </h2>
          <p className="text-xl text-cyan-50 mb-8">
            Get expert solutions tailored to your needs. Contact us today for a free consultation and discover how we can help your business thrive.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={scrollToContact}
              className="group bg-white text-cyan-600 px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:scale-105 flex items-center space-x-2"
            >
              <span>Contact Us Now</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="tel:+919994173707"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-cyan-600 transition-all flex items-center space-x-2"
            >
              <Phone size={20} />
              <span>Call Us Direct</span>
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white border border-white/20">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl mb-4">
              <Phone size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Call Us Anytime</h3>
            <p className="text-cyan-50">+91 99941 73707</p>
            <p className="text-sm text-cyan-100 mt-1">Available for urgent support</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white border border-white/20">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl mb-4">
              <Clock size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Working Hours</h3>
            <p className="text-cyan-50">Mon - Sat: 9:00 AM - 8:00 PM</p>
            <p className="text-sm text-cyan-100 mt-1">Sunday by appointment</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white border border-white/20">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl mb-4">
              <MapPin size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Visit Our Store</h3>
            <p className="text-cyan-50">Nagercoil</p>
            <p className="text-sm text-cyan-100 mt-1">Tamil Nadu, India</p>
          </div>
        </div>
      </div>
    </section>
  );
}
