
import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    { url: "https://images.unsplash.com/photo-1668822234480-32ef8a8bb90b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fFB1cmUlMjBHb2xkJTIwaG9uZXl8ZW58MHx8MHx8fDA%3D", title: "Pure Gold" },
    { url: "https://images.unsplash.com/photo-1682976368492-44492361f88d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TmF0dXJhbCUyMEZvcmVzdCUyMGhvbmV5JTIwYm90dGxlfGVufDB8fDB8fHww", title: "Natural Forest" },
    { url: "https://plus.unsplash.com/premium_photo-1669807973460-969c0d8e15ed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UmF3JTIwQ29tYiUyMGhvbmV5JTIwYm90dGxlfGVufDB8fDB8fHww", title: "Raw Comb" },
    { url: "https://plus.unsplash.com/premium_photo-1753390973924-e12b9ee9fbce?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U3dlZXQlMjBEcmlwJTIwaG9uZXklMjBib3R0bGV8ZW58MHx8MHx8fDA%3D", title: "Sweet Drip" },
    { url: "https://media.istockphoto.com/id/1323008560/photo/natural-cosmetics-ingredients-for-skincare-stock-photo.webp?a=1&b=1&s=612x612&w=0&k=20&c=lDfRM3DoaptdFtIrFq19VtthrOq6PxqEATS1qHn_V9s=", title: "Busy Workers" },
    { url: "https://images.unsplash.com/photo-1700798981631-8310abfc7f41?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8SmFyJTIwb2YlMjBMaWZlJTIwaG9uZXklMjBib3R0bGV8ZW58MHx8MHx8fDA%3D", title: "Jar of Life" }
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-4">Visual Journey</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">From the Wild to Your Home</h3>
          <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, i) => (
            <div key={i} className="relative group overflow-hidden rounded-3xl break-inside-avoid shadow-lg">
              <img 
                src={img.url} 
                alt={img.title}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <p className="text-white font-serif text-xl font-bold">{img.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
