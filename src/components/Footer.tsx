import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, MapPin, Phone, Mail, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#556478] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Trust Blurb */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/Safe Haven Security copy copy.PNG" 
                alt="HavenGuard Security Logo" 
                className="h-14 w-auto"
              />
              <span className="text-xl font-ethnocentric-brand">HAVENGUARD</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Ontario's trusted physical home security specialists. We harden your doors, windows, and exterior with proven deterrents—no monthly contracts, just lasting protection.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-gray-400 hover:text-[#F3B21A] cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-gray-400 hover:text-[#F3B21A] cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-gray-400 hover:text-[#F3B21A] cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/packages" className="text-gray-300 hover:text-[#F3B21A] transition-colors">Packages</Link></li>
              <li><Link to="/products" className="text-gray-300 hover:text-[#F3B21A] transition-colors">Products</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-[#F3B21A] transition-colors">About</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-[#F3B21A] transition-colors">Blog</Link></li>
              <li><Link to="/faq" className="text-gray-300 hover:text-[#F3B21A] transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-[#F3B21A] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-[#F3B21A]" />
                <span className="text-gray-300 text-sm">GTA & Ontario</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-[#F3B21A]" />
                <span className="text-gray-300 text-sm">(416) 555-0123</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-[#F3B21A]" />
                <span className="text-gray-300 text-sm">info@havenguard.ca</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 HavenGuard Security. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-[#F3B21A] text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-[#F3B21A] text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;