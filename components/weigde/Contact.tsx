
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-stone-50 border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-4">Get In Touch</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-8 leading-tight">We Love to Hear From Our Community</h3>
            <p className="text-stone-600 text-lg mb-12 leading-relaxed">
              Have questions about our sourcing? Interested in wholesale opportunities? Or just want to say hi? Reach out to us through any of these channels.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-400 uppercase tracking-tighter">Phone & Whatsapp</p>
                  <p className="text-xl font-bold text-stone-900">+92 333 1234567</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-400 uppercase tracking-tighter">Email Support</p>
                  <p className="text-xl font-bold text-stone-900">hello@al-asalgold.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-400 uppercase tracking-tighter">Headquarters</p>
                  <p className="text-xl font-bold text-stone-900">Elite Business Center, Islamabad</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
             <div className="absolute -inset-4 bg-amber-200 rounded-[3rem] blur-2xl opacity-20"></div>
             <div className="relative bg-white p-12 rounded-[3rem] shadow-xl border border-stone-100">
               <h4 className="text-2xl font-serif font-bold text-stone-900 mb-6">Stay Connected</h4>
               <p className="text-stone-500 mb-8">Follow our journey on social media for exclusive updates and behind-the-scenes content.</p>
               <div className="grid grid-cols-2 gap-4">
                  <a href="#" className="flex items-center gap-4 p-4 rounded-2xl bg-stone-50 hover:bg-amber-50 transition-colors">
                    <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center text-white">f</div>
                    <span className="font-bold text-stone-700">Facebook</span>
                  </a>
                  <a href="#" className="flex items-center gap-4 p-4 rounded-2xl bg-stone-50 hover:bg-amber-50 transition-colors">
                    <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center text-white">i</div>
                    <span className="font-bold text-stone-700">Instagram</span>
                  </a>
                  <a href="#" className="flex items-center gap-4 p-4 rounded-2xl bg-stone-50 hover:bg-amber-50 transition-colors">
                    <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center text-white">t</div>
                    <span className="font-bold text-stone-700">Twitter</span>
                  </a>
                  <a href="#" className="flex items-center gap-4 p-4 rounded-2xl bg-stone-50 hover:bg-amber-50 transition-colors">
                    <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center text-white">l</div>
                    <span className="font-bold text-stone-700">LinkedIn</span>
                  </a>
               </div>
               <div className="mt-12 p-6 bg-amber-900 rounded-2xl text-white text-center">
                 <p className="text-sm font-medium">Join 5,000+ Honey Lovers</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
