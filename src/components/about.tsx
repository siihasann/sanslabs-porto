"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { User, Mail, MapPin, Calendar } from "lucide-react";
import Image from "next/image";
import Lanyard from "./Lanyard";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(contentRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })
        .from(
          imageRef.current,
          {
            scale: 0.8,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.7)",
          },
          "-=0.6"
        )
        .from(
          textRef.current?.children || [],
          {
            y: 50,
            opacity: 0,
            duration: 0.6,
            stagger: 0.2,
          },
          "-=0.4"
        )
        .from(
          statsRef.current?.children || [],
          {
            scale: 0.8,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
          "-=0.2"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { icon: Calendar, label: "Experience", value: "5+ Years" },
    { icon: User, label: "Projects", value: "50+ Completed" },
    { icon: Mail, label: "Email", value: "hello@john.dev" },
    { icon: MapPin, label: "Location", value: "San Francisco" },
  ];

  return (
    <section id="about" className="py-20 relative" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div ref={contentRef} className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 dark:from-white dark:via-purple-200 dark:to-white bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full" />
          </div>

          {/* Main Content */}
          <div className="glass-card rounded-3xl p-8 md:p-12 glass-glow">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Profile Image */}
              <div ref={imageRef} className="relative">
                <div className="relative mx-auto w-64 h-64 md:w-80 md:h-80">
                  <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} />
                  {/* Glass container for image */}
                  <div className="absolute inset-0 glass-card rounded-3xl glass-glow" />

                  {/* Profile Image Placeholder */}
                  <div className="relative inset-4 glass-card rounded-2xl overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 flex items-center justify-center">
                      <User className="w-24 h-24 md:w-32 md:h-32 text-white/80" />
                    </div>
                  </div>

                  {/* Floating decoration */}
                  <div className="absolute -top-4 -right-4 w-20 h-20 glass-card rounded-full glass-glow animate-pulse" />
                  <div
                    className="absolute -bottom-4 -left-4 w-16 h-16 glass-card rounded-full glass-glow animate-pulse"
                    style={{ animationDelay: "1s" }}
                  />
                </div>
              </div>

              {/* Text Content */}
              <div ref={textRef} className="space-y-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    Hi, I'm John Developer
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                    I'm a passionate Frontend Developer with over 5 years of
                    experience creating beautiful, performant web applications.
                    I specialize in React, Next.js, and modern CSS frameworks,
                    with a keen eye for design and user experience.
                  </p>
                </div>

                <div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                    My journey in web development started with a curiosity about
                    how websites work, and evolved into a career focused on
                    crafting exceptional digital experiences. I love combining
                    creativity with technical skills to build applications that
                    not only look great but also provide seamless user
                    interactions.
                  </p>
                </div>

                <div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                    When I'm not coding, you can find me exploring new
                    technologies, contributing to open-source projects, or
                    sharing my knowledge through technical writing and
                    mentoring.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div
              ref={statsRef}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-white/10"
            >
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center glass-card rounded-xl p-4 glass-hover"
                >
                  <stat.icon className="w-8 h-8 mx-auto mb-2 text-purple-600 dark:text-purple-400" />
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
