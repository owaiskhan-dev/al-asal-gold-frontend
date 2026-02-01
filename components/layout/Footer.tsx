
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 py-16 px-4 sm:px-6 lg:px-8 border-t border-amber-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-serif font-bold text-amber-500 mb-4 tracking-tight">AL-ASAL GOLD</h2>
            <p className="text-stone-400 max-w-sm leading-relaxed mb-6">
              Dedicated to the legacy of pure honey. Sourced from the untouched wilderness, we bring you "Liquid Gold" that nourishes both body and soul. Experience the essence of nature in every drop.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'instagram', 'twitter', 'linkedin'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all duration-300">
                  <span className="sr-only">{social}</span>
                  <div className="w-4 h-4 bg-current rounded-sm"></div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#home" className="hover:text-amber-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-amber-500 transition-colors">About Us</a></li>
              <li><a href="#products" className="hover:text-amber-500 transition-colors">Our Collection</a></li>
              <li><a href="#gallery" className="hover:text-amber-500 transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Legal</h3>
            <ul className="space-y-4 text-stone-400">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Shipping Info</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center text-sm text-stone-500">
          <p>&copy; {new Date().getFullYear()} AL-ASAL GOLD. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Crafted for Excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
