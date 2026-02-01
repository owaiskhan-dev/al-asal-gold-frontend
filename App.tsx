
import React from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './components/weigde/Home';
import About from './components/weigde/About';
import Products from './components/weigde/Products';
import OrderForm from './components/weigde/OrderForm';
import Gallery from './components/weigde/Gallery';
import Contact from './components/weigde/Contact';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main>
        <Home />
        <About />
        <Products />
        <OrderForm />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
