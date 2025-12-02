'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, User, ArrowRight, MessageCircle, Heart, Share2, BookOpen } from 'lucide-react';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

// Blog post data (in a real app, this would come from a CMS or database)
const blogPosts = [
  {
    id: 1,
    title: "Building Responsive Layouts with Modern CSS",
    excerpt: "Explore the latest CSS techniques for creating responsive layouts that work seamlessly across all devices and screen sizes.",
    content: `# Building Responsive Layouts with Modern CSS

In today's multi-device world, creating responsive layouts is more important than ever. Let's explore the latest CSS techniques that make responsive design easier and more powerful.

## CSS Grid and Flexbox

CSS Grid and Flexbox are the two most powerful layout tools in modern CSS. While they serve different purposes, they work beautifully together.

### CSS Grid for Two-Dimensional Layouts

CSS Grid excels at creating complex two-dimensional layouts:

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}
\`\`\`

### Flexbox for One-Dimensional Layouts

Flexbox is perfect for arranging items in a single dimension:

\`\`\`css
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
\`\`\`

## Container Queries

Container queries are a game-changer for component-based responsive design:

\`\`\`css
.card-container {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}
\`\`\`

## Modern Responsive Units

Using modern CSS units can make your designs more flexible:

- \`clamp()\`: Responsive values with min/max bounds
- \`min()\`: Minimum of two values
- \`max()\`: Maximum of two values

\`\`\`css
.text {
  font-size: clamp(1rem, 2.5vw, 2rem);
}
\`\`\`

## Conclusion

Modern CSS provides powerful tools for creating responsive layouts. By combining Grid, Flexbox, Container Queries, and modern units, we can create designs that adapt beautifully to any screen size.`,
    author: "John Developer",
    date: "2024-01-15",
    readTime: "8 min read",
    category: "CSS",
    tags: ["CSS", "Responsive Design", "Grid", "Flexbox"],
    image: "css-layouts",
    featured: true,
    likes: 42,
    comments: 8
  },
  {
    id: 2,
    title: "Advanced React Patterns for Better Code",
    excerpt: "Learn advanced React patterns that will help you write cleaner, more maintainable, and more performant React applications.",
    content: `# Advanced React Patterns for Better Code

As React applications grow in complexity, implementing advanced patterns becomes crucial for maintainability and performance.

## Compound Components

Compound components allow you to create flexible and expressive APIs:

\`\`\`jsx
const Menu = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <MenuContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </MenuContext.Provider>
  );
};

const MenuToggle = ({ children }) => {
  const { isOpen, setIsOpen } = useContext(MenuContext);
  return (
    <button onClick={() => setIsOpen(!isOpen)}>
      {children}
    </button>
  );
};
\`\`\`

## Render Props

Render props provide flexibility in sharing logic between components:

\`\`\`jsx
const MouseTracker = ({ render }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  return render(position);
};
\`\`\`

## Custom Hooks

Custom hooks are perfect for extracting and sharing component logic:

\`\`\`jsx
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
};
\`\`\`

## Conclusion

These patterns help create more maintainable and reusable React components. Choose the right pattern based on your specific use case.`,
    author: "John Developer",
    date: "2024-01-10",
    readTime: "12 min read",
    category: "React",
    tags: ["React", "JavaScript", "Patterns", "Hooks"],
    image: "react-patterns",
    featured: true,
    likes: 38,
    comments: 12
  },
  {
    id: 3,
    title: "Optimizing Web Performance",
    excerpt: "Discover proven techniques and tools to optimize your web applications for maximum performance and user experience.",
    content: `# Optimizing Web Performance

Web performance directly impacts user experience, conversion rates, and SEO. Let's explore key optimization strategies.

## Core Web Vitals

Focus on these essential metrics:

- **LCP (Largest Contentful Paint)**: Loading performance
- **FID (First Input Delay)**: Interactivity
- **CLS (Cumulative Layout Shift)**: Visual stability

## Image Optimization

Images often account for the majority of page weight:

\`\`\`html
<!-- Modern image formats -->
<picture>
  <source srcset="image.webp" type="image/webp">
  <source srcset="image.avif" type="image/avif">
  <img src="image.jpg" alt="Description" loading="lazy">
</picture>
\`\`\`

## Code Splitting

Implement code splitting to reduce initial bundle size:

\`\`\`javascript
// Dynamic imports
const LazyComponent = React.lazy(() => import('./LazyComponent'));

// Route-based splitting
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
\`\`\`

## Caching Strategies

Implement effective caching:

\`\`\`javascript
// Service Worker for offline caching
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('v1').then((cache) => {
      return cache.addAll([
        '/',
        '/styles/main.css',
        '/scripts/main.js'
      ]);
    })
  );
});
\`\`\`

## Monitoring and Testing

Regular performance monitoring is essential:

- Lighthouse audits
- WebPageTest
- Real User Monitoring (RUM)
- Performance budgets

## Conclusion

Performance optimization is an ongoing process. Regular monitoring and optimization ensure the best user experience.`,
    author: "John Developer",
    date: "2024-01-05",
    readTime: "10 min read",
    category: "Performance",
    tags: ["Performance", "Optimization", "Web Vitals", "Caching"],
    image: "performance",
    featured: false,
    likes: 29,
    comments: 6
  }
];

