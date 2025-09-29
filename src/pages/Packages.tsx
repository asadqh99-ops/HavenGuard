import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, X, Shield, Award, Star } from 'lucide-react';

const Packages = () => {
  const packages = [
    {
      name: 'Essential',
      subtitle: 'Kick-Stop',
      price: 650,
      description: 'Basic door protection for first-time buyers',
      features: [
        'Door reinforcement kit (front door)',
        'Strike plate + long screws',
        '1 motion-activated floodlight',
        'Security decals/sign',
        'Professional installation'
      ],
      popular: false,
      color: 'gray'
    },
    {
      name: 'Home Shield',
      subtitle: 'Most Chosen',
      price: 1180,
      description: 'Complete door and window hardening with smart features',
      features: [
        'Door reinforcement kit (front door)',
        'Security window film (4 main-floor windows)',
        '2 motion-activated floodlights (front & back)',
        'Video doorbell with app alerts',
        'Patio slider lock bar',
        'Professional installation',
        'Free 20-point safety check'
      ],
      popular: true,
      color: 'blue'
    },
    {
      name: 'Guardian Plan',
      subtitle: 'Enhanced Protection',
      price: 1720,
      description: 'Advanced security with smart monitoring',
      features: [
        'Door reinforcement kits (2 doors)',
        'Security window film (6 windows)',
        '2 smart deadbolts with app control',
        'Video doorbell + 1 outdoor camera',
        '3 motion-activated floodlights',
        'Patio slider security',
        'Professional installation',
        'Free 20-point safety check'
      ],
      popular: false,
      color: 'green'
    },
    {
      name: 'Fortress',
      subtitle: 'Full-Home Defense',
      price: 3999,
      description: 'Comprehensive hardening for high-risk areas',
      features: [
        'Door reinforcement kits (all exterior doors)',
        'Security window film (10 accessible windows)',
        '2 smart deadbolts (front & back)',
        '2 outdoor cameras (night vision + mobile alerts)',
        'High-decibel siren system',
        '2 motion-activated floodlights',
        'Security decals/signs',
        'Professional installation',
        'Free 20-point safety check'
      ],
      popular: false,
      color: 'red'
    }
  ];

  const comparisonFeatures = [
    { name: 'Door reinforcement kit', essential: 1, homeShield: 1, guardian: 2, fortress: 'All doors' },
    { name: 'Window security film', essential: 0, homeShield: 4, guardian: 6, fortress: 10 },
    { name: 'Motion floodlights', essential: 1, homeShield: 2, guardian: 3, fortress: 2 },
    { name: 'Video doorbell', essential: false, homeShield: true, guardian: true, fortress: false },
    { name: 'Smart deadbolts', essential: 0, homeShield: 0, guardian: 2, fortress: 2 },
    { name: 'Outdoor cameras', essential: 0, homeShield: 0, guardian: 1, fortress: 2 },
    { name: 'Siren system', essential: false, homeShield: false, guardian: false, fortress: true },
    { name: 'Security decals', essential: true, homeShield: false, guardian: false, fortress: true },
    { name: 'Patio slider security', essential: false, homeShield: true, guardian: true, fortress: false }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-ethnocentric text-[#678FBB] mb-6">
            Choose the Right Protection
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            All packages include professional installation and our free 20-point safety check. HST extra.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Shield className="h-4 w-4 text-[#678FBB]" />
              <span>No long-term contracts</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="h-4 w-4 text-[#678FBB]" />
              <span>Professional installation</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-[#678FBB]" />
              <span>Local/insured</span>
            </div>
          </div>
        </div>
      </section>

      {/* Package Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-lg p-6 relative ${
                  pkg.popular ? 'border-2 border-[#F3B21A] scale-105' : 'border border-gray-200'
                } hover:shadow-xl transition-all duration-300`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#F3B21A] text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg flex items-center space-x-1">
                      <Star className="h-3 w-3" />
                      <span>Most Chosen</span>
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-xl font-ethnocentric text-[#678FBB] mb-1">{pkg.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{pkg.subtitle}</p>
                  <div className="text-3xl font-bold text-[#556478] mb-2">${pkg.price.toLocaleString()}</div>
                  <p className="text-gray-600 text-sm">{pkg.description}</p>
                </div>

                <ul className="space-y-2 mb-6">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start text-sm">
                      <CheckCircle className="h-4 w-4 text-[#678FBB] mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={`block w-full text-center py-3 rounded-lg font-semibold transition-colors ${
                    pkg.popular
                      ? 'bg-[#F3B21A] text-white hover:bg-[#E5A519]'
                      : 'bg-[#678FBB] text-white hover:bg-[#5A7BA8]'
                  }`}
                >
                  Get {pkg.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Driveway Shield Add-On */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#556478] text-white rounded-xl p-8">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-ethnocentric text-[#F3B21A] mb-4">
                Add-On: Driveway Shield
              </h3>
              <div className="text-3xl font-bold mb-2">$2,499</div>
              <p className="text-gray-300">Two removable steel bollards with sleeves/caps</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="font-semibold mb-3">What's Included:</h4>
                <ul className="space-y-2">
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#F3B21A] mr-2" />2 removable steel bollards</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#F3B21A] mr-2" />Concrete sleeves & caps</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#F3B21A] mr-2" />Professional installation</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#F3B21A] mr-2" />2-person crew</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Benefits:</h4>
                <ul className="space-y-2">
                  <li className="flex items-center"><Shield className="h-4 w-4 text-[#F3B21A] mr-2" />Visible street-level deterrent</li>
                  <li className="flex items-center"><Shield className="h-4 w-4 text-[#F3B21A] mr-2" />Prevents vehicle theft</li>
                  <li className="flex items-center"><Shield className="h-4 w-4 text-[#F3B21A] mr-2" />Protects driveway access</li>
                  <li className="flex items-center"><Shield className="h-4 w-4 text-[#F3B21A] mr-2" />Removable when needed</li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <Link
                to="/contact"
                className="bg-[#F3B21A] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#E5A519] transition-colors inline-block"
              >
                Add Driveway Shield
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-ethnocentric text-[#678FBB] mb-4">Package Comparison</h2>
            <p className="text-gray-600">Compare features across all packages</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-lg">
              <thead>
                <tr className="bg-[#678FBB] text-white">
                  <th className="py-4 px-4 text-left font-semibold">Features</th>
                  <th className="py-4 px-4 text-center font-semibold">Essential</th>
                  <th className="py-4 px-4 text-center font-semibold relative">
                    Home Shield
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                      <span className="bg-[#F3B21A] text-white px-2 py-1 rounded-full text-xs">Most Chosen</span>
                    </div>
                  </th>
                  <th className="py-4 px-4 text-center font-semibold">Guardian</th>
                  <th className="py-4 px-4 text-center font-semibold">Fortress</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="py-3 px-4 font-medium text-gray-900">{feature.name}</td>
                    <td className="py-3 px-4 text-center">
                      {typeof feature.essential === 'boolean' ? (
                        feature.essential ? <CheckCircle className="h-5 w-5 text-green-500 mx-auto" /> : <X className="h-5 w-5 text-red-500 mx-auto" />
                      ) : (
                        <span className="text-gray-700">{feature.essential}</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center bg-blue-50">
                      {typeof feature.homeShield === 'boolean' ? (
                        feature.homeShield ? <CheckCircle className="h-5 w-5 text-green-500 mx-auto" /> : <X className="h-5 w-5 text-red-500 mx-auto" />
                      ) : (
                        <span className="text-gray-700 font-semibold">{feature.homeShield}</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {typeof feature.guardian === 'boolean' ? (
                        feature.guardian ? <CheckCircle className="h-5 w-5 text-green-500 mx-auto" /> : <X className="h-5 w-5 text-red-500 mx-auto" />
                      ) : (
                        <span className="text-gray-700">{feature.guardian}</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {typeof feature.fortress === 'boolean' ? (
                        feature.fortress ? <CheckCircle className="h-5 w-5 text-green-500 mx-auto" /> : <X className="h-5 w-5 text-red-500 mx-auto" />
                      ) : (
                        <span className="text-gray-700">{feature.fortress}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#678FBB] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-ethnocentric mb-6">Ready to Protect Your Home?</h2>
          <p className="text-xl mb-8 opacity-90">Book your free safety check and get a custom recommendation</p>
          <Link
            to="/contact"
            className="bg-[#F3B21A] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#E5A519] transition-colors inline-block"
          >
            Book Free Safety Check
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Packages;