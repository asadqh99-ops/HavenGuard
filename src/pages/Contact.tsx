import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    package: '',
    notes: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you! We\'ll contact you within 1 business day.');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-ethnocentric text-[#678FBB] mb-6">
            Book Your Free Safety Check
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            Get a professional 20-point security assessment and personalized recommendations for your home—no obligation, no pressure.
          </p>
          
          {/* Trust Points */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-[#678FBB]" />
              <span className="font-medium">Free assessment</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-[#678FBB]" />
              <span className="font-medium">No obligation</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-[#678FBB]" />
              <span className="font-medium">Professional advice</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-[#678FBB]" />
              <span className="font-medium">1-day response</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-ethnocentric text-[#556478] mb-6">
                Request Your Free Assessment
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#678FBB] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#678FBB] focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#678FBB] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                      City/Area
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#678FBB] focus:border-transparent"
                      placeholder="e.g., Toronto, Mississauga"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="package" className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Package (Optional)
                  </label>
                  <select
                    id="package"
                    name="package"
                    value={formData.package}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#678FBB] focus:border-transparent"
                  >
                    <option value="">Select a package (optional)</option>
                    <option value="essential">Essential - Kick-Stop ($650)</option>
                    <option value="home-shield">Home Shield - Most Chosen ($1,180)</option>
                    <option value="guardian">Guardian Plan ($1,720)</option>
                    <option value="fortress">Fortress ($3,999)</option>
                    <option value="driveway-shield">Driveway Shield Add-On ($2,499)</option>
                    <option value="custom">Custom Solution</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    value={formData.notes}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#678FBB] focus:border-transparent"
                    placeholder="Tell us about any specific security concerns or questions..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#678FBB] text-white py-4 rounded-lg font-semibold text-lg hover:bg-[#5A7BA8] transition-colors"
                >
                  Book Free Safety Check
                </button>
              </form>

              <p className="mt-4 text-sm text-gray-600 text-center">
                We respond within 1 business day
              </p>
            </div>

            {/* Quick Call Option */}
            <div className="mt-8 text-center">
              <p className="text-gray-600 mb-4">Prefer to speak directly?</p>
              <a
                href="tel:+14165550123"
                className="inline-flex items-center space-x-2 bg-[#F3B21A] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#E5A519] transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>Call (416) 555-0123</span>
              </a>
            </div>
          </div>

          {/* Contact Info & Service Area */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="bg-blue-50 rounded-xl p-8">
              <h3 className="text-xl font-ethnocentric text-[#556478] mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Phone className="h-5 w-5 text-[#678FBB] mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">(416) 555-0123</p>
                    <p className="text-sm text-gray-600">Available 7 days a week</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Mail className="h-5 w-5 text-[#678FBB] mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">info@havenguard.ca</p>
                    <p className="text-sm text-gray-600">24-hour response guaranteed</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-[#678FBB] mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Service Area</p>
                    <p className="text-sm text-gray-600">GTA & surrounding Ontario communities</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Area Map */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-xl font-ethnocentric text-[#556478] mb-6">
                Our Service Area
              </h3>
              
              <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center mb-6">
                <div className="text-center text-gray-500">
                  <MapPin className="h-12 w-12 mx-auto mb-2" />
                  <p className="font-medium">Service Area Map</p>
                  <p className="text-sm">Interactive map coming soon</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold text-[#556478] mb-2">Primary Coverage:</h4>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Toronto</li>
                    <li>• Mississauga</li>
                    <li>• Brampton</li>
                    <li>• Markham</li>
                    <li>• Vaughan</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-[#556478] mb-2">Extended Areas:</h4>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Richmond Hill</li>
                    <li>• Oakville</li>
                    <li>• Burlington</li>
                    <li>• Ajax</li>
                    <li>• Pickering</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* What to Expect */}
            <div className="bg-[#556478] text-white rounded-xl p-8">
              <h3 className="text-xl font-ethnocentric text-[#F3B21A] mb-6">
                What to Expect
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-[#F3B21A] mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium mb-1">Free 20-Point Assessment</p>
                    <p className="text-sm opacity-90">Complete vulnerability check of doors, windows, and exterior</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-[#F3B21A] mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium mb-1">Custom Recommendations</p>
                    <p className="text-sm opacity-90">Tailored security plan based on your home and budget</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-[#F3B21A] mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium mb-1">No Pressure Consultation</p>
                    <p className="text-sm opacity-90">Professional advice without pushy sales tactics</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;