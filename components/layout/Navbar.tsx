
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Order Form', href: '#order-form' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-xl py-3 border-b border-amber-100' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-11 h-11 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center text-white font-serif font-black text-2xl shadow-lg group-hover:rotate-12 transition-transform duration-300">A</div>
            <div className="flex flex-col">
              <span className={`text-xl font-serif font-black tracking-tighter leading-none transition-colors ${isScrolled ? 'text-amber-900' : 'text-stone-900'}`}>
                AL-ASAL GOLD
              </span>
              <span className={`text-[10px] font-bold uppercase tracking-[0.3em] transition-colors ${isScrolled ? 'text-amber-600' : 'text-stone-500'}`}>
                Pure Honey
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`px-4 py-2 text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:text-amber-600 rounded-full hover:bg-amber-50/50 ${isScrolled ? 'text-stone-700' : 'text-stone-800'}`}
                >
                  {link.name}
                </a>
              ))}
              <div className="ml-4 pl-4 border-l border-amber-200">
                <a 
                  href="#order-form" 
                  onClick={(e) => handleLinkClick(e, '#order-form')}
                  className="bg-amber-600 text-white px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest shadow-lg shadow-amber-200 hover:bg-amber-700 transition-all active:scale-95"
                >
                  Order
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-3 rounded-2xl bg-amber-50 text-amber-800 hover:text-amber-600 focus:outline-none transition-colors"
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden fixed inset-0 z-40 bg-stone-900/40 backdrop-blur-sm transition-opacity duration-300 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMenuOpen(false)}></div>
      
      {/* Mobile Menu Drawer */}
      <div className={`md:hidden fixed top-0 right-0 h-full w-[80%] max-w-sm bg-white z-50 shadow-2xl transition-transform duration-500 ease-in-out transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex flex-col h-full">
          <div className="flex justify-between items-center mb-12">
            <span className="text-2xl font-serif font-black text-amber-900 tracking-tighter">Menu</span>
            <button onClick={() => setIsMenuOpen(false)} className="p-2 text-stone-400 hover:text-amber-600">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-2xl font-serif font-bold text-stone-800 hover:text-amber-600 transition-colors py-2 border-b border-stone-50"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="mt-auto">
            <a 
              href="#order-form" 
              onClick={(e) => handleLinkClick(e, '#order-form')}
              className="block w-full text-center bg-amber-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest"
            >
              Start Order
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
