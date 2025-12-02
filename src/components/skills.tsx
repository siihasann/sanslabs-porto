'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Code, Palette, Database, Globe, Smartphone, 
  Cloud, Zap, Shield, Cpu, Layers, 
  Terminal, Wrench 
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Simple title animation
      if (titleRef.current) {
        gsap.fromTo(titleRef.current, 
          { y: 30, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 1,
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 80%",
              once: true
            }
          }
        );
      }

      // Simple skills animation
      if (skillsRef.current) {
        const skillCards = Array.from(skillsRef.current.children);
        gsap.fromTo(skillCards,
          { y: 50, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 0.6,
            stagger: 0.1,
            scrollTrigger: {
              trigger: skillsRef.current,
              start: "top 70%",
              once: true
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Code,
      color: "from-blue-400 to-cyan-400",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "HTML5/CSS3"]
    },
    {
      title: "UI/UX Design",
      icon: Palette,
      color: "from-purple-400 to-pink-400",
      skills: ["Figma", "Adobe XD", "Sketch", "Prototyping", "Wireframing", "Design Systems"]
    },
    {
      title: "Backend & Database",
      icon: Database,
      color: "from-green-400 to-emerald-400",
      skills: ["Node.js", "PostgreSQL", "MongoDB", "REST APIs", "GraphQL", "Prisma"]
    },
    {
      title: "Web Performance",
      icon: Zap,
      color: "from-yellow-400 to-orange-400",
      skills: ["Optimization", "SEO", "Core Web Vitals", "Caching", "CDN", "Monitoring"]
    },
    {
      title: "Mobile Development",
      icon: Smartphone,
      color: "from-indigo-400 to-purple-400",
      skills: ["React Native", "Progressive Web Apps", "Responsive Design", "Mobile First", "iOS/Android"]
    },
    {
      title: "Cloud & DevOps",
      icon: Cloud,
      color: "from-cyan-400 to-blue-400",
      skills: ["AWS", "Vercel", "Docker", "CI/CD", "Git", "Agile"]
    },
    {
      title: "Animation & GSAP",
      icon: Layers,
      color: "from-pink-400 to-rose-400",
      skills: ["GSAP", "Framer Motion", "CSS Animations", "Lottie", "SVG Animations", "WebGL"]
    },
    {
      title: "Tools & Technologies",
      icon: Wrench,
      color: "from-gray-400 to-slate-400",
      skills: ["VS Code", "Webpack", "ESLint", "Jest", "Storybook", "npm/yarn"]
    },
    {
      title: "Security",
      icon: Shield,
      color: "from-red-400 to-pink-400",
      skills: ["OAuth", "JWT", "HTTPS", "XSS Protection", "CSRF", "Security Best Practices"]
    },
    {
      title: "Testing",
      icon: Terminal,
      color: "from-emerald-400 to-green-400",
      skills: ["Unit Testing", "Integration Testing", "E2E Testing", "Jest", "Cypress", "Testing Library"]
    },
    {
      title: "State Management",
      icon: Cpu,
      color: "from-orange-400 to-red-400",
      skills: ["Redux", "Zustand", "Context API", "Recoil", "MobX", "State Management Patterns"]
    },
    {
      title: "API Integration",
      icon: Globe,
      color: "from-teal-400 to-cyan-400",
      skills: ["REST", "GraphQL", "WebSockets", "Third-party APIs", "Payment Gateways", "Social APIs"]
    }
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <div 
          ref={titleRef}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 dark:from-white dark:via-purple-200 dark:to-white bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            A comprehensive overview of my technical skills and areas of expertise
          </p>
        </div>

        {/* Skills Grid */}
        <div 
          ref={skillsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-6 glass-hover glass-floating cursor-pointer group relative hover:scale-105 hover:-translate-y-2 transition-all duration-300"
            >
              {/* Icon and Title */}
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className="flex items-center text-sm text-gray-700 dark:text-gray-300"
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mr-2" />
                    {skill}
                  </div>
                ))}
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="glass-card rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Always Learning
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              I'm constantly expanding my skillset and staying up-to-date with the latest technologies 
              and best practices in web development. Currently exploring advanced animation techniques, 
              AI integration, and performance optimization strategies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}