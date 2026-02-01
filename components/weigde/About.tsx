
import React from 'react';

const About: React.FC = () => {
  const pillars = [
    {
      emoji: "🐝",
      title: "Natural Sourcing",
      desc: "Our bees forage in wild, untouched landscapes, ensuring the honey is infused with the essence of diverse floral nectars from remote mountain peaks and deep forests."
    },
    {
      emoji: "🍯",
      title: "Absolute Purity",
      desc: "Zero additives, zero processing. We believe in keeping the 'Honey' exactly as nature intended—unfiltered, unpasteurized, and full of its natural enzymes."
    },
    {
      emoji: "✨",
      title: "Health Benefits",
      desc: "Rich in antioxidants and natural healing properties, AL-ASAL GOLD serves as a powerful immunity booster and a natural source of sustainable energy for your daily life."
    }
  ];

  return (
    <section id="about" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-amber-600 uppercase tracking-[0.3em] mb-4">The Essence of Life</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">What is Honey?</h3>
          <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
          <p className="mt-8 text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed italic font-serif">
            "Honey is more than just a sweetener; it is a golden legacy of health, a gift from the bees that has nourished civilizations for millennia."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm border border-stone-100 hover:shadow-xl transition-all duration-500 group">
              <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-amber-100 group-hover:scale-110 transition-all duration-300">
                <span className="text-3xl">{pillar.emoji}</span>
              </div>
              <h4 className="text-xl font-bold text-stone-900 mb-4 font-serif">{pillar.title}</h4>
              <p className="text-stone-600 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col lg:flex-row items-center gap-12 bg-amber-900 text-white p-8 md:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500 opacity-10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="lg:w-1/2 relative z-10">
            <h3 className="text-3xl font-serif font-bold mb-6">The Golden Standard of Quality</h3>
            <p className="text-amber-100/80 leading-relaxed mb-8">
              At AL-ASAL GOLD, we monitor every step from the hive to the jar. Our rigorous testing ensures that every spoonful you enjoy meets the highest international standards of organic purity. No chemicals, no pesticides, just pure natural sweetness.
            </p>
            <ul className="space-y-4">
              {["Cold Pressed extraction", "Eco-friendly harvesting", "Single-origin hives"].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center">
                    <svg className="w-3 h-3 text-amber-900" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
                  </div>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1675599634119-8bbd3f392044?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fEhvbmV5JTIwTmF0dXJlJTIwQmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D" 
              className="rounded-2xl shadow-lg hover:grayscale transition-all duration-700"
              alt="Nature Background"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
