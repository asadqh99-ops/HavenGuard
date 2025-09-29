import React from 'react';
import { Phone } from 'lucide-react';

const StickyCall = () => {
  return (
    <div className="fixed bottom-4 right-4 z-50 md:hidden">
      <a
        href="tel:+14165550123"
        className="bg-[#F3B21A] text-white p-4 rounded-full shadow-lg hover:bg-[#E5A519] transition-colors flex items-center justify-center animate-pulse"
      >
        <Phone size={24} />
      </a>
    </div>
  );
};

export default StickyCall;