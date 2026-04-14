'use client';

import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Clock, User } from 'lucide-react';

const blogPosts = [
  {
    title: 'How to build an eCommerce platform in India',
    excerpt: 'Navigating local payment gateways, logistics integrations, and GST-ready invoicing for the Indian market.',
    author: 'GOBT Team',
    date: 'April 10, 2024',
    readTime: '8 min read',
    tags: ['eCommerce', 'India', 'Tech'],
    image: '🛒'
  },
  {
    title: 'Why most startups fail at tech',
    excerpt: 'Avoiding common pitfalls: Over-engineering, choosing the wrong stack, and ignoring user feedback during MVP.',
    author: 'Founder, GOBT',
    date: 'April 5, 2024',
    readTime: '6 min read',
    tags: ['Startups', 'Strategy'],
    image: '🚀'
  },
  {
    title: 'MVP vs Full Product — what should you choose?',
    excerpt: 'A guide for non-technical founders on prioritizing features to launch faster and cheaper.',
    author: 'Tech Lead, GOBT',
    date: 'March 28, 2024',
    readTime: '10 min read',
    tags: ['MVP', 'Product'],
    image: '🛠️'
  }
];

export default function Blog() {
  return (
    <section id="blog" className="section-padding relative overflow-hidden">
      <div className="orb w-80 h-80 bg-blue-600/5 top-0 left-1/2 -translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="tag mb-4 inline-block">Insights</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text-2">GOBT</span>{' '}
            <span className="gradient-text">Journal</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Thoughts on technology, business growth, and product strategy.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post, i) => (PostCard(post, i)))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <button className="px-8 py-3 rounded-xl border border-[#1e293b] text-slate-300 hover:text-white hover:border-cyan-400/40 transition-all">
            Browse All Articles
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function PostCard(post: any, i: number) {
  return (
    <motion.div
      key={post.title}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      viewport={{ once: true }}
      className="group relative rounded-2xl bg-[#0f172a] border border-[#1e293b] p-6 hover:border-cyan-500/30 transition-all card-hover"
    >
      <div className="text-4xl mb-6 flex items-center justify-center w-14 h-14 rounded-xl bg-slate-800/50 group-hover:scale-110 transition-transform">
        {post.image}
      </div>
      
      <div className="flex items-center gap-2 mb-3">
        {post.tags.map((tag: string) => (
          <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 py-0.5 px-2 rounded-full bg-cyan-400/10 border border-cyan-400/20">
            {tag}
          </span>
        ))}
      </div>

      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
        {post.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2">
        {post.excerpt}
      </p>

      <div className="mt-auto pt-6 border-t border-[#1e293b] flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <User className="w-3 h-3" />
            {post.author}
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3 h-3" />
            {post.readTime}
          </div>
        </div>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-cyan-400" />
      </div>
      
      <a href="#" className="absolute inset-0 z-10" />
    </motion.div>
  );
}
