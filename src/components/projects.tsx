'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github, Play, Star, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);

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

      // Projects grid animation
      gsap.from(projectsRef.current?.children || [], {
        scrollTrigger: {
          trigger: projectsRef.current,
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

      // Project cards hover effects
      const projectCards = Array.from(projectsRef.current?.children || []);
      projectCards.forEach((card) => {
        const cardElement = card as HTMLElement;
        const imageElement = cardElement.querySelector('[data-project-image]') as HTMLElement;
        const overlayElement = cardElement.querySelector('[data-project-overlay]') as HTMLElement;
        
        cardElement.addEventListener('mouseenter', () => {
          gsap.to(cardElement, {
            scale: 1.02,
            y: -5,
            duration: 0.3,
            ease: "power2.out"
          });
          
          if (imageElement) {
            gsap.to(imageElement, {
              scale: 1.1,
              duration: 0.4,
              ease: "power2.out"
            });
          }
          
          if (overlayElement) {
            gsap.to(overlayElement, {
              opacity: 1,
              duration: 0.3,
              ease: "power2.out"
            });
          }
        });

        cardElement.addEventListener('mouseleave', () => {
          gsap.to(cardElement, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out"
          });
          
          if (imageElement) {
            gsap.to(imageElement, {
              scale: 1,
              duration: 0.4,
              ease: "power2.out"
            });
          }
          
          if (overlayElement) {
            gsap.to(overlayElement, {
              opacity: 0,
              duration: 0.3,
              ease: "power2.out"
            });
          }
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A modern e-commerce platform built with Next.js, featuring real-time inventory management, secure payment processing, and responsive design.",
      image: "ecommerce",
      tech: ["Next.js", "TypeScript", "Stripe", "Tailwind CSS", "Prisma"],
      github: "#",
      demo: "#",
      featured: true,
      date: "2024",
      rating: 4.8
    },
    {
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      image: "taskapp",
      tech: ["React", "Node.js", "Socket.io", "MongoDB", "Express"],
      github: "#",
      demo: "#",
      featured: true,
      date: "2024",
      rating: 4.6
    },
    {
      title: "Weather Dashboard",
      description: "Beautiful weather dashboard with location-based forecasts, interactive maps, and detailed meteorological data visualization.",
      image: "weather",
      tech: ["Vue.js", "Chart.js", "OpenWeather API", "CSS3", "JavaScript"],
      github: "#",
      demo: "#",
      featured: false,
      date: "2023",
      rating: 4.5
    },
    {
      title: "Social Media Analytics",
      description: "Analytics dashboard for social media metrics with real-time data processing, custom charts, and comprehensive reporting tools.",
      image: "analytics",
      tech: ["React", "D3.js", "Python", "PostgreSQL", "Redis"],
      github: "#",
      demo: "#",
      featured: false,
      date: "2023",
      rating: 4.7
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio website with glassmorphism design, GSAP animations, and optimized performance for showcasing creative work.",
      image: "portfolio",
      tech: ["Next.js", "GSAP", "Tailwind CSS", "Framer Motion", "TypeScript"],
      github: "#",
      demo: "#",
      featured: false,
      date: "2024",
      rating: 4.9
    },
    {
      title: "Real Estate Platform",
      description: "Property listing platform with advanced search filters, virtual tours, and integrated mortgage calculator for home buyers.",
      image: "realestate",
      tech: ["Next.js", "Mapbox", "Stripe", "PostgreSQL", "AWS"],
      github: "#",
      demo: "#",
      featured: false,
      date: "2023",
      rating: 4.4
    }
  ];

  const getProjectImage = (projectName: string) => {
    // Generate gradient backgrounds for project placeholders
    const gradients = {
      ecommerce: "from-blue-400 to-purple-600",
      taskapp: "from-green-400 to-cyan-600",
      weather: "from-yellow-400 to-orange-600",
      analytics: "from-pink-400 to-rose-600",
      portfolio: "from-indigo-400 to-purple-600",
      realestate: "from-teal-400 to-blue-600"
    };
    return gradients[projectName as keyof typeof gradients] || "from-gray-400 to-gray-600";
  };

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <div 
          ref={titleRef}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 dark:from-white dark:via-purple-200 dark:to-white bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            A selection of my recent work and personal projects
          </p>
        </div>

        {/* Projects Grid */}
        <div 
          ref={projectsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl overflow-hidden glass-glow group cursor-pointer"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <div 
                  data-project-image
                  className={`absolute inset-0 bg-gradient-to-br ${getProjectImage(project.image)} flex items-center justify-center transition-transform duration-500`}
                >
                  <div className="text-white text-opacity-50">
                    <Play className="w-16 h-16" />
                  </div>
                </div>
                
                {/* Overlay */}
                <div 
                  data-project-overlay
                  className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 transition-opacity duration-300"
                >
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      className="glass-card w-12 h-12 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                      aria-label="View on GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href={project.demo}
                      className="glass-card w-12 h-12 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                      aria-label="View Live Demo"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 right-4 glass-card px-3 py-1 rounded-full text-xs font-semibold text-white">
                    Featured
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-6">
                {/* Title and Meta */}
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {project.title}
                  </h3>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <Star className="w-4 h-4 mr-1 text-yellow-500" />
                    {project.rating}
                  </div>
                </div>

                {/* Date */}
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <Calendar className="w-4 h-4 mr-1" />
                  {project.date}
                </div>

                {/* Description */}
                <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="glass-card px-3 py-1 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="text-center mt-12">
          <button className="glass-card glass-hover px-8 py-4 rounded-xl font-semibold text-gray-800 dark:text-gray-200 group">
            View All Projects
            <ExternalLink className="w-4 h-4 ml-2 inline-block group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}