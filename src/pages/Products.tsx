import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, Shield, Lightbulb, Camera, Home } from 'lucide-react';

const Products = () => {
  const productCategories = [
    {
      icon: Lock,
      title: 'Door Reinforcement & Locks',
      description: 'Makes kick-ins far less likely with reinforced frames and upgraded hardware',
      products: [
        'Door reinforcement kits',
        'Strike and hinge plates',
        'Multi-point locking systems', 
        'Smart deadbolts with app control',
        'Heavy-duty door frames'
      ],
      color: 'bg-blue-50 text-[#678FBB]'
    },
    {
      icon: Shield,
      title: 'Window Security',
      description: 'Clear protective film and hardware that strengthens vulnerable glass entry points',
      products: [
        '8-14 mil clear security film',
        'Basement window protection',
        'Main-floor window hardening',
        'Sliding door reinforcement',
        'Window sensor alarms'
      ],
      color: 'bg-green-50 text-green-600'
    },
    {
      icon: Lightbulb,
      title: 'Exterior Deterrents',
      description: 'Visible security measures that make intruders think twice before targeting your home',
      products: [
        'Motion-activated floodlights',
        'LED security lighting systems',
        'Security decals and signage',
        'Landscape lighting',
        'Timer-controlled lights'
      ],
      color: 'bg-yellow-50 text-yellow-600'
    },
    {
      icon: Camera,
      title: 'Smart Add-Ons',
      description: 'Connected devices for monitoring and alerts without monthly subscription fees',
      products: [
        'Video doorbells with mobile alerts',
        'Outdoor security cameras (night vision)',
        'High-decibel siren systems',
        'Motion sensors',
        'Smart home integration'
      ],
      color: 'bg-purple-50 text-purple-600'
    },
    {
      icon: Home,
      title: 'Driveway Bollards (Add-On)',
      description: 'Steel barriers that protect vehicles and create obvious street-level security',
      products: [
        'Removable steel bollards',
        'Fixed installation options',
        'Concrete foundation sleeves',
        'Decorative caps and finishes',
        'Professional concrete work'
      ],
      color: 'bg-gray-50 text-gray-600'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-ethnocentric text-[#678FBB] mb-6">
            Physical Security Products
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Proven hardware and smart technology that hardens your home without monthly contracts. Every product focuses on prevention and deterrence.
          </p>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {productCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                  <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
                    <div className={`rounded-full w-16 h-16 flex items-center justify-center ${category.color} flex-shrink-0`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    
                    <div className="flex-1">
                      <h2 className="text-2xl font-ethnocentric text-[#556478] mb-3">
                        {category.title}
                      </h2>
                      <p className="text-gray-700 mb-4 text-lg">
                        {category.description}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {category.products.map((product, productIndex) => (
                          <div key={productIndex} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                            <div className="w-2 h-2 bg-[#678FBB] rounded-full flex-shrink-0"></div>
                            <span className="text-gray-800 font-medium">{product}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-ethnocentric text-[#678FBB] mb-4">
              Why Physical Security Works
            </h2>
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              Unlike monitored systems, physical deterrents work 24/7 without power, internet, or monthly fees
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[#678FBB] rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-[#556478] mb-2">Always Active</h3>
              <p className="text-gray-600 text-sm">No power outages, internet issues, or system failures</p>
            </div>
            
            <div className="text-center">
              <div className="bg-[#678FBB] rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <Lock className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-[#556478] mb-2">Immediate Prevention</h3>
              <p className="text-gray-600 text-sm">Stops break-ins at the entry point, not after</p>
            </div>
            
            <div className="text-center">
              <div className="bg-[#678FBB] rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-[#556478] mb-2">Visible Deterrent</h3>
              <p className="text-gray-600 text-sm">Makes criminals choose easier targets</p>
            </div>
          </div>
        </div>
      </section>

      {/* Installation Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-ethnocentric text-[#678FBB] mb-4">
              Professional Installation Process
            </h2>
            <p className="text-gray-700 text-lg">
              Every installation includes our comprehensive safety assessment
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Safety Assessment',
                description: 'Free 20-point vulnerability check of your property'
              },
              {
                step: '2', 
                title: 'Custom Plan',
                description: 'Tailored security recommendations for your home'
              },
              {
                step: '3',
                title: 'Professional Install',
                description: 'Expert installation by insured technicians'
              },
              {
                step: '4',
                title: 'Testing & Training',
                description: 'Full system test and homeowner education'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-[#678FBB] text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                  {item.step}
                </div>
                <h3 className="font-semibold text-[#556478] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#678FBB] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-ethnocentric mb-6">
            Ready to Harden Your Home?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get a free assessment and see which products are right for your property
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[#F3B21A] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#E5A519] transition-colors"
            >
              Book Free Assessment
            </Link>
            <Link
              to="/packages"
              className="bg-white text-[#678FBB] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              View Packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;