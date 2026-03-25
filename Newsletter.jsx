import React from 'react';
import { Send, Coffee, Star } from 'lucide-react';

const Newsletter = () => {
  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Playful Background Elements */}
      <div className="absolute top-10 left-10 text-brand-yellow/30 transform -rotate-12 animate-pulse">
        <Star size={48} fill="currentColor" />
      </div>
      <div className="absolute bottom-10 right-10 text-brand-orange/20 transform rotate-12">
        <Coffee size={64} />
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-br from-brand-yellow/20 via-brand-orange/10 to-transparent rounded-3xl p-8 md:p-16 border border-brand-yellow/30 shadow-xl shadow-brand-yellow/5 text-center relative overflow-hidden">
          
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-md text-brand-orange mb-6">
            <Send size={32} className="ml-1" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-6 tracking-tight">
            Join the <span className="text-brand-orange">Morning Coffee</span> Club
          </h2>
          
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
            Get our best AI tips, marketing secrets, and actionable business advice delivered straight to your inbox every Tuesday and Thursday. No spam, ever.
          </p>
          
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4 mb-6" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address..." 
              required
              className="flex-grow px-6 py-4 rounded-full border-2 border-white shadow-sm focus:outline-none focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/20 transition-all text-gray-700 bg-white"
            />
            <button 
              type="submit"
              className="bg-brand-dark hover:bg-black text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-brand-dark/20 hover:-translate-y-1 transition-all duration-300 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
          
          <p className="text-sm text-gray-500 font-medium">
            Join 10,000+ founders, marketers, and creators building the future.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
