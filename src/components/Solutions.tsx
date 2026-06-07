import { Building2, Home, GraduationCap, Store, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const solutions = [
  {
    icon: Building2,
    title: 'Business Solutions',
    description: 'Complete technology infrastructure for modern businesses',
    features: [
      'Office Computer Setup & Networking',
      'Business Security Systems',
      'Server Installation & Maintenance',
      'IT Support & Consultation',
      'Cloud Solutions Integration',
      'Printer & Peripheral Management'
    ],
    gradient: 'from-blue-600 via-cyan-600 to-teal-600',
    bgGradient: 'from-blue-50 to-cyan-50',
    iconBg: 'bg-gradient-to-br from-blue-600 to-cyan-600'
  },
  {
    icon: Home,
    title: 'Home Solutions',
    description: 'Smart and secure technology for your home',
    features: [
      'Home Security Camera Installation',
      'Personal Computer Setup',
      'Home Network Configuration',
      'Smart Device Integration',
      'Data Backup Solutions',
      'Tech Support & Training'
    ],
    gradient: 'from-teal-600 via-emerald-600 to-green-600',
    bgGradient: 'from-teal-50 to-emerald-50',
    iconBg: 'bg-gradient-to-br from-teal-600 to-emerald-600'
  },
  {
    icon: GraduationCap,
    title: 'Educational Solutions',
    description: 'Technology solutions for educational institutions',
    features: [
      'Computer Lab Setup',
      'Campus-wide Networking',
      'Security & Surveillance',
      'E-learning Infrastructure',
      'Projector & AV Systems',
      'Maintenance Contracts'
    ],
    gradient: 'from-orange-600 via-amber-600 to-yellow-600',
    bgGradient: 'from-orange-50 to-amber-50',
    iconBg: 'bg-gradient-to-br from-orange-600 to-amber-600'
  },
  {
    icon: Store,
    title: 'Retail Solutions',
    description: 'Modern POS and security for retail businesses',
    features: [
      'Point of Sale Systems',
      'Inventory Management',
      'Security Camera Setup',
      'Payment Processing',
      'Network Infrastructure',
      'Billing Solutions'
    ],
    gradient: 'from-sky-600 via-blue-600 to-indigo-600',
    bgGradient: 'from-sky-50 to-blue-50',
    iconBg: 'bg-gradient-to-br from-sky-600 to-blue-600'
  }
];

export default function Solutions() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  return (
    <section id="solutions" className="py-20 bg-gradient-to-br from-gray-50 via-white to-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>

      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full shadow-lg">
            <Sparkles size={16} />
            <span className="font-semibold text-sm">Tailored Solutions</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Solutions for Every Need
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Industry-specific technology solutions designed to help you succeed
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            const isExpanded = expandedCard === index;
            const isHovered = hoveredCard === index;

            return (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden
                  ${isHovered ? 'scale-[1.02] z-10' : ''}
                `}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => setExpandedCard(isExpanded ? null : index)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${solution.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                <div className="relative p-8 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`${solution.iconBg} rounded-2xl p-4 shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                      <Icon className="text-white" size={32} />
                    </div>
                    <div className={`opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${solution.iconBg} rounded-full p-2`}>
                      <ArrowRight className="text-white" size={20} />
                    </div>
                  </div>

                  <h3 className="font-bold text-gray-900 mb-3 text-2xl">
                    {solution.title}
                  </h3>
                  <p className="text-gray-600 mb-6 text-base">
                    {solution.description}
                  </p>

                  <div className="mt-auto space-y-2">
                    {solution.features.slice(0, 4).map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start space-x-2 group/item"
                      >
                        <CheckCircle2 className="text-gray-400 group-hover/item:text-cyan-600 flex-shrink-0 mt-0.5 transition-colors" size={18} />
                        <span className="text-sm text-gray-700 group-hover/item:text-gray-900 transition-colors">
                          {feature}
                        </span>
                      </div>
                    ))}
                    {solution.features.length > 4 && (
                      <div className="text-xs text-gray-500 pt-2">
                        +{solution.features.length - 4} more features
                      </div>
                    )}
                  </div>

                  <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}></div>
                </div>

                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${solution.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
              </div>
            );
          })}
        </div>

        <div className="relative bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 rounded-3xl p-12 text-white text-center shadow-2xl overflow-hidden max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)'
          }}></div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
              <Sparkles size={16} className="text-yellow-300" />
              <span className="font-semibold text-sm">Custom Solutions</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Need Something Different?
            </h3>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              We create custom technology solutions tailored to your unique requirements. Let's discuss what you need.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105 inline-flex items-center gap-2"
            >
              Get Started
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
