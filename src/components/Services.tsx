import { Laptop, Camera, Printer, Network, HardDrive, WrenchIcon } from 'lucide-react';

const services = [
  {
    icon: Laptop,
    title: 'Computer & Laptop Services',
    description: 'Professional sales, repairs, upgrades, and maintenance for all computer and laptop brands.',
    features: ['Hardware Repairs', 'Software Installation', 'Performance Upgrades', 'Data Recovery'],
    gradient: 'from-cyan-500 to-blue-500',
    bgGradient: 'from-cyan-50 to-blue-50',
    image: '/computer_service.png'
  },
  {
    icon: Camera,
    title: 'CCTV & Security Systems',
    description: 'Complete security solutions with professional installation and monitoring setup.',
    features: ['HD Camera Installation', '24/7 Monitoring Setup', 'Remote Access', 'Maintenance Support'],
    gradient: 'from-blue-500 to-sky-500',
    bgGradient: 'from-blue-50 to-sky-50',
    image: '/cctv.png'
  },
  {
    icon: Printer,
    title: 'Printer Services',
    description: 'Comprehensive printer solutions including sales, repairs, and supplies.',
    features: ['Ink & Toner Supply', 'Printer Repairs', 'Accessories', 'Maintenance'],
    gradient: 'from-teal-500 to-cyan-500',
    bgGradient: 'from-teal-50 to-cyan-50',
    image: '/printer.png'
  },
  {
    icon: Network,
    title: 'Networking Solutions',
    description: 'Expert network setup, configuration, and troubleshooting services.',
    features: ['Network Setup', 'WiFi Configuration', 'Cable Management', 'Network Security'],
    gradient: 'from-sky-500 to-blue-500',
    bgGradient: 'from-sky-50 to-blue-50',
    image: '/network.png'
  },
  {
    icon: HardDrive,
    title: 'Data Solutions',
    description: 'Secure data backup, recovery, and storage solutions for your business.',
    features: ['Data Backup', 'Cloud Storage', 'Data Recovery', 'Storage Solutions'],
    gradient: 'from-cyan-500 to-teal-500',
    bgGradient: 'from-cyan-50 to-teal-50',
    image: '/data.png'
  },
  {
    icon: WrenchIcon,
    title: 'Electronics Repair',
    description: 'Professional repair services for various electronic devices and equipment.',
    features: ['Device Diagnostics', 'Component Replacement', 'Quality Testing', 'Warranty Service'],
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-50 to-cyan-50',
    image: '/electronics.png'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-cyan-50 rounded-full">
            <span className="text-cyan-600 font-semibold text-sm">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Comprehensive Technology Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide end-to-end technology solutions tailored to meet your business and personal needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                {service.image ? (
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className={`bg-gradient-to-br ${service.bgGradient} p-8`}>
                    <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl shadow-lg mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="text-white" size={32} />
                    </div>
                  </div>
                )}

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>

                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-3">
                        <div className={`w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full`}></div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
