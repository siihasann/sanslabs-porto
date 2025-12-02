'use client';

import { ThemeProvider } from 'next-themes';
import Background from '@/components/background';
import Navigation from '@/components/navigation';
import Hero from '@/components/hero';
import About from '@/components/about';
import Skills from '@/components/skills';
import Projects from '@/components/projects';
import Blog from '@/components/blog';
import Contact from '@/components/contact';

export default function Home() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="min-h-screen relative">
        <Background />
        <Navigation />
        
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Blog />
          <Contact />
        </main>
        
        {/* Footer */}
        <footer className="py-8 relative">
          <div className="container mx-auto px-6">
            <div className="glass-card rounded-2xl p-6 text-center">
              <p className="text-gray-700 dark:text-gray-300">
                © 2024 John Developer. Built with Next.js, GSAP, and lots of ☕
              </p>
            </div>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
}