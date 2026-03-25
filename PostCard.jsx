import React from 'react';
import { Clock, ArrowUpRight } from 'lucide-react';

const PostCard = ({ title, excerpt, category, image, readTime, date, author }) => {
  return (
    <article className="group bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-brand-yellow/10 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-brand-dark px-3 py-1 rounded-full text-xs font-bold shadow-sm">
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center text-gray-400 text-xs font-medium mb-3 space-x-3">
          <span className="flex items-center">
            <Clock size={14} className="mr-1.5" />
            {readTime}
          </span>
          <span>•</span>
          <span>{date}</span>
        </div>
        
        <h3 className="text-xl font-bold text-brand-dark mb-3 leading-snug group-hover:text-brand-orange transition-colors">
          {title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow">
          {excerpt}
        </p>
        
        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <div className="flex items-center">
            <img 
              src={author.avatar} 
              alt={author.name} 
              className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
            />
            <span className="ml-2 text-sm font-bold text-brand-dark">{author.name}</span>
          </div>
          
          <div className="text-gray-400 group-hover:text-brand-orange transition-colors">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
