import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Award, MapPin, Users, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-ethnocentric text-[#678FBB] mb-6">
            Local. Insured. Focused on Prevention.
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            HavenGuard is an Ontario-based team specializing in physical home security. We combine proven hardware with smart add-ons to create layered protection—without trapping you in monthly fees.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Founder Photo Placeholder */}
            <div className="relative">
              <div className="bg-gray-200 rounded-xl h-96 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <Users className="h-16 w-16 mx-auto mb-4" />
                  <p>Founder Photo</p>
                  <p className="text-sm">Coming Soon</p>
                </div>
              </div>
            </div>
            
            {/* Story Content */}
            <div>
              <h2 className="text-3xl font-ethnocentric text-[#556478] mb-6">
                Why We Started HavenGuard
              </h2>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  After experiencing a break-in attempt in our own neighborhood, we realized that traditional security systems only alert you <em>after</em> someone is already inside your home. That's too late.
                </p>
                <p>
                  We founded HavenGuard on a simple principle: <strong>prevention is better than reaction</strong>. Physical security hardening stops intruders at the door, window, or driveway—before they become a threat to your family.
                </p>
                <p>
                  As Ontario residents ourselves, we understand the unique challenges homeowners face. Our solutions are practical, proven, and designed to work in Canadian weather conditions without ongoing fees or contracts.
                </p>
                <p>
                  Every installation includes our comprehensive 20-point safety assessment because we believe every home deserves a customized security approach, not a one-size-fits-all solution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-ethnocentric text-[#678FBB] mb-4">
              Our Mission & Values
            </h2>
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              Protecting Ontario homes through honest, effective physical security solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center bg-white rounded-xl p-6 shadow-lg">
              <Shield className="h-12 w-12 text-[#678FBB] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#556478] mb-3">Prevention First</h3>
              <p className="text-gray-600">
                We believe in stopping crime before it happens, not just alerting you after the fact.
              </p>
            </div>
            
            <div className="text-center bg-white rounded-xl p-6 shadow-lg">
              <Users className="h-12 w-12 text-[#678FBB] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#556478] mb-3">Local Expertise</h3>
              <p className="text-gray-600">
                Ontario-based team that understands local crime patterns and housing styles.
              </p>
            </div>
            
            <div className="text-center bg-white rounded-xl p-6 shadow-lg">
              <CheckCircle className="h-12 w-12 text-[#678FBB] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#556478] mb-3">No Contracts</h3>
              <p className="text-gray-600">
                Honest pricing without monthly fees, hidden costs, or long-term commitments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials & Coverage */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Credentials */}
            <div>
              <h2 className="text-3xl font-ethnocentric text-[#678FBB] mb-6">
                Professional Credentials
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
                  <Award className="h-6 w-6 text-[#678FBB] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-[#556478]">WSIB Coverage</h3>
                    <p className="text-gray-600 text-sm">Full workplace insurance for all technicians and installations</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
                  <Shield className="h-6 w-6 text-[#678FBB] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-[#556478]">Liability Insurance</h3>
                    <p className="text-gray-600 text-sm">Comprehensive coverage protecting your property during installation</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
                  <Users className="h-6 w-6 text-[#678FBB] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-[#556478]">Licensed Trades</h3>
                    <p className="text-gray-600 text-sm">Certified technicians with specialized security installation training</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Service Area */}
            <div>
              <h2 className="text-3xl font-ethnocentric text-[#678FBB] mb-6">
                Service Coverage
              </h2>
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-start space-x-4 mb-6">
                  <MapPin className="h-6 w-6 text-[#678FBB] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-[#556478] mb-2">Greater Toronto Area</h3>
                    <p className="text-gray-600 text-sm mb-4">
                      We provide comprehensive security installation services throughout the GTA and surrounding communities.
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <h4 className="font-medium text-[#556478] mb-2">Primary Coverage:</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Toronto</li>
                      <li>• Mississauga</li>
                      <li>• Brampton</li>
                      <li>• Markham</li>
                      <li>• Vaughan</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-[#556478] mb-2">Extended Areas:</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Richmond Hill</li>
                      <li>• Oakville</li>
                      <li>• Burlington</li>
                      <li>• Ajax</li>
                      <li>• Pickering</li>
                    </ul>
                  </div>
                </div>
                
                <p className="text-xs text-gray-500 mt-4">
                  * Additional travel charges may apply for locations outside primary coverage area
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Philosophy */}
      <section className="py-16 bg-[#556478] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-ethnocentric text-[#F3B21A] mb-6">
            Our Commitment to You
          </h2>
          <div className="space-y-6 text-lg">
            <p className="opacity-90">
              We believe every Ontario family deserves to feel safe in their own home. That's why we focus on practical, proven solutions that work day and night, in all weather conditions, without ongoing costs.
            </p>
            <p className="opacity-90">
              When you choose HavenGuard, you're not just buying products—you're partnering with a local team committed to your family's long-term security and peace of mind.
            </p>
          </div>
          
          <div className="mt-8">
            <Link
              to="/contact"
              className="bg-[#F3B21A] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#E5A519] transition-colors inline-block"
            >
              Book Your Free Safety Check
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;