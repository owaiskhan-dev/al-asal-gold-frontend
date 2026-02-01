
import React from 'react';
import Button from '../shares/Button';

const Home: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Abstract Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-amber-50/50 -skew-x-6 transform translate-x-20 hidden lg:block"></div>
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-sm font-semibold tracking-wide uppercase">
              Premium Natural Quality
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-black text-stone-900 leading-[1.1]">
              The Gold of Nature, <br />
              <span className="text-amber-600">Purest Honey.</span>
            </h1>
            <p className="text-xl text-stone-600 max-w-xl leading-relaxed">
              Experience the untainted sweetness of AL-ASAL GOLD. Harvested from the heart of pristine forests, our honey is 100% organic, raw, and packed with life-enhancing nutrients.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button onClick={() => scrollToSection('products')}>Explore Collection</Button>
              <Button variant="outline" onClick={() => scrollToSection('order-form')}>Order Now</Button>
            </div>
            
            <div className="flex items-center gap-8 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-stone-900">100%</div>
                <div className="text-xs text-stone-500 uppercase tracking-tighter">Organic</div>
              </div>
              <div className="w-px h-10 bg-stone-200"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-stone-900">Premium</div>
                <div className="text-xs text-stone-500 uppercase tracking-tighter">Sourcing</div>
              </div>
              <div className="w-px h-10 bg-stone-200"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-stone-900">Lab</div>
                <div className="text-xs text-stone-500 uppercase tracking-tighter">Tested</div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-amber-400 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <img 
              src="https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fEFMLUFTQUwlMjBHT0xEJTIwaG9uZXklMjBib3R0bGV8ZW58MHx8MHx8fDA%3D" 
              alt="Premium Honey Jar" 
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce-slow">
              <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
              </div>
              <div>
                <p className="font-bold text-stone-900">Nature's Best</p>
                <p className="text-xs text-stone-500">Pure & Unfiltered</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
