import {
  Camera, Video, Binary, ShieldAlert, MonitorSpeaker, CreditCard, ParkingCircle,
  Fingerprint, DoorOpen, Lock, DoorClosed, Home, MapPin, Car,
  Shield, DoorOpen as Gate, Wallet, HardDrive, AlertTriangle, Brain, Plane,
  Megaphone, Phone, Cable, Cloud, Scissors, Cctv, Search, CloudCog
} from 'lucide-react';

const products = [
  { icon: Camera, title: 'Surveillance Cameras', subtitle: 'with Night Vision' },
  { icon: Video, title: 'Digital Video', subtitle: 'Recorders' },
  { icon: Binary, title: 'Encoders &', subtitle: 'Decoders' },
  { icon: ShieldAlert, title: 'Security', subtitle: 'Alarm Systems' },
  { icon: MonitorSpeaker, title: 'Audio Video', subtitle: 'Door Phones' },
  { icon: CreditCard, title: 'RFID', subtitle: 'Systems' },
  { icon: ParkingCircle, title: 'Parking', subtitle: 'Automation' },
  { icon: Fingerprint, title: 'Biometric', subtitle: 'System' },
  { icon: DoorOpen, title: 'Access', subtitle: 'Control' },
  { icon: Lock, title: 'Electronic', subtitle: 'Locks' },
  { icon: DoorClosed, title: 'Entrance Management', subtitle: 'Solutions' },
  { icon: Home, title: 'IOT & Home', subtitle: 'Automation' },
  { icon: MapPin, title: 'GPS', subtitle: 'Tracking' },
  { icon: Car, title: 'Parking', subtitle: 'Automation' },
  { icon: Shield, title: 'Anti-Theft', subtitle: 'EAS Systems' },
  { icon: Gate, title: 'Security', subtitle: 'Gates' },
  { icon: Wallet, title: 'Peripheral', subtitle: 'Accessories' },
  { icon: HardDrive, title: 'Storage', subtitle: 'Devices' },
  { icon: AlertTriangle, title: 'Perimeter Intrusion', subtitle: 'Detection Systems' },
  { icon: Brain, title: 'Artificial', subtitle: 'Intelligence' },
  { icon: Plane, title: 'UAV', subtitle: 'and Drones' },
  { icon: Megaphone, title: 'Public Address', subtitle: 'Systems' },
  { icon: Phone, title: 'VOIP', subtitle: 'Gateways' },
  { icon: Cable, title: 'POE', subtitle: 'Switches' },
  { icon: Cloud, title: 'Media', subtitle: 'Converter' },
  { icon: Scissors, title: 'Optic Fiber', subtitle: 'Cleaver' },
  { icon: Cctv, title: 'CCTV', subtitle: 'Cables' },
  { icon: Search, title: 'Metal', subtitle: 'Detectors' },
  { icon: CloudCog, title: 'Cloud Video', subtitle: 'Surveillance' }
];

export default function Products() {
  return (
    <section id="products" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-blue-50 opacity-50"></div>

      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <div className="inline-block mb-6 px-8 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg shadow-lg transform -rotate-1">
            <span className="font-bold text-2xl tracking-wide">LIST OF COMPLETE PRODUCTS</span>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive range of security, surveillance, and automation solutions
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <div
                key={index}
                className="group flex flex-col items-center text-center p-6 bg-white rounded-2xl hover:bg-gradient-to-br hover:from-blue-50 hover:to-cyan-50 transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer border-2 border-gray-100 hover:border-blue-300"
                style={{
                  animationDelay: `${index * 50}ms`
                }}
              >
                <div className="relative mb-4">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl blur-md opacity-0 group-hover:opacity-50 transition-opacity"></div>
                  <div className="relative w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 shadow-lg">
                    <Icon className="text-white group-hover:scale-110 transition-transform" size={32} strokeWidth={2} />
                  </div>
                </div>

                <h3 className="text-sm font-bold text-gray-800 leading-tight mb-1">{product.title}</h3>
                <p className="text-xs text-gray-600">{product.subtitle}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl hover:shadow-xl transition-all">
            <div className="text-5xl mb-4 animate-bounce">✅</div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Genuine Products</h4>
            <p className="text-gray-600">100% authentic products from authorized distributors</p>
          </div>

          <div className="text-center p-8 bg-gradient-to-br from-cyan-50 to-teal-50 rounded-2xl hover:shadow-xl transition-all">
            <div className="text-5xl mb-4 animate-bounce" style={{ animationDelay: '150ms' }}>🛡️</div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Warranty Support</h4>
            <p className="text-gray-600">Full manufacturer warranty on all products</p>
          </div>

          <div className="text-center p-8 bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl hover:shadow-xl transition-all">
            <div className="text-5xl mb-4 animate-bounce" style={{ animationDelay: '300ms' }}>💰</div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Best Prices</h4>
            <p className="text-gray-600">Competitive pricing with flexible payment options</p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-12 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105"
          >
            Request Product Catalog
          </button>
        </div>
      </div>
    </section>
  );
}
