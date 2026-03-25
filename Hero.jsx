import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-brand-light pt-16 md:pt-24 pb-20 md:pb-32">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-yellow/20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-brand-orange/10 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm border border-brand-yellow/50 rounded-full px-4 py-1.5 mb-6 text-sm font-medium text-brand-orange">
              <Sparkles size={16} className="text-brand-orange" />
              <span>Your Daily Tech Coffee</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-brand-dark leading-[1.1] mb-6 tracking-tight">
              Tech & Business, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500">
                Without the Jargon.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
              We simplify AI, marketing secrets, and online business with a smile. No boring corporate talk, just actionable insights served fresh daily.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="bg-brand-dark hover:bg-black text-white px-8 py-3.5 rounded-full font-bold shadow-xl shadow-brand-dark/20 hover:-translate-y-1 transition-all duration-300 flex items-center group">
                Start Reading
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white hover:bg-gray-50 text-brand-dark border-2 border-gray-100 px-8 py-3.5 rounded-full font-bold hover:border-brand-yellow/50 transition-all duration-300">
                Explore Topics
              </button>
            </div>
          </div>

          {/* Graphic / Illustration */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-yellow/40 to-brand-orange/20 rounded-3xl rotate-3 scale-105 transform -z-10 transition-transform hover:rotate-6 duration-500"></div>
            <div className="bg-white p-2 rounded-3xl shadow-xl border border-white/50 relative overflow-hidden group">
              <div className="absolute inset-0 bg-brand-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000" 
                alt="Colorful desk setup with coffee and tech, representing modern friendly business" 
                className="w-full h-[400px] md:h-[500px] object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Floating Badge */}
              <div className="absolute top-6 -left-6 bg-white py-3 px-6 rounded-2xl shadow-xl flex items-center space-x-3 z-20 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="bg-brand-yellow rounded-full p-2">
                  <span className="text-2xl">☕</span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Morning Post</p>
                  <p className="font-bold text-brand-dark">AI Demystified</p>
                </div>
              </div>

            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
