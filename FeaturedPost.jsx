import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';

const FeaturedPost = () => {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark tracking-tight">
            Freshly <span className="text-brand-orange">Brewed</span>
          </h2>
          <a href="#" className="hidden md:flex items-center text-brand-orange font-bold hover:text-orange-600 group">
            View all posts 
            <ArrowRight size={20} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="group relative bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-brand-yellow/10 transition-all duration-500 flex flex-col lg:flex-row">
          {/* Image */}
          <div className="w-full lg:w-1/2 overflow-hidden relative">
            <img 
              src="https://images.unsplash.com/photo-1620712948286-9ac58aa1ceaa?auto=format&fit=crop&q=80&w=1200" 
              alt="Analytics and AI dashboard" 
              className="w-full h-72 lg:h-[450px] object-cover transform group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute top-6 left-6 flex space-x-2">
              <span className="bg-white/90 backdrop-blur-sm text-brand-dark px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
                Marketing Secrets
              </span>
              <span className="bg-brand-orange/90 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
                AI
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
            <div className="flex items-center text-gray-500 text-sm font-medium mb-4 space-x-4">
              <span className="flex items-center">
                <Clock size={16} className="mr-1.5" />
                5 min read
              </span>
              <span>•</span>
              <span>Oct 24, 2024</span>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-black text-brand-dark mb-4 leading-tight group-hover:text-brand-orange transition-colors duration-300">
              How to Automate Your Content Creation Without Losing Your Soul
            </h3>
            
            <p className="text-gray-600 text-lg mb-8 line-clamp-3 leading-relaxed">
              Discover the exact AI workflows and tools we use to generate high-quality content 10x faster. We're breaking down the complex prompt engineering into simple, easy-to-follow steps anyone can master before their morning coffee gets cold.
            </p>
            
            <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
              <div className="flex items-center">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100" 
                  alt="Author" 
                  className="w-12 h-12 rounded-full border-2 border-white shadow-sm"
                />
                <div className="ml-3">
                  <p className="text-sm font-bold text-brand-dark">Alex Chen</p>
                  <p className="text-xs text-gray-500">Chief Brew Officer</p>
                </div>
              </div>
              
              <button className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center text-brand-dark group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                <ArrowRight size={24} className="group-hover:-rotate-45 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 md:hidden">
          <a href="#" className="flex items-center justify-center text-brand-orange font-bold hover:text-orange-600 group">
            View all posts 
            <ArrowRight size={20} className="ml-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPost;