export default function Blog() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const postsRef = useRef<HTMLDivElement>(null);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      // Blog posts animation
      gsap.from(Array.from(postsRef.current?.children || []), {
        scrollTrigger: {
          trigger: postsRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getPostImage = (imageName: string) => {
    const gradients = {
      "css-layouts": "from-blue-400 to-purple-600",
      "react-patterns": "from-cyan-400 to-blue-600",
      "performance": "from-green-400 to-emerald-600"
    };
    return gradients[imageName as keyof typeof gradients] || "from-gray-400 to-gray-600";
  };

  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  if (selectedPost) {
    return (
      <div className="min-h-screen py-20">
        <div className="container mx-auto px-6">
          <button 
            onClick={() => setSelectedPost(null)}
            className="mb-8 glass-card px-6 py-3 rounded-xl font-semibold text-gray-800 dark:text-gray-200 hover:bg-white/20 dark:hover:bg-black/30 transition-colors"
          >
            ← Back to Blog
          </button>
          
          <article className="glass-card rounded-3xl p-8 md:p-12 glass-glow max-w-4xl mx-auto">
            <header className="mb-8">
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                <span className="glass-card px-3 py-1 rounded-full">
                  {selectedPost.category}
                </span>
                <span>{selectedPost.date}</span>
                <span>{selectedPost.readTime}</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                {selectedPost.title}
              </h1>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-gray-700 dark:text-gray-300">{selectedPost.author}</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                    <span>{selectedPost.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span>{selectedPost.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </header>
            
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <div dangerouslySetInnerHTML={{ __html: selectedPost.content.replace(/\n/g, '<br>') }} />
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/10">
              <div className="flex flex-wrap gap-2">
                {selectedPost.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="glass-card px-3 py-1 rounded-full text-sm text-gray-700 dark:text-gray-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <section id="blog" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <div 
          ref={titleRef}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 dark:from-white dark:via-purple-200 dark:to-white bg-clip-text text-transparent">
            Blog & Insights
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            Sharing my thoughts, experiences, and tutorials on web development and technology
          </p>
        </div>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center">
              <BookOpen className="w-6 h-6 mr-2 text-purple-600 dark:text-purple-400" />
              Featured Posts
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <article
                  key={post.id}
                  className="glass-card rounded-2xl overflow-hidden glass-glow group cursor-pointer glass-floating"
                  onClick={() => setSelectedPost(post)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${getPostImage(post.image)} flex items-center justify-center`}>
                      <BookOpen className="w-16 h-16 text-white/50" />
                    </div>
                    <div className="absolute top-4 left-4 glass-card px-3 py-1 rounded-full text-xs font-semibold text-white">
                      Featured
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {post.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="w-4 h-4" />
                          {post.comments}
                        </span>
                      </div>
                      
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Regular Posts */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Latest Posts</h3>
          <div 
            ref={postsRef}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {regularPosts.map((post) => (
              <article
                key={post.id}
                className="glass-card rounded-2xl overflow-hidden glass-glow group cursor-pointer glass-floating"
                onClick={() => setSelectedPost(post)}
              >
                <div className="relative h-40 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${getPostImage(post.image)} flex items-center justify-center`}>
                    <BookOpen className="w-12 h-12 text-white/50" />
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                    <span className="glass-card px-2 py-1 rounded-full text-xs">
                      {post.category}
                    </span>
                    <span>{post.date}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-2 text-sm">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span>{post.readTime}</span>
                    <ArrowRight className="w-4 h-4 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* View All Posts Button */}
        <div className="text-center mt-12">
          <button className="glass-card glass-hover px-8 py-4 rounded-xl font-semibold text-gray-800 dark:text-gray-200 group">
            View All Posts
            <ArrowRight className="w-4 h-4 ml-2 inline-block group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}