
import React, { useState } from 'react';
import Button from '../shares/Button';

const OrderForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    honeyType: 'raw',
    quantity: '1',
    location: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your order request! Our team will contact you shortly to confirm delivery.');
    // In a real app, logic would go here
  };

  const inputStyles = "w-full px-5 py-4 bg-white border border-stone-200 rounded-2xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none placeholder:text-stone-400";

  return (
    <section id="order-form" className="py-24 bg-amber-50/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row">
          <div className="bg-amber-600 md:w-1/3 p-12 text-white flex flex-col justify-center">
            <h3 className="text-3xl font-serif font-bold mb-6">Reserve Your Jar</h3>
            <p className="text-amber-100 mb-8 leading-relaxed">
              Fill out the form to request a premium order. We personally verify every request to ensure the highest quality experience.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-amber-500/50 rounded-lg">🍯</div>
                <p className="text-sm">Priority Shipping Available</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-amber-500/50 rounded-lg">✅</div>
                <p className="text-sm">Cash on Delivery</p>
              </div>
            </div>
          </div>
          
          <div className="flex-grow p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Enter your name"
                    className={inputStyles}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2 ml-1">Phone Number</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="+92 000 0000000"
                    className={inputStyles}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2 ml-1">Honey Type</label>
                  <select 
                    className={inputStyles}
                    onChange={(e) => setFormData({...formData, honeyType: e.target.value})}
                  >
                    <option value="raw">Raw Wild Honey</option>
                    <option value="sidr">Royal Sidr Honey</option>
                    <option value="acacia">Acacia Honey</option>
                    <option value="organic">Organic Forest Honey</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2 ml-1">Quantity (Jars)</label>
                  <input 
                    type="number" 
                    min="1" 
                    defaultValue="1"
                    className={inputStyles}
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2 ml-1">Delivery Location</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Street address, City"
                  className={inputStyles}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2 ml-1">Notes (Optional)</label>
                <textarea 
                  rows={3}
                  placeholder="Any special instructions?"
                  className={inputStyles}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <Button type="submit" className="w-full">Confirm Order Request</Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;
