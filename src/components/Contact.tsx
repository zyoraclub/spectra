import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/send-lead`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        console.error('Error submitting form:', await response.text());
        alert('Sorry, there was an error submitting your form. Please try again or call us directly.');
      } else {
        alert('Thank you for contacting us! We will get back to you soon.');
        setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Sorry, there was an error submitting your form. Please try again or call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-50 to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-white rounded-full shadow-sm">
            <span className="text-cyan-600 font-semibold text-sm">Get In Touch</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Contact Spectra Technologies
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have a question or need assistance? We're here to help you find the perfect technology solution
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="flex flex-col">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-cyan-500 focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-cyan-500 focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-cyan-500 focus:outline-none transition-colors"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-cyan-500 focus:outline-none transition-colors"
                  >
                    <option value="">Select a service</option>
                    <option value="computer">Computer & Laptop Services</option>
                    <option value="cctv">CCTV & Security Systems</option>
                    <option value="printer">Printer Services</option>
                    <option value="networking">Networking Solutions</option>
                    <option value="data">Data Solutions</option>
                    <option value="repair">Electronics Repair</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-cyan-500 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <Send size={20} />
                </button>
              </form>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl shadow-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Phone</h4>
                    <p className="text-cyan-50">+91 99941 73707</p>
                    <p className="text-sm text-cyan-100 mt-1">Mon-Sat, 9:00 AM - 8:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Email</h4>
                    <p className="text-cyan-50">info@spectratechnologies.solutions</p>
                    <p className="text-sm text-cyan-100 mt-1">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Location</h4>
                    <p className="text-cyan-50">Spectra Technologies</p>
                    <p className="text-cyan-50">New Port Street, WCC Rd</p>
                    <p className="text-cyan-50">Near Indian Bank</p>
                    <p className="text-sm text-cyan-100 mt-1">Nagercoil, Tamil Nadu - 629001</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Us?</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-cyan-600 rounded-full"></div>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Expert Technicians</p>
                    <p className="text-sm text-gray-600">Certified professionals with years of experience</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Quality Service</p>
                    <p className="text-sm text-gray-600">Premium service standards you can trust</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Competitive Pricing</p>
                    <p className="text-sm text-gray-600">Best value for your investment</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-sky-600 rounded-full"></div>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Local Support</p>
                    <p className="text-sm text-gray-600">Fast response times in Nagercoil area</p>
                  </div>
                </li>
              </ul>
            </div>

            <a
              href="https://www.google.com/maps/place/Spectra+Technologies/@8.1848078,77.4291993,17z/data=!3m1!4b1!4m6!3m5!1s0x3b04f126648f0fd1:0x95a5cb817f362dd0!8m2!3d8.1848078!4d77.4291993!16s%2Fg%2F119x4dqhb?entry=ttu"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl shadow-xl overflow-hidden flex-1 flex flex-col hover:shadow-2xl transition-shadow cursor-pointer group"
            >
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center space-x-3">
                  <MapPin className="text-cyan-600" size={28} />
                  <span>Find Us</span>
                  <span className="ml-auto text-sm font-normal text-cyan-600 group-hover:underline">Open in Google Maps</span>
                </h3>
              </div>
              <div className="relative w-full flex-1 min-h-[400px] pointer-events-none">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3948.8344!2d77.4291993!3d8.1848078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04f126648f0fd1%3A0x95a5cb817f362dd0!2sSpectra%20Technologies!5e0!3m2!1sen!2sin!4v1706000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Spectra Technologies Location"
                ></iframe>
              </div>
              <div className="p-6 bg-gradient-to-br from-gray-50 to-white">
                <p className="text-gray-700 font-medium mb-2">
                  Spectra Technologies
                </p>
                <p className="text-gray-600 text-sm">
                  New Port Street, WCC Rd, near Indian Bank, Nagercoil, Tamil Nadu 629001
                </p>
                <p className="text-cyan-600 text-sm mt-2 group-hover:underline">Click to view on Google Maps</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
