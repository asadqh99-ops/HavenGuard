import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Eye, Lightbulb, CheckCircle, Star, Award } from 'lucide-react';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-ethnocentric text-[#678FBB] mb-6">
              Protect Your Home.<br />
              <span className="text-[#556478]">Protect Your Family.</span>
            </h1>
            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Ontario-based experts in physical home security. We harden your doors, windows, and exterior to stop break-ins before they start — no contracts, just peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/contact"
                className="bg-[#678FBB] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#5A7BA8] transition-colors"
              >
                Book Free Safety Check
              </Link>
              <Link
                to="/packages"
                className="bg-white text-[#678FBB] px-8 py-4 rounded-lg text-lg font-semibold border-2 border-[#678FBB] hover:bg-[#678FBB] hover:text-white transition-colors"
              >
                View Packages
              </Link>
            </div>
            
            {/* Trust Bar */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-[#678FBB]" />
                <span className="font-medium">Ontario-Based</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-[#678FBB]" />
                <span className="font-medium">Insured & WSIB</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-[#678FBB]" />
                <span className="font-medium">No Monthly Fees</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-[#678FBB]" />
                <span className="font-medium">Fast Installation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Physical Deterrents Work */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-ethnocentric text-[#678FBB] mb-4">
              Why Physical Deterrents Work
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Most break-ins are fast and opportunistic. We strengthen the weak points, so intruders move on to easier targets.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-blue-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#678FBB] transition-colors">
                <Lock className="h-10 w-10 text-[#678FBB] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-[#556478] mb-2 text-lg">Stop Kick-Ins</h3>
              <p className="text-gray-600 text-sm">Reinforce door frames and strike plates</p>
            </div>
            <div className="text-center group">
              <div className="bg-blue-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#678FBB] transition-colors">
                <Shield className="h-10 w-10 text-[#678FBB] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-[#556478] mb-2 text-lg">Harden Glass</h3>
              <p className="text-gray-600 text-sm">Security film makes windows harder to break</p>
            </div>
            <div className="text-center group">
              <div className="bg-blue-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#678FBB] transition-colors">
                <Lightbulb className="h-10 w-10 text-[#678FBB] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-[#556478] mb-2 text-lg">Add Visible Deterrence</h3>
              <p className="text-gray-600 text-sm">Motion lights and security signage</p>
            </div>
            <div className="text-center group">
              <div className="bg-blue-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#678FBB] transition-colors">
                <Eye className="h-10 w-10 text-[#678FBB] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-[#556478] mb-2 text-lg">Make Intruders Move On</h3>
              <p className="text-gray-600 text-sm">Create obvious hardened targets</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Package - Home Shield */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-ethnocentric text-[#678FBB] mb-4">
              Featured Package
            </h2>
            <p className="text-gray-600 text-lg">Our most chosen security solution</p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8 relative border-2 border-[#F3B21A]">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-[#F3B21A] text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                  Most Chosen
                </span>
              </div>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-ethnocentric text-[#678FBB] mb-4">Home Shield</h3>
                <div className="text-4xl font-bold text-[#556478] mb-2">$1,180</div>
                <p className="text-gray-600 mb-6">
                  Complete door and window hardening with smart monitoring — no monthly fees
                </p>
                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#678FBB] mr-2 flex-shrink-0" />Door reinforcement kit</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#678FBB] mr-2 flex-shrink-0" />Window security film (4 windows)</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#678FBB] mr-2 flex-shrink-0" />Motion floodlights (2)</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#678FBB] mr-2 flex-shrink-0" />Video doorbell with app</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#678FBB] mr-2 flex-shrink-0" />Patio slider security bar</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-[#678FBB] mr-2 flex-shrink-0" />Professional installation</li>
                </ul>
              </div>
              <div className="text-center">
                <Link
                  to="/packages"
                  className="bg-[#678FBB] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#5A7BA8] transition-colors inline-block"
                >
                  See All Packages
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-ethnocentric text-[#678FBB] mb-4">
              What Our Customers Say
            </h2>
            <p className="text-gray-600 text-lg">Real reviews from protected Ontario homes</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah M.",
                location: "Toronto, ON",
                review: "The Home Shield package gave us incredible peace of mind. Professional installation and no monthly fees — exactly what we wanted.",
                rating: 5
              },
              {
                name: "Mike T.",
                location: "Mississauga, ON",
                review: "After our break-in attempt, we called HavenGuard. The door reinforcement kit would have stopped them completely. Highly recommended.",
                rating: 5
              },
              {
                name: "Jennifer L.",
                location: "Vaughan, ON",
                review: "The motion lights and window film make our home obviously protected. Great deterrent value and the team was fantastic to work with.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#F3B21A] text-[#F3B21A]" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.review}"</p>
                <div>
                  <p className="font-semibold text-[#556478]">{testimonial.name}</p>
                  <p className="text-gray-600 text-sm">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-16 bg-[#678FBB] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-ethnocentric mb-6">
            Not Sure Where to Start?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Book a free 20-point safety check today. We'll assess your home's vulnerabilities and recommend the right protection.
          </p>
          <Link
            to="/contact"
            className="bg-[#F3B21A] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#E5A519] transition-colors inline-block"
          >
            Book Free Safety Check
          </Link>
          <p className="mt-4 text-blue-200 text-sm">No obligation • Free assessment • Professional advice</p>
        </div>
      </section>
    </div>
  );
};

export default Home;