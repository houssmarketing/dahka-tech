import React from 'react';
import PostCard from '../shared/PostCard';

const posts = [
  {
    id: 1,
    title: "10 ChatGPT Prompts That Actually Generate Sales",
    excerpt: "Stop asking AI to 'write a blog post'. Learn the exact prompts that professional copywriters use to structure high-converting landing pages.",
    category: "AI & Automation",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    readTime: "4 min read",
    date: "Oct 22, 2024",
    author: {
      name: "Sarah Jenkins",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100"
    }
  },
  {
    id: 2,
    title: "The Zero-Dollar Marketing Stack for 2024",
    excerpt: "You don't need a massive budget to launch your next idea. Here is our curated list of enterprise-grade tools that are completely free.",
    category: "Marketing Secrets",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    readTime: "7 min read",
    date: "Oct 20, 2024",
    author: {
      name: "Mike Ross",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100"
    }
  },
  {
    id: 3,
    title: "Why Your Newsletter is Dead (And How to Revive It)",
    excerpt: "Are open rates dropping? It might be your subject lines, or it might be that your content lacks the 'Morning Coffee' vibe. Let's fix that.",
    category: "Content Creation",
    image: "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?auto=format&fit=crop&q=80&w=800",
    readTime: "5 min read",
    date: "Oct 18, 2024",
    author: {
      name: "Elena Torres",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100"
    }
  },
  {
    id: 4,
    title: "Scale Your Agency With No-Code Automation",
    excerpt: "How we replaced 3 full-time roles with Zapier and Make.com integrations, saving time and massively increasing our profit margins.",
    category: "Online Business",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    readTime: "8 min read",
    date: "Oct 15, 2024",
    author: {
      name: "Alex Chen",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100"
    }
  },
  {
    id: 5,
    title: "Demystifying the TikTok Algorithm",
    excerpt: "We analyzed 1,000 viral videos in the tech niche. The results will change how you approach short-form video content forever.",
    category: "Marketing Secrets",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
    readTime: "6 min read",
    date: "Oct 12, 2024",
    author: {
      name: "Sarah Jenkins",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100"
    }
  },
  {
    id: 6,
    title: "Can AI Build a Profitable SaaS in a Weekend?",
    excerpt: "We put Cursor and Claude to the test. Here is a step-by-step breakdown of building, deploying, and monetizing a micro-SaaS in 48 hours.",
    category: "AI & Automation",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
    readTime: "12 min read",
    date: "Oct 10, 2024",
    author: {
      name: "Mike Ross",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100"
    }
  }
];

const PostGrid = () => {
  return (
    <section className="py-12 md:py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-black text-brand-dark tracking-tight mb-4">
              Latest <span className="text-brand-orange">Insights</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Actionable guides and strategies delivered directly to your screen. No fluff, just the good stuff.
            </p>
          </div>
          
          {/* Category Filter Pills */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
            {['All', 'AI & Automation', 'Marketing', 'Business'].map((cat, idx) => (
              <button 
                key={idx}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                  idx === 0 
                    ? 'bg-brand-dark text-white' 
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-yellow hover:text-brand-dark'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} {...post} />
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="bg-white hover:bg-gray-50 text-brand-dark border-2 border-gray-200 px-8 py-3.5 rounded-full font-bold hover:border-brand-orange transition-all duration-300 shadow-sm">
            Load More Posts
          </button>
        </div>
      </div>
    </section>
  );
};

export default PostGrid;
