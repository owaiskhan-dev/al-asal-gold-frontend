
import React, { useState } from 'react';
import Button from '../shares/Button';

const Products: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  const allProducts = [
    {
      id: 1,
      name: "Raw Wild Honey",
      tag: "Best Seller",
      desc: "Untouched and unfiltered, carrying the raw potency of wildflowers.",
      price: "$45.00",
      image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 2,
      name: "Royal Sidr Honey",
      tag: "Premium",
      desc: "Known as the most expensive honey, sourced from ancient Sidr trees.",
      price: "$89.00",
      image: "https://images.unsplash.com/photo-1471943311424-646960669fbc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Um95YWwlMjBTaWRyJTIwSG9uZXl8ZW58MHx8MHx8fDA%3D"
    },
    {
      id: 3,
      name: "Acacia Honey",
      tag: "Light & Floral",
      desc: "Delicate flavor with hints of vanilla, perfect for sweetening tea.",
      price: "$38.00",
      image: "https://media.istockphoto.com/id/927576070/photo/acacia-honey-and-flowering-acacia.webp?a=1&b=1&s=612x612&w=0&k=20&c=0Hm9GdYgdjnv13Jrtgm9lBgRW0Lb9BFqFW5wj-GgvR8="
    },
    {
      id: 4,
      name: "Forest Organic Honey",
      tag: "Deep & Rich",
      desc: "Complex, dark honey with a robust flavor profile from forest blooms.",
      price: "$42.00",
      image: "https://plus.unsplash.com/premium_photo-1726880614839-faa6caa3b3d4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8b3JnYW5pYyUyMGhvbmV5fGVufDB8fDB8fHww"
    },
    {
      id: 5,
      name: "Manuka Gold UMF 15+",
      tag: "Medicinal",
      desc: "Rare high-grade Manuka with exceptional anti-bacterial properties.",
      price: "$120.00",
      image: "https://images.unsplash.com/photo-1675419940477-c6924c7e25b2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8TWFudWthJTIwR29sZCUyMFVNRiUyMDE1JTJCJTIwaG9uZXl8ZW58MHx8MHx8fDA%3D"
    },
    {
      id: 6,
      name: "White Clover Honey",
      tag: "Creamy Texture",
      desc: "Mild, sweet flavor with a smooth, fudge-like consistency.",
      price: "$32.00",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnPB62kkwW_XGxeSTGMxSxDKahIwUynNpheA&s"
    },
    {
      id: 7,
      name: "Eucalyptus Essence",
      tag: "Refreshing",
      desc: "Distinctive herbal notes with a cooling finish, great for wellness.",
      price: "$36.00",
      image: "https://images.unsplash.com/photo-1579100885689-66dcd1a0c9b9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8RXVjYWx5cHR1cyUyMEVzc2VuY2UlMjBIb25leXxlbnwwfHwwfHx8MA%3D%3D"
    },
    {
      id: 8,
      name: "Orange Blossom",
      tag: "Citrus Notes",
      desc: "Infused with the scent of Mediterranean citrus groves.",
      price: "$40.00",
      image: "https://media.istockphoto.com/id/2234965377/photo/glass-jar-full-of-honey-on-a-colored-background-honey-bottle-mock-up.webp?a=1&b=1&s=612x612&w=0&k=20&c=4YdY3rbnI0RDgjHvBHj3m0i8ztjkSv4qE_qgG3ZQ4uM="
    }
  ];

  const visibleProducts = showAll ? allProducts : allProducts.slice(0, 4);

  const scrollToOrder = () => {
    const element = document.getElementById('order-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleProducts = () => {
    setShowAll(!showAll);
    if (showAll) {
      const element = document.getElementById('products');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="products" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-4">Our Curated Collection</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 leading-tight">Handpicked Liquid Gold For Your Wellness</h3>
          </div>
          <p className="text-stone-500 max-w-sm">Discover our range of premium varieties, each with unique healing properties and flavor profiles.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 transition-all duration-700">
          {visibleProducts.map((product) => (
            <div key={product.id} className="group flex flex-col bg-stone-50 rounded-[2rem] overflow-hidden border border-transparent hover:border-amber-200 hover:bg-white transition-all duration-500 shadow-sm hover:shadow-2xl animate-fade-in">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-amber-800 text-[10px] font-bold uppercase rounded-full shadow-sm">
                    {product.tag}
                  </span>
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <h4 className="text-xl font-serif font-bold text-stone-900 mb-2">{product.name}</h4>
                <p className="text-stone-500 text-sm mb-6 leading-relaxed flex-grow">
                  {product.desc}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-2xl font-bold text-amber-700">{product.price}</span>
                  <button 
                    onClick={scrollToOrder}
                    className="w-10 h-10 rounded-full bg-stone-900 text-white flex items-center justify-center hover:bg-amber-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button variant="outline" onClick={handleToggleProducts}>
            {showAll ? 'Show Less' : 'View All Varieties'}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Products;
